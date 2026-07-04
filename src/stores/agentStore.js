import { reactive, ref, computed } from 'vue'

export const agentState = reactive({
  isProcessing: false,
  currentStep: '',
  currentAgent: '',
  thinkingHistory: [],
  toolCalls: [],
  finalResult: null,
  userQuery: '',
  isDigitalTwinActive: false,
  digitalTwinProfile: null,
})

export const availableTools = [
  { id: 'weather', name: '天气查询', icon: 'Cloud', color: 'bg-blue-500' },
  { id: 'flight', name: '机票预订', icon: 'Plane', color: 'bg-orange-500' },
  { id: 'hotel', name: '酒店预订', icon: 'Building', color: 'bg-purple-500' },
  { id: 'route', name: '路线规划', icon: 'Map', color: 'bg-green-500' },
  { id: 'budget', name: '预算计算', icon: 'Calculator', color: 'bg-yellow-500' },
  { id: 'pdf', name: 'PDF生成', icon: 'FileText', color: 'bg-red-500' },
  { id: 'browser', name: '浏览器操作', icon: 'Globe', color: 'bg-cyan-500' },
  { id: 'filesystem', name: '文件管理', icon: 'Folder', color: 'bg-indigo-500' },
  { id: 'excel', name: 'Excel处理', icon: 'Table', color: 'bg-emerald-500' },
  { id: 'ppt', name: 'PPT生成', icon: 'Presentation', color: 'bg-pink-500' },
  { id: 'code', name: '代码生成', icon: 'Code', color: 'bg-gray-500' },
  { id: 'email', name: '邮件处理', icon: 'Mail', color: 'bg-teal-500' },
]

export const agents = [
  { id: 'planner', name: 'Planner', role: '规划者', color: 'from-blue-500 to-blue-600', description: '分析用户需求，制定执行计划' },
  { id: 'executor', name: 'Executor', role: '执行者', color: 'from-green-500 to-green-600', description: '执行具体任务，调用工具' },
  { id: 'reviewer', name: 'Reviewer', role: '审核者', color: 'from-purple-500 to-purple-600', description: '审核结果，确保质量' },
]

