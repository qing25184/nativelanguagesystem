<template>
  <div class="min-h-screen">
    <div class="fixed inset-0 overflow-hidden pointer-events-none">
      <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-pulse" />
      <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s" />
      <div class="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-500/5 rounded-full blur-2xl" />
    </div>
    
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
              <h2 class="text-4xl font-bold text-white mb-4">
                不再打开 App，而是告诉 AI 你的目标
              </h2>
              <p class="text-gray-400 max-w-2xl mx-auto">
                OneOS 是全球首个自然语言操作系统，通过 AI 智能体协作，一句话即可完成所有工作
              </p>
            </div>
            
            <InputArea @submit="handleSubmit" @clear="handleClear" />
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
import { Cpu, Settings, HelpCircle, User, Cloud, Plane, Building, Map, Calculator, FileText, Globe, Folder, Table, Presentation, Code, Mail, Package } from 'lucide-vue-next'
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

const getIcon = (iconName) => iconMap[iconName] || Package

const handleSubmit = (query) => {
  runAgent(query)
}

const handleClear = () => {
  clearState()
}
</script>
