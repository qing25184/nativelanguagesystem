<template>
  <div class="space-y-6">
    <!-- AI 回复内容 -->
    <div class="p-6 rounded-xl bg-gradient-to-br from-primary-500/10 to-primary-600/10 border border-primary-500/20">
      <div class="flex items-center gap-3 mb-4">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
          <Sparkles class="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 class="font-medium text-white">AI 回复</h3>
          <p class="text-xs text-gray-400">由通义千问生成</p>
        </div>
      </div>
      <div class="prose prose-invert max-w-none" v-html="renderedContent"></div>
    </div>

    <!-- 工具调用结果 -->
    <div v-if="data.toolCalls && data.toolCalls.length > 0" class="space-y-4">
      <h3 class="text-sm font-medium text-gray-400 flex items-center gap-2">
        <Wrench class="w-4 h-4" />
        工具调用详情 ({{ data.toolCalls.length }})
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          v-for="(tool, index) in data.toolCalls"
          :key="index"
          class="p-4 rounded-xl bg-white/5 border border-white/10"
        >
          <div class="flex items-center gap-3 mb-3">
            <div
              class="w-8 h-8 rounded-lg flex items-center justify-center"
              :class="getToolColor(tool.name)"
            >
              <component :is="getToolIcon(tool.name)" class="w-4 h-4 text-white" />
            </div>
            <div class="flex-1">
              <p class="text-sm font-medium text-white">{{ getToolDisplayName(tool.name) }}</p>
              <p class="text-xs text-gray-500">{{ tool.name }}</p>
            </div>
            <CheckCircle class="w-4 h-4 text-green-400" />
          </div>

          <!-- 参数 -->
          <div v-if="tool.args && Object.keys(tool.args).length > 0" class="mb-3">
            <p class="text-xs text-gray-500 mb-1">参数：</p>
            <div class="flex flex-wrap gap-1">
              <span
                v-for="(value, key) in tool.args"
                :key="key"
                class="text-xs px-2 py-0.5 bg-white/5 rounded text-gray-300"
              >
                {{ key }}: {{ value }}
              </span>
            </div>
          </div>

          <!-- 结果 -->
          <div v-if="tool.result">
            <p class="text-xs text-gray-500 mb-1">结果：</p>
            <pre class="text-xs text-gray-300 bg-black/20 p-2 rounded-lg overflow-x-auto max-h-48">{{ JSON.stringify(tool.result, null, 2) }}</pre>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Sparkles, Wrench, CheckCircle, Cloud, Plane, Building, Map, Calculator, FileText, Folder, Table, Presentation, Code, Mail, Globe, Package } from 'lucide-vue-next'

const props = defineProps({
  data: {
    type: Object,
    required: true
  }
})

const toolIcons = {
  query_weather: Cloud,
  book_flight: Plane,
  book_hotel: Building,
  plan_route: Map,
  calculate_budget: Calculator,
  generate_pdf: FileText,
  organize_files: Folder,
  book_ticket: Globe,
  analyze_data: Table,
  generate_report: Presentation,
  write_code: Code,
  reply_email: Mail,
  search_web: Globe,
}

const toolColors = {
  query_weather: 'bg-blue-500',
  book_flight: 'bg-orange-500',
  book_hotel: 'bg-purple-500',
  plan_route: 'bg-green-500',
  calculate_budget: 'bg-yellow-500',
  generate_pdf: 'bg-red-500',
  organize_files: 'bg-indigo-500',
  book_ticket: 'bg-cyan-500',
  analyze_data: 'bg-emerald-500',
  generate_report: 'bg-pink-500',
  write_code: 'bg-gray-500',
  reply_email: 'bg-teal-500',
  search_web: 'bg-cyan-500',
}

const toolNames = {
  query_weather: '天气查询',
  book_flight: '机票预订',
  book_hotel: '酒店预订',
  plan_route: '路线规划',
  calculate_budget: '预算计算',
  generate_pdf: 'PDF生成',
  organize_files: '文件管理',
  book_ticket: '购票',
  analyze_data: '数据分析',
  generate_report: '报告生成',
  write_code: '代码生成',
  reply_email: '邮件处理',
  search_web: '网络搜索',
}

const getToolIcon = (name) => toolIcons[name] || Package
const getToolColor = (name) => toolColors[name] || 'bg-gray-500'
const getToolDisplayName = (name) => toolNames[name] || name

// 简单的 Markdown 渲染
const renderedContent = computed(() => {
  let content = props.data.content || ''
  // 转义 HTML
  content = content.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  // 标题
  content = content.replace(/^### (.*$)/gim, '<h3 class="text-lg font-medium text-white mt-4 mb-2">$1</h3>')
  content = content.replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold text-white mt-4 mb-2">$1</h2>')
  content = content.replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold text-white mt-4 mb-3">$1</h1>')
  // 粗体
  content = content.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-medium">$1</strong>')
  // 列表
  content = content.replace(/^\- (.*$)/gim, '<li class="text-gray-300 ml-4">$1</li>')
  content = content.replace(/(<li.*<\/li>)/s, '<ul class="space-y-1 my-2">$1</ul>')
  // 换行
  content = content.replace(/\n/g, '<br>')
  // 段落
  content = content.replace(/(<br>){2,}/g, '</p><p class="text-gray-300 mb-2">')
  content = '<p class="text-gray-300 mb-2">' + content + '</p>'
  return content
})
</script>
