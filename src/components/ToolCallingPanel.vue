<template>
  <div class="glass-panel p-4">
    <div class="flex items-center gap-2 mb-4">
      <Wrench class="w-5 h-5 text-primary-400" />
      <h3 class="text-sm font-medium text-gray-400">工具调用</h3>
    </div>
    
    <div v-if="agentState.toolCalls.length === 0 && !agentState.isProcessing" class="text-center py-8 text-gray-500">
      <Package class="w-8 h-8 mx-auto mb-2 opacity-50" />
      <p class="text-sm">AI 将在这里调用工具</p>
    </div>
    
    <div v-else class="space-y-2">
      <div
        v-for="(tool, index) in agentState.toolCalls"
        :key="tool.id"
        class="flex items-center gap-3 p-3 rounded-xl transition-all duration-300 animate-slide-up"
        :class="[
          tool.status === 'completed' ? 'bg-green-500/10 border border-green-500/20' : 'bg-white/5',
        ]"
        :style="{ animationDelay: `${index * 0.15}s` }"
      >
        <div
          class="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300"
          :class="[
            tool.color,
            tool.status === 'completed' ? 'opacity-100' : 'opacity-60',
          ]"
        >
          <component :is="getIcon(tool.icon)" class="w-5 h-5 text-white" />
        </div>
        
        <div class="flex-1">
          <div class="flex items-center gap-2">
            <span class="text-sm font-medium text-white">{{ tool.name }}</span>
            <span
              v-if="tool.status === 'completed'"
              class="text-xs px-2 py-0.5 bg-green-500/20 text-green-400 rounded-full"
            >
              ✓ 完成
            </span>
            <span
              v-else
              class="text-xs px-2 py-0.5 bg-yellow-500/20 text-yellow-400 rounded-full"
            >
              执行中
            </span>
          </div>
          <div class="flex items-center gap-2 text-xs text-gray-500">
            <span>{{ tool.startTime }}</span>
            <span v-if="tool.endTime">→ {{ tool.endTime }}</span>
          </div>
        </div>
        
        <div v-if="tool.status === 'running'" class="w-5 h-5">
          <Loader2 class="w-5 h-5 text-primary-400 animate-spin" />
        </div>
        <div v-else class="w-5 h-5">
          <CheckCircle class="w-5 h-5 text-green-400" />
        </div>
      </div>
    </div>
    
    <div v-if="agentState.toolCalls.length > 0" class="mt-4 pt-4 border-t border-white/10">
      <div class="flex items-center justify-between text-sm">
        <span class="text-gray-400">已调用工具</span>
        <span class="text-primary-400 font-medium">
          {{ completedCount }} / {{ agentState.toolCalls.length }}
        </span>
      </div>
      <div class="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          class="h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-full transition-all duration-500"
          :style="{ width: `${progress}%` }"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Wrench, Package, Loader2, CheckCircle, Cloud, Plane, Building, Map, Calculator, FileText, Globe, Folder, Table, Presentation, Code, Mail } from 'lucide-vue-next'
import { agentState } from '../stores/agentStore'

const iconMap = {
  Cloud, Plane, Building, Map, Calculator, FileText, Globe, Folder, Table, Presentation, Code, Mail
}

const getIcon = (iconName) => iconMap[iconName] || Package

const completedCount = computed(() => 
  agentState.toolCalls.filter(t => t.status === 'completed').length
)

const progress = computed(() => {
  if (agentState.toolCalls.length === 0) return 0
  return (completedCount.value / agentState.toolCalls.length) * 100
})
</script>
