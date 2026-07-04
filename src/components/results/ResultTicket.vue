<template>
  <div class="space-y-6">
    <div class="p-6 rounded-xl bg-gradient-to-r from-primary-500/20 to-primary-600/20 border border-primary-500/30">
      <div class="flex items-center justify-between mb-4">
        <div class="text-center">
          <p class="text-3xl font-bold text-white">{{ data.details.from }}</p>
          <p class="text-xs text-gray-400">出发站</p>
        </div>
        
        <div class="flex items-center gap-4">
          <Train class="w-12 h-12 text-primary-400" />
          <div class="text-center">
            <p class="text-xl font-bold text-white">{{ data.details.train }}</p>
            <p class="text-sm text-primary-400">{{ data.details.time }}</p>
          </div>
          <Train class="w-12 h-12 text-primary-400 transform -scale-x-100" />
        </div>
        
        <div class="text-center">
          <p class="text-3xl font-bold text-white">{{ data.details.to }}</p>
          <p class="text-xs text-gray-400">到达站</p>
        </div>
      </div>
      
      <div class="flex items-center justify-between pt-4 border-t border-white/20">
        <div>
          <p class="text-sm text-gray-400">日期</p>
          <p class="text-lg font-medium text-white">{{ data.details.date }}</p>
        </div>
        <div>
          <p class="text-sm text-gray-400">座位</p>
          <p class="text-lg font-medium text-white">{{ data.details.seat }}</p>
        </div>
        <div>
          <p class="text-sm text-gray-400">价格</p>
          <p class="text-lg font-bold text-yellow-400">¥{{ data.details.price }}</p>
        </div>
        <div>
          <p class="text-sm text-gray-400">状态</p>
          <p class="text-lg font-medium text-green-400">{{ data.details.status }}</p>
        </div>
      </div>
    </div>
    
    <div class="p-4 rounded-xl bg-white/5 border border-white/10">
      <h3 class="text-sm font-medium text-gray-400 mb-3">购票流程</h3>
      <div class="space-y-2">
        <div v-for="(step, index) in data.steps" :key="index" class="flex items-center gap-3">
          <div class="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
            <CheckCircle class="w-4 h-4 text-green-400" />
          </div>
          <span class="text-sm text-gray-300">{{ step }}</span>
        </div>
      </div>
    </div>
    
    <div class="flex justify-end gap-3">
      <button class="btn-secondary flex items-center gap-2">
        <Download class="w-4 h-4" />
        下载电子票
      </button>
      <button class="btn-primary flex items-center gap-2">
        <Share2 class="w-4 h-4" />
        分享给好友
      </button>
    </div>
  </div>
</template>

<script setup>
import { Train, CheckCircle, Download, Share2 } from 'lucide-vue-next'

defineProps({
  data: {
    type: Object,
    required: true
  }
})
</script>
