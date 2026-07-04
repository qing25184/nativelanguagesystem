import { agentState, availableTools, getScenarioByQuery } from '../stores/agentStore'

// 工具名称到前端配置的映射
const toolMeta = {
  query_weather: { name: '天气查询', icon: 'Cloud', color: 'bg-blue-500' },
  book_flight: { name: '机票预订', icon: 'Plane', color: 'bg-orange-500' },
  book_hotel: { name: '酒店预订', icon: 'Building', color: 'bg-purple-500' },
  plan_route: { name: '路线规划', icon: 'Map', color: 'bg-green-500' },
  calculate_budget: { name: '预算计算', icon: 'Calculator', color: 'bg-yellow-500' },
  generate_pdf: { name: 'PDF生成', icon: 'FileText', color: 'bg-red-500' },
  organize_files: { name: '文件管理', icon: 'Folder', color: 'bg-indigo-500' },
  book_ticket: { name: '购票', icon: 'Globe', color: 'bg-cyan-500' },
  analyze_data: { name: '数据分析', icon: 'Table', color: 'bg-emerald-500' },
  generate_report: { name: '报告生成', icon: 'Presentation', color: 'bg-pink-500' },
  write_code: { name: '代码生成', icon: 'Code', color: 'bg-gray-500' },
  reply_email: { name: '邮件处理', icon: 'Mail', color: 'bg-teal-500' },
  search_web: { name: '网络搜索', icon: 'Globe', color: 'bg-cyan-500' },
}

