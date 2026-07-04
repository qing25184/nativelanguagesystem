<template>
  <div class="glass-panel p-4 h-full">
    <div class="flex items-center gap-2 mb-4">
      <Brain class="w-5 h-5 text-primary-400" />
      <h3 class="text-sm font-medium text-gray-400">思考过程</h3>
    </div>
    
    <div v-if="agentState.thinkingHistory.length === 0 && !agentState.isProcessing" class="text-center py-8 text-gray-500">
      <Sparkles class="w-8 h-8 mx-auto mb-2 opacity-50" />
      <p class="text-sm">AI 将在这里展示思考过程</p>
    </div>
    
    <div v-else-if="agentState.isProcessing && agentState.thinkingHistory.length === 0" class="text-center py-8">
      <div class="flex justify-center gap-1 mb-2">
        <div class="thinking-dot" />
        <div class="thinking-dot" style="animation-delay: 0.2s" />
        <div class="thinking-dot" style="animation-delay: 0.4s" />
      </div>
      <p class="text-sm text-gray-400">AI 正在思考...</p>
    </div>
    
    <div v-else class="space-y-3 max-h-80 overflow-y-auto pr-2">
      <div
        v-for="(thought, index) in agentState.thinkingHistory"
        :key="index"
        class="p-3 rounded-xl bg-white/5 border border-white/5 animate-fade-in"
        :style="{ animationDelay: `${index * 0.1}s` }"
      >
        <div class="flex items-center gap-2 mb-1">
          <span
            class="px-2 py-0.5 rounded-full text-xs font-medium"
            :class="[
              thought.agent === 'planner' ? 'bg-blue-500/20 text-blue-400' : '',
              thought.agent === 'executor' ? 'bg-green-500/20 text-green-400' : '',
              thought.agent === 'reviewer' ? 'bg-purple-500/20 text-purple-400' : '',
            ]"
          >
            {{ getAgentName(thought.agent) }}
          </span>
          <span class="text-xs text-gray-500">{{ thought.timestamp }}</span>
        </div>
        <p class="text-sm text-gray-300">{{ thought.text }}</p>
      </div>
      
      <div v-if="agentState.isProcessing" class="flex items-center gap-2 text-gray-400">
        <div class="thinking-dot" />
        <span class="text-sm">AI 正在思考...</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Brain, Sparkles } from 'lucide-vue-next'
import { agentState } from '../stores/agentStore'

const getAgentName = (agentId) => {
  const map = { planner: 'Planner', executor: 'Executor', reviewer: 'Reviewer' }
  return map[agentId] || agentId
}
</script>