export const mockScenarios = {
  '旅游': {
    thinking: [
      '用户想要制作旅游计划，首先需要确定目的地和时间',
      '分析需求：需要查询天气、交通、住宿、行程规划',
      '制定执行计划：先查天气，再订机票，然后订酒店，最后规划路线',
      '估算预算并生成PDF攻略',
    ],
    tools: ['weather', 'flight', 'hotel', 'route', 'budget', 'pdf'],
    result: {
      type: 'trip',
      title: '北京三日游计划',
      days: [
        {
          day: 'Day 1',
          title: '抵达北京 - 历史文化之旅',
          activities: [
            { time: '09:00', activity: '抵达北京首都机场', detail: '乘坐CA1234航班，预计08:30到达' },
            { time: '10:30', activity: '入住酒店', detail: '北京王府井大饭店，豪华大床房' },
            { time: '12:00', activity: '午餐', detail: '全聚德烤鸭店（王府井店）' },
            { time: '14:00', activity: '故宫博物院', detail: '参观太和殿、乾清宫、御花园' },
            { time: '17:00', activity: '天安门广场', detail: '观看降旗仪式' },
            { time: '19:00', activity: '晚餐', detail: '四季民福（故宫店）' },
          ]
        },
        {
          day: 'Day 2',
          title: '长城与皇家园林',
          activities: [
            { time: '07:30', activity: '早餐', detail: '酒店自助早餐' },
            { time: '08:30', activity: '八达岭长城', detail: '世界文化遗产，不到长城非好汉' },
            { time: '12:00', activity: '午餐', detail: '长城脚下公社餐厅' },
            { time: '14:00', activity: '颐和园', detail: '中国现存规模最大的皇家园林' },
            { time: '17:30', activity: '圆明园', detail: '万园之园遗址公园' },
            { time: '19:30', activity: '晚餐', detail: '大董烤鸭店' },
          ]
        },
        {
          day: 'Day 3',
          title: '现代北京 - 返程',
          activities: [
            { time: '08:00', activity: '早餐', detail: '酒店自助早餐' },
            { time: '09:00', activity: '鸟巢与水立方', detail: '2008年奥运会场馆' },
            { time: '11:00', activity: '奥林匹克森林公园', detail: '休闲散步，感受自然' },
            { time: '12:30', activity: '午餐', detail: '西贝莜面村' },
            { time: '14:00', activity: '三里屯太古里', detail: '购物休闲，感受时尚' },
            { time: '16:30', activity: '前往机场', detail: 'CA4321航班，19:00起飞' },
          ]
        }
      ],
      budget: {
        total: 6880,
        breakdown: [
          { item: '机票', cost: 2000 },
          { item: '酒店', cost: 1800 },
          { item: '餐饮', cost: 1200 },
          { item: '门票', cost: 600 },
          { item: '交通', cost: 480 },
          { item: '其他', cost: 800 },
        ]
      },
      weather: {
        day1: '晴，25-32°C',
        day2: '多云，23-30°C',
        day3: '晴转多云，24-31°C',
      }
    }
  },
  '整理': {
    thinking: [
      '用户想要整理桌面，需要分析文件类型',
      '识别图片、PDF、文档等不同类型文件',
      '制定整理策略：按类型分类，删除重复文件',
      '执行整理操作',
    ],
    tools: ['filesystem'],
    result: {
      type: 'files',
      title: '桌面整理完成',
      statistics: {
        totalFiles: 156,
        movedFiles: 89,
        deletedDuplicates: 12,
        organizedFolders: 6,
      },
      folders: [
        { name: '图片', count: 45, size: '235 MB' },
        { name: '文档', count: 32, size: '45 MB' },
        { name: 'PDF', count: 28, size: '189 MB' },
        { name: '视频', count: 12, size: '1.2 GB' },
        { name: '下载', count: 25, size: '89 MB' },
        { name: '其他', count: 14, size: '23 MB' },
      ],
      actions: [
        '✓ 移动 45 张图片到「图片」文件夹',
        '✓ 移动 28 个PDF到「PDF」文件夹',
        '✓ 删除 12 个重复文件',
        '✓ 创建 6 个分类文件夹',
        '✓ 清理桌面快捷方式',
      ]
    }
  },
  '抢票': {
    thinking: [
      '用户想要抢票，需要打开12306网站',
      '模拟登录流程',
      '选择日期和车次',
      '完成购票流程',
    ],
    tools: ['browser'],
    result: {
      type: 'ticket',
      title: '购票成功',
      details: {
        from: '上海',
        to: '北京',
        date: '2024-12-20',
        train: 'G102',
        time: '06:17 - 11:58',
        seat: '二等座',
        price: 553,
        status: '已支付',
      },
      steps: [
        '✓ 打开12306官网',
        '✓ 自动登录账号',
        '✓ 选择出发地：上海',
        '✓ 选择目的地：北京',
        '✓ 选择日期：2024-12-20',
        '✓ 选择车次：G102',
        '✓ 选择座位：二等座',
        '✓ 提交订单并支付',
      ]
    }
  },
  '统计': {
    thinking: [
      '用户想要统计销售数据',
      '需要读取Excel文件',
      '进行数据汇总和分析',
      '生成可视化图表',
      '制作PPT汇报',
    ],
    tools: ['excel', 'ppt'],
    result: {
      type: 'report',
      title: '销售数据统计报告',
      summary: {
        totalSales: 1258000,
        month: '2024年11月',
        growth: 12.5,
        regions: 5,
      },
      charts: [
        { type: 'bar', title: '各区域销售额', data: [320000, 280000, 250000, 220000, 188000], labels: ['华东', '华南', '华北', '西南', '其他'] },
        { type: 'line', title: '月度趋势', data: [980000, 1050000, 1120000, 1258000], labels: ['8月', '9月', '10月', '11月'] },
      ],
      topProducts: [
        { name: '产品A', sales: 420000, percentage: 33.4 },
        { name: '产品B', sales: 310000, percentage: 24.6 },
        { name: '产品C', sales: 280000, percentage: 22.2 },
        { name: '产品D', sales: 248000, percentage: 19.8 },
      ],
      recommendations: [
        '加大产品A在西南地区的推广',
        '考虑产品D的促销活动',
        '关注华南地区的增长潜力',
      ]
    }
  },
  '代码': {
    thinking: [
      '用户想要给Vue项目增加登录功能',
      '分析项目结构和现有代码',
      '设计登录页面和API接口',
      '实现前端组件和路由',
      '编写后端验证逻辑',
      '测试并提交代码',
    ],
    tools: ['code'],
    result: {
      type: 'code',
      title: '登录功能开发完成',
      changes: [
        { file: 'src/views/Login.vue', action: '新建', description: '登录页面组件' },
        { file: 'src/router/index.js', action: '修改', description: '添加登录路由和守卫' },
        { file: 'src/stores/auth.js', action: '新建', description: '用户认证状态管理' },
        { file: 'src/utils/api.js', action: '修改', description: '添加登录API接口' },
        { file: 'server/auth.js', action: '新建', description: '后端认证逻辑' },
      ],
      summary: '已成功为Vue项目添加完整的登录功能，包含：',
      features: [
        '✓ 用户注册与登录',
        '✓ JWT Token认证',
        '✓ 路由守卫保护',
        '✓ 密码加密存储',
        '✓ 登录状态持久化',
      ],
      commit: 'feat(auth): 添加完整登录功能\n\n- 新建登录页面组件\n- 添加路由守卫\n- 实现JWT认证\n- 添加密码加密',
    }
  },
  '邮件': {
    thinking: [
      '用户想要回复所有邮件',
      '需要先读取用户邮件',
      '分析邮件内容和优先级',
      '根据用户风格生成回复',
      '发送回复邮件',
    ],
    tools: ['email'],
    result: {
      type: 'email',
      title: '邮件处理完成',
      statistics: {
        totalEmails: 15,
        replied: 12,
        deferred: 3,
        timeSaved: '约15分钟',
      },
      replies: [
        { subject: '关于项目进度的询问', from: '张经理', status: '已回复', style: '专业正式' },
        { subject: '周末聚会邀请', from: '李华', status: '已回复', style: '友好轻松' },
        { subject: '会议时间确认', from: '王总', status: '已回复', style: '简洁明确' },
        { subject: '技术问题咨询', from: '陈工程师', status: '已回复', style: '专业详细' },
      ],
      deferred: [
        '需要查看附件后回复',
        '需要与团队讨论后回复',
        '非紧急事项，稍后处理',
      ]
    }
  },
}

export const getScenarioByQuery = (query) => {
  if (query.includes('旅游') || query.includes('旅行') || query.includes('计划')) return mockScenarios['旅游']
  if (query.includes('整理') || query.includes('桌面') || query.includes('文件')) return mockScenarios['整理']
  if (query.includes('抢票') || query.includes('购票') || query.includes('12306')) return mockScenarios['抢票']
  if (query.includes('统计') || query.includes('数据') || query.includes('销售')) return mockScenarios['统计']
  if (query.includes('代码') || query.includes('编程') || query.includes('开发')) return mockScenarios['代码']
  if (query.includes('邮件') || query.includes('回复')) return mockScenarios['邮件']
  return mockScenarios['旅游']
}