export function useAgent() {
  const clearState = () => {
    agentState.isProcessing = false
    agentState.currentStep = ''
    agentState.currentAgent = ''
    agentState.thinkingHistory = []
    agentState.toolCalls = []
    agentState.finalResult = null
    agentState.userQuery = ''
  }

  // 调用后端 AI API（SSE 流式）
  const runAgent = async (query) => {
    clearState()
    agentState.userQuery = query
    agentState.isProcessing = true
    agentState.currentAgent = 'planner'
    agentState.currentStep = '分析需求'

    try {
      const response = await fetch('/api/agent/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''
      let fallbackError = null

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() || ''

        let currentEvent = ''
        for (const line of lines) {
          if (line.startsWith('event: ')) {
            currentEvent = line.slice(7).trim()
          } else if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6))
              const eventResult = handleSSEEvent(currentEvent, data)
              if (eventResult?.fallbackError) {
                fallbackError = eventResult.fallbackError
              }
            } catch (e) {
              // 忽略解析错误
            }
            currentEvent = ''
          }
        }

        if (fallbackError) break
      }

      if (fallbackError) {
        await runMockAgent(query, fallbackError)
        return
      }

      if (!agentState.finalResult) {
        await runMockAgent(query, new Error('后端未返回最终结果'))
        return
      }

      agentState.isProcessing = false
    } catch (error) {
      console.error('Agent 调用失败:', error)
      await runMockAgent(query, error)
    }
  }

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

  const getMockToolMeta = (toolId) => {
    const tool = availableTools.find(item => item.id === toolId)
    return tool || { id: toolId, name: toolId, icon: 'Package', color: 'bg-gray-500' }
  }

  const runMockAgent = async (query, error) => {
    const scenario = getScenarioByQuery(query)
    agentState.isProcessing = true
    agentState.currentAgent = 'planner'
    agentState.currentStep = 'Demo 模式'

    agentState.thinkingHistory.push({
      agent: 'planner',
      text: `已切换到 Demo 模式：${error.message}。OneOS 将用预置工具链完成演示。`,
      timestamp: new Date().toLocaleTimeString(),
    })

    for (const text of scenario.thinking) {
      agentState.currentAgent = 'planner'
      agentState.currentStep = '拆解任务'
      await sleep(420)
      agentState.thinkingHistory.push({
        agent: 'planner',
        text,
        timestamp: new Date().toLocaleTimeString(),
      })
    }

    for (const toolId of scenario.tools) {
      const meta = getMockToolMeta(toolId)
      agentState.currentAgent = 'executor'
      agentState.currentStep = `调用${meta.name}`

      const toolCall = {
        id: `${toolId}_${Date.now()}`,
        toolId,
        name: meta.name,
        icon: meta.icon,
        color: meta.color,
        status: 'running',
        startTime: new Date().toLocaleTimeString(),
        args: { mode: 'demo', query },
      }

      agentState.toolCalls.push(toolCall)
      agentState.thinkingHistory.push({
        agent: 'executor',
        text: `调用工具：${meta.name}`,
        timestamp: new Date().toLocaleTimeString(),
      })

      await sleep(520 + Math.random() * 460)
      toolCall.status = 'completed'
      toolCall.endTime = new Date().toLocaleTimeString()
      toolCall.result = { status: 'completed', source: 'OneOS Demo Runtime' }
    }

    agentState.currentAgent = 'reviewer'
    agentState.currentStep = '审核结果'
    await sleep(500)
    agentState.thinkingHistory.push({
      agent: 'reviewer',
      text: '已审核任务链路、工具结果和最终交付物，生成可展示成果。',
      timestamp: new Date().toLocaleTimeString(),
    })

    agentState.finalResult = scenario.result
    agentState.isProcessing = false
  }

  // 处理 SSE 事件
  const handleSSEEvent = (event, data) => {
    switch (event) {
      case 'start':
        agentState.currentAgent = 'planner'
        agentState.currentStep = '分析需求'
        break

      case 'thinking':
        agentState.currentAgent = data.agent || 'planner'
        agentState.currentStep = '思考中'
        agentState.thinkingHistory.push({
          agent: data.agent || 'planner',
          text: data.text,
          timestamp: new Date().toLocaleTimeString(),
        })
        break

      case 'tool_start':
        agentState.currentAgent = 'executor'
        agentState.currentStep = '执行工具'
        const meta = toolMeta[data.tool] || { name: data.tool, icon: 'Package', color: 'bg-gray-500' }
        agentState.thinkingHistory.push({
          agent: 'executor',
          text: `调用工具：${meta.name}，参数：${JSON.stringify(data.args)}`,
          timestamp: new Date().toLocaleTimeString(),
        })
        agentState.toolCalls.push({
          id: data.tool + '_' + Date.now(),
          toolId: data.tool,
          name: meta.name,
          icon: meta.icon,
          color: meta.color,
          status: 'running',
          startTime: new Date().toLocaleTimeString(),
          args: data.args,
        })
        break

      case 'tool_end':
        agentState.currentAgent = 'executor'
        agentState.currentStep = '工具完成'
        // 更新对应的工具调用状态为完成
        const runningTools = agentState.toolCalls.filter(t => t.toolId === data.tool && t.status === 'running')
        if (runningTools.length > 0) {
          const tool = runningTools[runningTools.length - 1]
          tool.status = 'completed'
          tool.endTime = new Date().toLocaleTimeString()
          tool.result = data.result
        }
        agentState.thinkingHistory.push({
          agent: 'executor',
          text: `工具 ${toolMeta[data.tool]?.name || data.tool} 执行完成`,
          timestamp: new Date().toLocaleTimeString(),
        })
        break

      case 'reviewing':
        agentState.currentAgent = 'reviewer'
        agentState.currentStep = '审核结果'
        agentState.thinkingHistory.push({
          agent: 'reviewer',
          text: data.text,
          timestamp: new Date().toLocaleTimeString(),
        })
        break

      case 'complete':
        agentState.isProcessing = false
        agentState.finalResult = {
          type: 'ai_response',
          title: 'AI 执行完成',
          content: data.result,
          toolCalls: data.toolCalls,
        }
        agentState.thinkingHistory.push({
          agent: 'reviewer',
          text: '任务完成，已生成最终结果',
          timestamp: new Date().toLocaleTimeString(),
        })
        break

      case 'error':
        agentState.thinkingHistory.push({
          agent: 'reviewer',
          text: `错误: ${data.error}`,
          timestamp: new Date().toLocaleTimeString(),
        })
        agentState.isProcessing = false
        return { fallbackError: new Error(data.error || 'Agent 执行失败') }
    }

    return null
  }

  const activateDigitalTwin = (profile) => {
    agentState.isDigitalTwinActive = true
    agentState.digitalTwinProfile = profile
  }

  const deactivateDigitalTwin = () => {
    agentState.isDigitalTwinActive = false
    agentState.digitalTwinProfile = null
  }

  return {
    agentState,
    availableTools,
    runAgent,
    clearState,
    activateDigitalTwin,
    deactivateDigitalTwin,
  }
}
