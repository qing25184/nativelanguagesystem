<template>
  <div class="glass-panel p-4">
    <h3 class="text-sm font-medium text-gray-400 mb-3">智能体状态</h3>
    <div class="space-y-2">
      <div
        v-for="agent in agents"
        :key="agent.id"
        class="flex items-center gap-3 p-2 rounded-lg transition-all duration-300"
        :class="{
          'bg-white/10': agentState.currentAgent === agent.id,
          'opacity-50': agentState.currentAgent !== agent.id && !agentState.isProcessing
        }"
      >
        <div
          class="w-3 h-3 rounded-full transition-all duration-300"
          :class="[
            agentState.currentAgent === agent.id ? 'animate-pulse' : '',
            agent.id === 'planner' ? 'bg-blue-400' : '',
            agent.id === 'executor' ? 'bg-green-400' : '',
            agent.id === 'reviewer' ? 'bg-purple-400' : '',
          ]"
        />
        <div class="flex-1">
          <div class="flex items-center gap-2">
            <span class="text-sm font-medium text-white">{{ agent.name }}</span>
            <span class="text-xs text-gray-500">({{ agent.role }})</span>
          </div>
          <div class="text-xs text-gray-500">{{ agent.description }}</div>
        </div>
        <div
          v-if="agentState.currentAgent === agent.id"
          class="text-xs text-primary-400 font-medium"
        >
          {{ agentState.currentStep }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { agents, agentState } from '../stores/agentStore'
</script>
