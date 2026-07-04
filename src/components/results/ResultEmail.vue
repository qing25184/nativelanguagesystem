<template>
  <div class="space-y-6">
    <div class="grid grid-cols-4 gap-4">
      <div class="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
        <Mail class="w-8 h-8 mx-auto mb-2 text-primary-400" />
        <p class="text-2xl font-bold text-white">{{ data.statistics.totalEmails }}</p>
        <p class="text-xs text-gray-400">总邮件数</p>
      </div>
      <div class="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-center">
        <Send class="w-8 h-8 mx-auto mb-2 text-green-400" />
        <p class="text-2xl font-bold text-green-400">{{ data.statistics.replied }}</p>
        <p class="text-xs text-gray-400">已回复</p>
      </div>
      <div class="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-center">
        <Clock class="w-8 h-8 mx-auto mb-2 text-yellow-400" />
        <p class="text-2xl font-bold text-yellow-400">{{ data.statistics.deferred }}</p>
        <p class="text-xs text-gray-400">待处理</p>
      </div>
      <div class="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-center">
        <Zap class="w-8 h-8 mx-auto mb-2 text-blue-400" />
        <p class="text-2xl font-bold text-white">{{ data.statistics.timeSaved }}</p>
        <p class="text-xs text-gray-400">节省时间</p>
      </div>
    </div>
    
    <div class="p-4 rounded-xl bg-white/5 border border-white/10">
      <h3 class="text-sm font-medium text-gray-400 mb-4">已回复邮件</h3>
      <div class="space-y-3">
        <div
          v-for="(reply, index) in data.replies"
          :key="index"
          class="flex items-center gap-4 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
        >
          <div class="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
            <User class="w-5 h-5 text-white" />
          </div>
          <div class="flex-1">
            <p class="text-sm font-medium text-white">{{ reply.subject }}</p>
            <div class="flex items-center gap-2 text-xs text-gray-400">
              <span>{{ reply.from }}</span>
              <span class="text-gray-600">·</span>
              <span
                class="px-2 py-0.5 rounded-full"
                :class="getStyleClass(reply.style)"
              >
                {{ reply.style }}
              </span>
            </div>
          </div>
          <div class="flex items-center gap-1 text-green-400">
            <CheckCircle class="w-4 h-4" />
            <span class="text-xs">{{ reply.status }}</span>
          </div>
        </div>
      </div>
    </div>
    
    <div class="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
      <h3 class="text-sm font-medium text-yellow-400 mb-3">待处理邮件</h3>
      <div class="space-y-2">
        <div v-for="(item, index) in data.deferred" :key="index" class="flex items-start gap-2">
          <AlertCircle class="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
          <span class="text-sm text-gray-300">{{ item }}</span>
        </div>
      </div>
    </div>
    
    <div class="flex justify-end gap-3">
      <button class="btn-secondary flex items-center gap-2">
        <RefreshCw class="w-4 h-4" />
        继续处理
      </button>
      <button class="btn-primary flex items-center gap-2">
        <Inbox class="w-4 h-4" />
        查看全部邮件
      </button>
    </div>
  </div>
</template>

<script setup>
import { Mail, Send, Clock, Zap, User, CheckCircle, AlertCircle, RefreshCw, Inbox } from 'lucide-vue-next'

defineProps({
  data: {
    type: Object,
    required: true
  }
})

const getStyleClass = (style) => {
  const map = {
    '专业正式': 'bg-blue-500/20 text-blue-400',
    '友好轻松': 'bg-green-500/20 text-green-400',
    '简洁明确': 'bg-purple-500/20 text-purple-400',
    '专业详细': 'bg-orange-500/20 text-orange-400',
  }
  return map[style] || 'bg-gray-500/20 text-gray-400'
}
</script>
