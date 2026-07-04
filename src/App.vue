<template>
  <div class="min-h-screen">
    <div class="relative z-10">
      <header class="py-6 px-4">
        <div class="max-w-7xl mx-auto flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
              <Cpu class="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 class="text-xl font-bold text-white">OneOS</h1>
              <p class="text-xs text-gray-500">The First Natural Language OS</p>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <button class="p-2 rounded-lg hover:bg-white/10 transition-all">
              <Settings class="w-5 h-5 text-gray-400" />
            </button>
            <button class="p-2 rounded-lg hover:bg-white/10 transition-all">
              <HelpCircle class="w-5 h-5 text-gray-400" />
            </button>
            <div class="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center">
              <User class="w-4 h-4 text-white" />
            </div>
          </div>
        </div>
      </header>
      
      <main class="px-4 pb-8">
        <div class="max-w-7xl mx-auto">
          <section class="py-8">
            <div class="text-center mb-8">
              <div class="inline-flex items-center gap-2 px-3 py-1 mb-5 rounded-full border border-white/10 bg-white/5 text-xs text-primary-300">
                <Sparkles class="w-3.5 h-3.5" />
                TRAE AI 创造力大赛 Demo
              </div>
              <h2 class="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                不再打开 App，
                <span class="text-gradient">只需说出目标</span>
              </h2>
              <p class="text-gray-400 max-w-2xl mx-auto">
                OneOS 把用户目标转化为可执行任务链，由 Planner、Executor、Reviewer 多智能体协作，自动选择工具并交付结果。
              </p>
            </div>
            
            <InputArea @submit="handleSubmit" @clear="handleClear" />

            <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div
                v-for="metric in heroMetrics"
                :key="metric.label"
                class="glass-panel p-4"
              >
                <p class="text-2xl font-bold text-white">{{ metric.value }}</p>
                <p class="mt-1 text-sm text-gray-400">{{ metric.label }}</p>
              </div>
            </div>
          </section>
          
          <section v-if="agentState.isProcessing || agentState.thinkingHistory.length > 0 || agentState.toolCalls.length > 0" class="py-8">
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div class="lg:col-span-2 space-y-6">
                <ThinkingPanel />
                <ToolCallingPanel />
              </div>
              <div class="space-y-6">
                <AgentStatus />
                <DigitalTwinPanel @command="handleSubmit" />
              </div>
            </div>
          </section>
          
          <section v-if="agentState.finalResult" class="py-8">
            <div class="max-w-4xl mx-auto">
              <ResultPanel />
            </div>
          </section>
          
          <section v-if="!agentState.isProcessing && !agentState.finalResult" class="py-12">
            <div class="mb-8">
              <div class="flex items-center justify-between gap-4 mb-4">
                <div>
                  <h3 class="text-xl font-bold text-white">5 分钟评审 Demo</h3>
                  <p class="text-sm text-gray-500 mt-1">选择一个目标，OneOS 会自动完成拆解、调用和交付。</p>
                </div>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  v-for="scenario in demoScenarios"
                  :key="scenario.title"
                  @click="handleSubmit(scenario.query)"
                  class="glass-panel p-5 text-left hover:bg-white/10 transition-all group"
                >
                  <div class="flex items-center gap-3 mb-4">
                    <div class="w-10 h-10 rounded-xl flex items-center justify-center" :class="scenario.color">
                      <component :is="scenario.icon" class="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p class="font-medium text-white">{{ scenario.title }}</p>
                      <p class="text-xs text-gray-500">{{ scenario.time }}</p>
                    </div>
                  </div>
                  <p class="text-sm text-gray-300 mb-4">{{ scenario.query }}</p>
                  <div class="flex items-center gap-2 text-xs text-primary-300">
                    <Play class="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    开始体验
                  </div>
                </button>
              </div>
            </div>

            <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div
                v-for="tool in availableTools.slice(0, 8)"
                :key="tool.id"
                class="glass-panel p-4 text-center hover:bg-white/10 transition-all cursor-pointer group"
              >
                <div
                  class="w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                  :class="tool.color"
                >
                  <component :is="getIcon(tool.icon)" class="w-6 h-6 text-white" />
                </div>
                <p class="text-sm font-medium text-white">{{ tool.name }}</p>
              </div>
            </div>
          </section>
        </div>
      </main>
      
      <footer class="py-6 px-4 border-t border-white/10">
        <div class="max-w-7xl mx-auto flex items-center justify-between">
          <div class="flex items-center gap-4">
            <p class="text-sm text-gray-500">OneOS - The First Natural Language Operating System</p>
          </div>
          <div class="flex items-center gap-4">
            <span class="text-xs text-gray-500">TRAE AI 创造力大赛参赛作品</span>
          </div>
        </div>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { Cpu, Settings, HelpCircle, User, Cloud, Plane, Building, Map, Calculator, FileText, Globe, Folder, Table, Presentation, Code, Mail, Package, Sparkles, Play, BriefcaseBusiness, UserRoundCog } from 'lucide-vue-next'
import { useAgent } from './composables/useAgent'
import InputArea from './components/InputArea.vue'
import ThinkingPanel from './components/ThinkingPanel.vue'
import ToolCallingPanel from './components/ToolCallingPanel.vue'
import AgentStatus from './components/AgentStatus.vue'
import DigitalTwinPanel from './components/DigitalTwinPanel.vue'
import ResultPanel from './components/ResultPanel.vue'
import { availableTools, agentState } from './stores/agentStore'

const { runAgent, clearState } = useAgent()

const iconMap = {
  Cloud, Plane, Building, Map, Calculator, FileText, Globe, Folder, Table, Presentation, Code, Mail
}

const heroMetrics = [
  { value: '1 句话', label: '从自然语言目标开始' },
  { value: '3 智能体', label: '规划、执行、审核闭环' },
  { value: '12 工具', label: '覆盖旅行、办公、浏览器、代码等任务' },
]

const demoScenarios = [
  {
    title: '旅行规划',
    query: '帮我制定北京三日游计划',
    time: '约 70 秒完整体验',
    icon: Plane,
    color: 'bg-orange-500',
  },
  {
    title: '办公自动化',
    query: '帮我分析本月销售数据并生成报告',
    time: '展示 Excel 到 PPT',
    icon: BriefcaseBusiness,
    color: 'bg-emerald-500',
  },
  {
    title: '数字分身',
    query: '帮我回复所有未读邮件',
    time: '体现个人风格代理',
    icon: UserRoundCog,
    color: 'bg-purple-500',
  },
]

const getIcon = (iconName) => iconMap[iconName] || Package

const handleSubmit = (query) => {
  runAgent(query)
}

const handleClear = () => {
  clearState()
}
</script>
