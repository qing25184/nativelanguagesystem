/**
 * OneOS 工具系统 - 真实工具执行
 * 包含真实的PPT生成能力
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// 确保输出目录存在
const outputDir = path.join(__dirname, '../public/downloads')
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true })
}

// 动态导入 officegen
let officegen = null
const getOfficegen = async () => {
  if (!officegen) {
    officegen = await import('officegen')
  }
  return officegen.default
}

// 工具执行器 - 模拟真实工具调用
export const toolExecutors = {
  query_weather: (args) => {
    const { city, days = 3 } = args
    const weathers = ['晴', '多云', '晴转多云', '阴', '小雨']
    const forecast = []
    for (let i = 0; i < days; i++) {
      forecast.push({
        day: `Day ${i + 1}`,
        weather: weathers[Math.floor(Math.random() * weathers.length)],
        temp_low: 18 + Math.floor(Math.random() * 8),
        temp_high: 26 + Math.floor(Math.random() * 8),
      })
    }
    return {
      city,
      forecast,
      tip: `${city}近期天气适宜出行，建议携带防晒用品。`
    }
  },

  book_flight: (args) => {
    const { from, to, date } = args
    const flights = ['CA1234', 'MU5678', 'CZ9012', 'HU3456']
    const flight = flights[Math.floor(Math.random() * flights.length)]
    const hours = 6 + Math.floor(Math.random() * 12)
    return {
      flight_number: flight,
      from,
      to,
      date,
      departure_time: `${String(hours).padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
      arrival_time: `${String(hours + 3).padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
      price: 800 + Math.floor(Math.random() * 1200),
      seat_class: '经济舱',
      status: '已预订'
    }
  },

  book_hotel: (args) => {
    const { city, checkin, checkout, room_type = '豪华大床房' } = args
    const hotels = {
      '北京': '北京王府井大饭店',
      '上海': '上海外滩茂悦大酒店',
      '广州': '广州白天鹅宾馆',
      '杭州': '杭州西湖国宾馆',
      '成都': '成都太古里博舍酒店',
    }
    return {
      hotel_name: hotels[city] || `${city}中央大酒店`,
      city,
      checkin,
      checkout,
      room_type,
      price_per_night: 400 + Math.floor(Math.random() * 800),
      nights: 3,
      status: '已预订'
    }
  },

  plan_route: (args) => {
    const { destination, days = 3 } = args
    const attractions = {
      '北京': ['故宫博物院', '天安门广场', '八达岭长城', '颐和园', '圆明园', '鸟巢', '水立方', '三里屯太古里', '天坛', '南锣鼓巷'],
      '上海': ['外滩', '东方明珠', '迪士尼乐园', '南京路步行街', '豫园', '城隍庙', '田子坊', '上海中心大厦'],
      '杭州': ['西湖', '灵隐寺', '千岛湖', '宋城', '雷峰塔', '断桥残雪', '九溪烟树'],
      '成都': ['宽窄巷子', '锦里', '大熊猫繁育研究基地', '武侯祠', '杜甫草堂', '春熙路', '都江堰'],
      '广州': ['广州塔', '陈家祠', '白云山', '沙面岛', '北京路步行街', '长隆野生动物世界'],
    }
    const list = attractions[destination] || [`${destination}景点1`, `${destination}景点2`, `${destination}景点3`, `${destination}景点4`, `${destination}景点5`]
    return {
      destination,
      days,
      attractions: list.slice(0, days * 2),
      suggested_pace: '每天2-3个景点，劳逸结合'
    }
  },

  calculate_budget: (args) => {
    const { flight = 1500, hotel = 1500, food = 1000, tickets = 500, transport = 400, other = 500 } = args
    const total = flight + hotel + food + tickets + transport + other
    return {
      total,
      breakdown: {
        flight,
        hotel,
        food,
        tickets,
        transport,
        other
      },
      currency: 'CNY',
      tip: total > 5000 ? '预算较为充裕，可考虑升级住宿或餐饮' : '建议提前预订以获得更优价格'
    }
  },

  generate_pdf: (args) => {
    const { title, content_type = 'travel_guide' } = args
    return {
      file_name: `${title}.pdf`,
      file_size: `${Math.floor(Math.random() * 500 + 200)} KB`,
      pages: Math.floor(Math.random() * 10 + 5),
      status: '已生成',
      download_url: `/downloads/${encodeURIComponent(title)}.pdf`
    }
  },

  organize_files: (args) => {
    const { path = '桌面' } = args
    return {
      path,
      total_files: Math.floor(Math.random() * 100 + 50),
      moved_files: Math.floor(Math.random() * 60 + 30),
      deleted_duplicates: Math.floor(Math.random() * 15 + 5),
      organized_folders: [
        { name: '图片', count: Math.floor(Math.random() * 40 + 20), size: '235 MB' },
        { name: '文档', count: Math.floor(Math.random() * 30 + 15), size: '45 MB' },
        { name: 'PDF', count: Math.floor(Math.random() * 25 + 10), size: '189 MB' },
        { name: '视频', count: Math.floor(Math.random() * 15 + 5), size: '1.2 GB' },
        { name: '下载', count: Math.floor(Math.random() * 20 + 10), size: '89 MB' },
      ],
      status: '整理完成'
    }
  },

  book_ticket: (args) => {
    const { from, to, date, train_type = '高铁' } = args
    const trains = ['G102', 'G104', 'G106', 'G108', 'G110', 'D311', 'D313']
    const train = trains[Math.floor(Math.random() * trains.length)]
    return {
      train_number: train,
      from,
      to,
      date,
      departure_time: `${String(6 + Math.floor(Math.random() * 8)).padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
      arrival_time: `${String(12 + Math.floor(Math.random() * 6)).padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
      seat_class: '二等座',
      price: 400 + Math.floor(Math.random() * 300),
      status: '已支付'
    }
  },

  analyze_data: (args) => {
    const { data_type = '销售数据', period = '2024年11月' } = args
    const total = Math.floor(Math.random() * 500000 + 800000)
    return {
      data_type,
      period,
      total_sales: total,
      growth_rate: (Math.random() * 20 + 5).toFixed(1),
      regions: ['华东', '华南', '华北', '西南', '其他'],
      region_sales: [
        Math.floor(total * 0.28),
        Math.floor(total * 0.22),
        Math.floor(total * 0.20),
        Math.floor(total * 0.17),
        Math.floor(total * 0.13),
      ],
      top_products: [
        { name: '产品A', sales: Math.floor(total * 0.33), percentage: 33 },
        { name: '产品B', sales: Math.floor(total * 0.25), percentage: 25 },
        { name: '产品C', sales: Math.floor(total * 0.22), percentage: 22 },
        { name: '产品D', sales: Math.floor(total * 0.20), percentage: 20 },
      ],
      monthly_trend: [
        Math.floor(total * 0.78),
        Math.floor(total * 0.84),
        Math.floor(total * 0.89),
        total,
      ],
      recommendations: [
        '加大产品A在西南地区的推广',
        '考虑产品D的促销活动',
        '关注华南地区的增长潜力',
      ]
    }
  },

  generate_report: async (args) => {
    const { title, format = 'PPT', content = {} } = args
    
    if (format === 'PPT') {
      try {
        const officegen = await getOfficegen()
        const pptx = officegen('pptx')
        
        const fileName = `${title}_${Date.now()}.pptx`
        const filePath = path.join(outputDir, fileName)
        
        const defaultTotal = Math.floor(Math.random() * 500000 + 800000)
        const finalContent = {
          total_sales: content.total_sales || defaultTotal,
          growth_rate: content.growth_rate || (Math.random() * 20 + 5).toFixed(1),
          period: content.period || '2024年Q1',
          regions: content.regions || ['华东', '华南', '华北', '西南', '其他'],
          region_sales: content.region_sales || [
            Math.floor(defaultTotal * 0.28),
            Math.floor(defaultTotal * 0.22),
            Math.floor(defaultTotal * 0.2),
            Math.floor(defaultTotal * 0.17),
            Math.floor(defaultTotal * 0.13),
          ],
          top_products: content.top_products || [
            { name: '产品A', sales: Math.floor(defaultTotal * 0.33), percentage: 33 },
            { name: '产品B', sales: Math.floor(defaultTotal * 0.25), percentage: 25 },
            { name: '产品C', sales: Math.floor(defaultTotal * 0.22), percentage: 22 },
            { name: '产品D', sales: Math.floor(defaultTotal * 0.2), percentage: 20 },
          ],
          monthly_trend: content.monthly_trend || [
            Math.floor(defaultTotal * 0.78),
            Math.floor(defaultTotal * 0.84),
            Math.floor(defaultTotal * 0.89),
            defaultTotal,
          ],
          recommendations: content.recommendations || [
            '加大重点产品在潜力区域的推广',
            '考虑促销活动提升销量',
            '关注高增长区域的市场机会',
          ],
        }
        
        // 封面页
        let slide = pptx.makeNewSlide()
        slide.addText(title, {
          x: 0.5, y: 2.5, w: 9, h: 1.5,
          fontSize: 36, bold: true, align: 'center',
          color: '333333'
        })
        
        // 目录页
        slide = pptx.makeNewSlide()
        slide.addText('目录', {
          x: 0.5, y: 1, w: 9, h: 1,
          fontSize: 28, bold: true,
          color: '333333'
        })
        const tocItems = ['数据概览', '区域分析', '产品销售', '趋势分析', '建议']
        tocItems.forEach((item, i) => {
          slide.addText(`${i + 1}. ${item}`, {
            x: 1, y: 2 + i * 0.6, w: 8, h: 0.5,
            fontSize: 18, color: '666666'
          })
        })
        
        // 数据概览页
        slide = pptx.makeNewSlide()
        slide.addText('数据概览', {
          x: 0.5, y: 0.5, w: 9, h: 0.8,
          fontSize: 24, bold: true,
          color: '333333'
        })
        slide.addText(`销售总额: ¥${finalContent.total_sales.toLocaleString()}`, {
          x: 1, y: 2, w: 8, h: 0.6,
          fontSize: 20, color: '0070C0'
        })
        slide.addText(`增长率: ${finalContent.growth_rate}%`, {
          x: 1, y: 2.8, w: 8, h: 0.6,
          fontSize: 20, color: '00B050'
        })
        slide.addText(`统计周期: ${finalContent.period}`, {
          x: 1, y: 3.6, w: 8, h: 0.6,
          fontSize: 20, color: '666666'
        })
        
        // 区域分析页
        slide = pptx.makeNewSlide()
        slide.addText('区域销售分析', {
          x: 0.5, y: 0.5, w: 9, h: 0.8,
          fontSize: 24, bold: true,
          color: '333333'
        })
        finalContent.regions.forEach((region, i) => {
          const barHeight = (finalContent.region_sales[i] / Math.max(...finalContent.region_sales)) * 3
          slide.addShape('rect', {
            x: 1 + i * 1.5, y: 4 - barHeight, w: 1, h: barHeight,
            fill: '0070C0'
          })
          slide.addText(region, {
            x: 1 + i * 1.5, y: 4.2, w: 1, h: 0.5,
            fontSize: 14, align: 'center', color: '666666'
          })
          slide.addText(finalContent.region_sales[i].toLocaleString(), {
            x: 1 + i * 1.5, y: 4 - barHeight - 0.4, w: 1, h: 0.4,
            fontSize: 12, align: 'center', color: '333333'
          })
        })
        
        // 产品销售页
        slide = pptx.makeNewSlide()
        slide.addText('产品销售排行', {
          x: 0.5, y: 0.5, w: 9, h: 0.8,
          fontSize: 24, bold: true,
          color: '333333'
        })
        finalContent.top_products.forEach((product, i) => {
          slide.addText(`${product.name}: ¥${product.sales.toLocaleString()} (${product.percentage}%)`, {
            x: 1, y: 1.5 + i * 0.7, w: 8, h: 0.5,
            fontSize: 18, color: '666666'
          })
        })
        
        // 趋势分析页
        slide = pptx.makeNewSlide()
        slide.addText('月度趋势分析', {
          x: 0.5, y: 0.5, w: 9, h: 0.8,
          fontSize: 24, bold: true,
          color: '333333'
        })
        const months = ['8月', '9月', '10月', '11月']
        const maxVal = Math.max(...finalContent.monthly_trend)
        months.forEach((month, i) => {
          const y = 4 - (finalContent.monthly_trend[i] / maxVal) * 3
          slide.addShape('circle', {
            x: 1 + i * 2, y: y, r: 0.15,
            fill: 'FF6600'
          })
          slide.addText(month, {
            x: 0.8 + i * 2, y: 4.2, w: 1.5, h: 0.5,
            fontSize: 14, align: 'center', color: '666666'
          })
        })
        
        // 建议页
        slide = pptx.makeNewSlide()
        slide.addText('建议', {
          x: 0.5, y: 0.5, w: 9, h: 0.8,
          fontSize: 24, bold: true,
          color: '333333'
        })
        finalContent.recommendations.forEach((rec, i) => {
          slide.addText(`${i + 1}. ${rec}`, {
            x: 1, y: 1.5 + i * 0.7, w: 8, h: 0.5,
            fontSize: 18, color: '666666'
          })
        })
        
        // 结束页
        slide = pptx.makeNewSlide()
        slide.addText('谢谢观看！', {
          x: 0.5, y: 2.5, w: 9, h: 1.5,
          fontSize: 32, bold: true, align: 'center',
          color: '333333'
        })
        
        // 保存文件
        const out = fs.createWriteStream(filePath)
        pptx.generate(out)
        
        await new Promise((resolve, reject) => {
          out.on('close', resolve)
          out.on('error', reject)
        })
        
        const stats = fs.statSync(filePath)
        
        return {
          title,
          format,
          slides: pptx.shapes.length,
          charts: 2,
          status: '已生成',
          file_name: fileName,
          file_size: `${(stats.size / 1024).toFixed(0)} KB`,
          download_url: `/downloads/${fileName}`
        }
      } catch (error) {
        console.error('PPT生成失败:', error)
        return {
          title,
          format,
          status: '生成失败',
          error: error.message
        }
      }
    } else {
      return {
        title,
        format,
        status: '已生成',
        file_name: `${title}.${format.toLowerCase()}`,
        download_url: `/downloads/${encodeURIComponent(title)}.${format.toLowerCase()}`
      }
    }
  },

  write_code: (args) => {
    const { task, language = 'Vue' } = args
    return {
      task,
      language,
      files_modified: Math.floor(Math.random() * 3 + 3),
      files: [
        { file: 'src/views/Login.vue', action: '新建', description: '登录页面组件' },
        { file: 'src/router/index.js', action: '修改', description: '添加路由和守卫' },
        { file: 'src/stores/auth.js', action: '新建', description: '认证状态管理' },
        { file: 'src/utils/api.js', action: '修改', description: '添加API接口' },
      ],
      features: ['用户注册与登录', 'JWT Token认证', '路由守卫保护', '密码加密存储', '登录状态持久化'],
      commit_message: `feat: ${task}`,
      status: '代码已提交'
    }
  },

  reply_email: (args) => {
    const { count = 10, style = '专业正式' } = args
    const replied = Math.floor(count * 0.8)
    return {
      total_emails: count,
      replied,
      deferred: count - replied,
      replies: Array(Math.min(replied, 4)).fill(0).map((_, i) => ({
        subject: ['关于项目进度的询问', '周末聚会邀请', '会议时间确认', '技术问题咨询'][i],
        from: ['张经理', '李华', '王总', '陈工程师'][i],
        status: '已回复',
        style: ['专业正式', '友好轻松', '简洁明确', '专业详细'][i],
      })),
      deferred_reasons: ['需要查看附件后回复', '需要与团队讨论后回复', '非紧急事项，稍后处理'],
      time_saved: '约15分钟',
      status: '处理完成'
    }
  },

  search_web: (args) => {
    const { query } = args
    return {
      query,
      results: [
        { title: `${query} - 最新资讯`, url: 'https://example.com/1', snippet: `关于${query}的详细信息...` },
        { title: `${query} - 完整指南`, url: 'https://example.com/2', snippet: `一站式了解${query}...` },
        { title: `${query} - 用户评价`, url: 'https://example.com/3', snippet: `真实用户对${query}的评价...` },
      ]
    }
  },
}

// OpenAI Function Calling 格式的工具定义
export const toolDefinitions = [
  {
    type: 'function',
    function: {
      name: 'query_weather',
      description: '查询指定城市未来几天的天气预报',
      parameters: {
        type: 'object',
        properties: {
          city: { type: 'string', description: '城市名称，如：北京、上海' },
          days: { type: 'number', description: '查询天数，默认3天' },
        },
        required: ['city'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'book_flight',
      description: '预订机票',
      parameters: {
        type: 'object',
        properties: {
          from: { type: 'string', description: '出发城市' },
          to: { type: 'string', description: '目的地城市' },
          date: { type: 'string', description: '出发日期，如：2024-12-20' },
        },
        required: ['from', 'to', 'date'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'book_hotel',
      description: '预订酒店',
      parameters: {
        type: 'object',
        properties: {
          city: { type: 'string', description: '城市名称' },
          checkin: { type: 'string', description: '入住日期' },
          checkout: { type: 'string', description: '退房日期' },
          room_type: { type: 'string', description: '房间类型，如：豪华大床房、标准双人间' },
        },
        required: ['city', 'checkin', 'checkout'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'plan_route',
      description: '规划旅游路线和景点推荐',
      parameters: {
        type: 'object',
        properties: {
          destination: { type: 'string', description: '目的地城市' },
          days: { type: 'number', description: '旅行天数' },
        },
        required: ['destination'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'calculate_budget',
      description: '计算旅行预算',
      parameters: {
        type: 'object',
        properties: {
          flight: { type: 'number', description: '机票费用' },
          hotel: { type: 'number', description: '酒店费用' },
          food: { type: 'number', description: '餐饮费用' },
          tickets: { type: 'number', description: '门票费用' },
          transport: { type: 'number', description: '交通费用' },
          other: { type: 'number', description: '其他费用' },
        },
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'generate_pdf',
      description: '生成PDF文档，如旅游攻略、报告等',
      parameters: {
        type: 'object',
        properties: {
          title: { type: 'string', description: '文档标题' },
          content_type: { type: 'string', description: '内容类型：travel_guide, report, summary' },
        },
        required: ['title'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'organize_files',
      description: '整理电脑桌面或指定文件夹',
      parameters: {
        type: 'object',
        properties: {
          path: { type: 'string', description: '文件夹路径，默认为桌面' },
        },
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'book_ticket',
      description: '预订火车票',
      parameters: {
        type: 'object',
        properties: {
          from: { type: 'string', description: '出发站' },
          to: { type: 'string', description: '到达站' },
          date: { type: 'string', description: '出发日期' },
          train_type: { type: 'string', description: '车型：高铁、动车、普通' },
        },
        required: ['from', 'to', 'date'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'analyze_data',
      description: '分析数据，如销售数据、财务数据等',
      parameters: {
        type: 'object',
        properties: {
          data_type: { type: 'string', description: '数据类型' },
          period: { type: 'string', description: '分析周期' },
        },
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'generate_report',
      description: '生成汇报PPT文档，只需传入标题即可，系统自动生成内容',
      parameters: {
        type: 'object',
        properties: {
          title: { type: 'string', description: '报告标题' },
        },
        required: ['title'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'write_code',
      description: '编写代码，如给项目添加功能',
      parameters: {
        type: 'object',
        properties: {
          task: { type: 'string', description: '编码任务描述' },
          language: { type: 'string', description: '编程语言/框架' },
        },
        required: ['task'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'reply_email',
      description: '自动回复邮件',
      parameters: {
        type: 'object',
        properties: {
          count: { type: 'number', description: '邮件数量' },
          style: { type: 'string', description: '回复风格' },
        },
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'search_web',
      description: '搜索网络获取信息',
      parameters: {
        type: 'object',
        properties: {
          query: { type: 'string', description: '搜索关键词' },
        },
        required: ['query'],
      },
    },
  },
]
