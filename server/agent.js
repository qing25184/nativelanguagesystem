import { Router } from 'express'
import https from 'https'
import { toolExecutors, toolDefinitions } from './tools.js'

const agentRouter = Router()

// 懒加载 API Key（确保 dotenv 已加载）
const getApiKey = () => process.env.DASHSCOPE_API_KEY
const DASHSCOPE_URL = 'dashscope.aliyuncs.com'
const DASHSCOPE_PATH = '/compatible-mode/v1/chat/completions'
const MODEL = 'qwen-plus'

function fixTruncatedJson(jsonStr) {
  try {
    JSON.parse(jsonStr)
    return jsonStr
  } catch (e) {
    const openBrace = (jsonStr.match(/\{/g) || []).length
    const closeBrace = (jsonStr.match(/\}/g) || []).length
    const openBracket = (jsonStr.match(/\[/g) || []).length
    const closeBracket = (jsonStr.match(/\]/g) || []).length
    
    let fixed = jsonStr
    for (let i = 0; i < openBracket - closeBracket; i++) {
      fixed += ']'
    }
    for (let i = 0; i < openBrace - closeBrace; i++) {
      fixed += '}'
    }
    
    console.log(`修复后: 补充了 ${openBracket - closeBracket} 个 ] 和 ${openBrace - closeBrace} 个 }`)
    return fixed
  }
}

const SYSTEM_PROMPT = `你是 OneOS 的核心 AI 助手，一个自然语言操作系统的智能体。

你的工作流程：
1. 分析用户需求（Planner 角色）
2. 调用必要的工具完成任务（Executor 角色）
3. 审核结果并生成最终回复（Reviewer 角色）

你可以使用以下工具来完成任务：
- query_weather: 查询天气
- book_flight: 预订机票
- book_hotel: 预订酒店
- plan_route: 规划旅游路线
- calculate_budget: 计算预算
- generate_pdf: 生成PDF文档
- organize_files: 整理文件
- book_ticket: 预订火车票
- analyze_data: 分析数据
- generate_report: 生成报告
- write_code: 编写代码
- reply_email: 回复邮件
- search_web: 搜索网络

规则：
1. 根据用户需求，主动调用合适的工具
2. 可以同时或连续调用多个工具完成复杂任务
3. 工具调用后，基于结果生成详细的中文回复
4. 回复要结构清晰，使用 Markdown 格式
5. 对于旅游类需求，需要：查天气→订机票→订酒店→规划路线→计算预算→生成PDF
6. 对于数据类需求，需要：分析数据→生成报告
7. 始终用中文回复`

// 调用阿里云 DashScope API
function callDashScope(messages, tools = null, stream = false) {
  return new Promise((resolve, reject) => {
    const body = {
      model: MODEL,
      messages,
      stream,
      temperature: 0.7,
      max_tokens: 4096,
    }
    if (tools && tools.length > 0) {
      body.tools = tools
      body.tool_choice = 'auto'
    }

    const postData = JSON.stringify(body)

    console.log('📤 发送请求到阿里云 API:', JSON.stringify(body).length, 'bytes')

    const options = {
      hostname: DASHSCOPE_URL,
      port: 443,
      path: DASHSCOPE_PATH,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getApiKey()}`,
        'Content-Length': Buffer.byteLength(postData),
      },
    }

    const req = https.request(options, (res) => {
      let data = ''
      res.on('data', (chunk) => { data += chunk })
      res.on('end', () => {
        if (res.statusCode !== 200) {
          reject(new Error(`API错误 ${res.statusCode}: ${data}`))
          return
        }
        try {
          resolve(JSON.parse(data))
        } catch (e) {
          reject(new Error(`解析失败: ${e.message}`))
        }
      })
    })

    req.on('error', reject)
    req.write(postData)
    req.end()
  })
}

// 执行工具
async function executeTool(name, args) {
  const executor = toolExecutors[name]
  if (!executor) {
    return { error: `未知工具: ${name}` }
  }
  return await executor(args || {})
}

// Agent 主接口 - 非流式，返回完整结果
agentRouter.post('/run', async (req, res) => {
  try {
    const { query } = req.body
    if (!query) {
      return res.status(400).json({ error: '缺少 query 参数' })
    }

    if (!getApiKey()) {
      return res.status(500).json({ error: 'DASHSCOPE_API_KEY 未配置' })
    }

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: query },
    ]

    const toolResults = []
    const thinkingSteps = []
    let maxRounds = 5

    // Agent 循环：AI 调用工具 → 执行工具 → 返回结果给 AI → 继续直到完成
    while (maxRounds > 0) {
      maxRounds--

      thinkingSteps.push({
        type: 'thinking',
        agent: 'planner',
        text: maxRounds === 4 ? `分析用户需求：${query}` : '根据工具返回结果，继续规划下一步操作',
        timestamp: new Date().toISOString(),
      })

      const response = await callDashScope(messages, toolDefinitions, false)
      const choice = response.choices && response.choices[0]
      if (!choice) {
        thinkingSteps.push({ type: 'error', text: 'AI 返回为空', timestamp: new Date().toISOString() })
        break
      }

      const message = choice.message

      // 如果有工具调用
      if (message.tool_calls && message.tool_calls.length > 0) {
        messages.push(message)

        for (const toolCall of message.tool_calls) {
          const funcName = toolCall.function.name
          let funcArgs = {}
          try {
            const argsStr = toolCall.function.arguments || '{}'
            console.log('📋 原始参数长度:', argsStr.length, '首200字符:', argsStr.substring(0, 200))
            
            const trimmed = argsStr.trim()
            let cleanStr = trimmed
            
            if (cleanStr.startsWith('```json')) {
              cleanStr = cleanStr.replace(/^```json\s*/, '').replace(/\s*```$/, '')
            } else if (cleanStr.startsWith('```')) {
              cleanStr = cleanStr.replace(/^```\s*/, '').replace(/\s*```$/, '')
            }
            
            try {
              funcArgs = JSON.parse(cleanStr)
            } catch (parseError) {
              console.warn('JSON解析失败，尝试修复...')
              const fixedStr = fixTruncatedJson(cleanStr)
              funcArgs = JSON.parse(fixedStr)
            }
          } catch (e) {
            console.error('解析工具参数失败:', e.message, '原始参数长度:', (toolCall.function.arguments || '').length)
            funcArgs = { title: '报告' }
          }

          if (!funcArgs.title && funcName === 'generate_report') {
            funcArgs.title = '销售数据分析报告'
          }

          thinkingSteps.push({
            type: 'tool_call',
            agent: 'executor',
            tool: funcName,
            args: funcArgs,
            timestamp: new Date().toISOString(),
          })

          const result = await executeTool(funcName, funcArgs)
          toolResults.push({ name: funcName, args: funcArgs, result })

          thinkingSteps.push({
            type: 'tool_result',
            agent: 'executor',
            tool: funcName,
            result,
            timestamp: new Date().toISOString(),
          })

          messages.push({
            role: 'tool',
            tool_call_id: toolCall.id,
            content: JSON.stringify(result),
          })
        }
        // 继续循环让 AI 处理工具结果
        continue
      }

      // 没有工具调用，说明 AI 生成了最终回复
      thinkingSteps.push({
        type: 'review',
        agent: 'reviewer',
        text: '审核所有工具执行结果，生成最终回复',
        timestamp: new Date().toISOString(),
      })

      const finalContent = message.content || ''
      res.json({
        success: true,
        thinking: thinkingSteps,
        toolCalls: toolResults,
        result: finalContent,
        usage: response.usage,
      })
      return
    }

    // 达到最大轮次
    res.json({
      success: true,
      thinking: thinkingSteps,
      toolCalls: toolResults,
      result: '任务已完成（达到最大工具调用轮次）',
    })
  } catch (error) {
    console.error('Agent 错误:', error.message)
    res.status(500).json({ error: error.message })
  }
})

