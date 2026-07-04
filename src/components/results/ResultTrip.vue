<template>
  <div class="space-y-6">
    <div class="grid grid-cols-3 gap-4">
      <div class="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
        <div class="flex items-center gap-2 mb-1">
          <Cloud class="w-4 h-4 text-blue-400" />
          <span class="text-xs text-blue-400">Day 1</span>
        </div>
        <p class="text-sm text-white">{{ data.weather.day1 }}</p>
      </div>
      <div class="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
        <div class="flex items-center gap-2 mb-1">
          <Cloud class="w-4 h-4 text-blue-400" />
          <span class="text-xs text-blue-400">Day 2</span>
        </div>
        <p class="text-sm text-white">{{ data.weather.day2 }}</p>
      </div>
      <div class="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
        <div class="flex items-center gap-2 mb-1">
          <Cloud class="w-4 h-4 text-blue-400" />
          <span class="text-xs text-blue-400">Day 3</span>
        </div>
        <p class="text-sm text-white">{{ data.weather.day3 }}</p>
      </div>
    </div>
    
    <div v-for="(day, index) in data.days" :key="index" class="space-y-3">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
          <span class="text-sm font-bold text-white">{{ day.day.split(' ')[1] }}</span>
        </div>
        <div>
          <h3 class="font-medium text-white">{{ day.day }}</h3>
          <p class="text-sm text-gray-400">{{ day.title }}</p>
        </div>
      </div>
      
      <div class="ml-13 space-y-2">
        <div
          v-for="(activity, aIndex) in day.activities"
          :key="aIndex"
          class="flex gap-4 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all"
        >
          <span class="text-sm font-medium text-primary-400 w-16">{{ activity.time }}</span>
          <div class="flex-1">
            <p class="text-sm text-white">{{ activity.activity }}</p>
            <p class="text-xs text-gray-500 mt-0.5">{{ activity.detail }}</p>
          </div>
        </div>
      </div>
    </div>
    
    <div class="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
      <div class="flex items-center gap-2 mb-4">
        <Calculator class="w-5 h-5 text-yellow-400" />
        <h3 class="font-medium text-white">预算总计</h3>
        <span class="ml-auto text-xl font-bold text-yellow-400">¥{{ data.budget.total.toLocaleString() }}</span>
      </div>
      <div class="grid grid-cols-3 gap-3">
        <div v-for="item in data.budget.breakdown" :key="item.item" class="text-center">
          <p class="text-xs text-gray-400">{{ item.item }}</p>
          <p class="text-sm font-medium text-white">¥{{ item.cost.toLocaleString() }}</p>
        </div>
      </div>
    </div>
    
    <div class="flex justify-end gap-3">
      <button class="btn-secondary flex items-center gap-2">
        <Calendar class="w-4 h-4" />
        保存到日历
      </button>
      <button class="btn-primary flex items-center gap-2">
        <FileText class="w-4 h-4" />
        生成PDF攻略
      </button>
    </div>
  </div>
</template>

<script setup>
import { Cloud, Calculator, Calendar, FileText } from 'lucide-vue-next'

defineProps({
  data: {
    type: Object,
    required: true
  }
})
</script>
