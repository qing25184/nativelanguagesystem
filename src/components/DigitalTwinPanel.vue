<template>
  <div class="glass-panel p-4">
    <div class="flex items-center justify-between mb-4">
      <div class="flex items-center gap-2">
        <Sparkles class="w-5 h-5 text-purple-400" />
        <h3 class="text-sm font-medium text-gray-400">AI 数字分身</h3>
      </div>
      <button
        @click="toggleDigitalTwin"
        class="relative w-12 h-6 rounded-full transition-all duration-300"
        :class="agentState.isDigitalTwinActive ? 'bg-purple-500' : 'bg-gray-600'"
      >
        <div
          class="absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300"
          :class="agentState.isDigitalTwinActive ? 'left-7' : 'left-1'"
        />
      </button>
    </div>
    
    <div v-if="!agentState.isDigitalTwinActive" class="text-center py-6">
      <div class="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-purple-500/20 to-purple-600/20 flex items-center justify-center">
        <UserPlus class="w-8 h-8 text-purple-400" />
      </div>
      <p class="text-sm text-gray-400 mb-2">开启你的 AI 数字分身</p>
      <p class="text-xs text-gray-500">学习你的习惯，成为你的 AI 代理人</p>
    </div>
    
    <div v-else class="space-y-4">
      <div class="flex items-center gap-4 p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30">
        <div class="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
          <User class="w-6 h-6 text-white" />
        </div>
        <div>
          <p class="font-medium text-white">我的数字分身</p>
          <p class="text-xs text-purple-300">已学习你的风格和习惯</p>
        </div>
        <div class="ml-auto">
          <div class="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        </div>
      </div>
      
      <div class="space-y-3">
        <div class="flex items-center gap-2 text-sm">
          <CheckCircle class="w-4 h-4 text-green-400" />
          <span class="text-gray-300">已学习聊天记录风格</span>
        </div>
        <div class="flex items-center gap-2 text-sm">
          <CheckCircle class="w-4 h-4 text-green-400" />
          <span class="text-gray-300">已分析工作习惯</span>
        </div>
        <div class="flex items-center gap-2 text-sm">
          <CheckCircle class="w-4 h-4 text-green-400" />
          <span class="text-gray-300">已同步日程偏好</span>
        </div>
      </div>
      
      <div class="p-3 rounded-xl bg-white/5 border border-white/10">
        <p class="text-xs text-gray-400 mb-2">推荐指令</p>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="cmd in quickCommands"
            :key="cmd"
            @click="$emit('command', cmd)"
            class="px-3 py-1.5 rounded-full text-xs bg-white/10 hover:bg-white/20 text-gray-300 transition-all"
          >
            {{ cmd }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Sparkles, UserPlus, User, CheckCircle } from 'lucide-vue-next'
import { agentState } from '../stores/agentStore'

defineEmits(['command'])

const quickCommands = ['帮我回复所有邮件', '帮我安排明天', '按我的风格写一封邮件']

const toggleDigitalTwin = () => {
  agentState.isDigitalTwinActive = !agentState.isDigitalTwinActive
}
</script>