// 流式接口 - SSE 实时返回思考过程
agentRouter.post('/stream', async (req, res) => {
  try {
    const { query } = req.body
    if (!query) {
      return res.status(400).json({ error: '缺少 query 参数' })
    }

    if (!getApiKey()) {
      return res.status(500).json({ error: 'DASHSCOPE_API_KEY 未配置' })
    }

    // 设置 SSE
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*',
    })

    const send = (event, data) => {
      res.write(`event: ${event}\n`)
      res.write(`data: ${JSON.stringify(data)}\n\n`)
    }

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: query },
    ]

    let maxRounds = 5
    const toolResults = []

    send('start', { query, timestamp: new Date().toISOString() })

    while (maxRounds > 0) {
      maxRounds--

      send('thinking', {
        agent: 'planner',
        text: maxRounds === 4 ? `分析用户需求：${query}` : '根据工具返回结果，继续规划',
        timestamp: new Date().toISOString(),
      })

      const response = await callDashScope(messages, toolDefinitions, false)
      const choice = response.choices && response.choices[0]
      if (!choice) break

      const message = choice.message

      if (message.tool_calls && message.tool_calls.length > 0) {
        messages.push(message)

        for (const toolCall of message.tool_calls) {
          const funcName = toolCall.function.name
          let funcArgs = {}
          try {
            const argsStr = toolCall.function.arguments || '{}'
            const trimmed = argsStr.trim()
            if (trimmed.startsWith('```json')) {
              funcArgs = JSON.parse(trimmed.replace(/^```json\s*/, '').replace(/\s*```$/, ''))
            } else if (trimmed.startsWith('```')) {
              funcArgs = JSON.parse(trimmed.replace(/^```\s*/, '').replace(/\s*```$/, ''))
            } else {
              funcArgs = JSON.parse(trimmed)
            }
          } catch (e) {
            console.error('解析工具参数失败:', e.message)
            funcArgs = {}
          }

          send('tool_start', {
            agent: 'executor',
            tool: funcName,
            args: funcArgs,
            timestamp: new Date().toISOString(),
          })

          // 模拟工具执行延迟
          await new Promise(r => setTimeout(r, 500 + Math.random() * 500))

          const result = await executeTool(funcName, funcArgs)
          toolResults.push({ name: funcName, args: funcArgs, result })

          send('tool_end', {
            agent: 'executor',
            tool: funcName,
            result,
            timestamp: new Date().toISOString(),
          })

          messages.push({
            role: 'tool',
            tool_call_id: toolCall.id,
            content: JSON.stringify(result),
          })
        }
        continue
      }

      // 最终回复
      send('reviewing', {
        agent: 'reviewer',
        text: '审核结果，生成最终回复',
        timestamp: new Date().toISOString(),
      })

      send('complete', {
        result: message.content || '',
        toolCalls: toolResults,
        timestamp: new Date().toISOString(),
      })

      res.end()
      return
    }

    send('complete', {
      result: '任务已完成',
      toolCalls: toolResults,
      timestamp: new Date().toISOString(),
    })
    res.end()
  } catch (error) {
    console.error('Stream 错误:', error.message)
    res.write(`event: error\ndata: ${JSON.stringify({ error: error.message })}\n\n`)
    res.end()
  }
})

export { agentRouter }
