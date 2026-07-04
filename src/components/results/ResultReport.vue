<template>
  <div class="space-y-6">
    <div class="grid grid-cols-4 gap-4">
      <div class="p-4 rounded-xl bg-primary-500/10 border border-primary-500/20">
        <TrendingUp class="w-6 h-6 text-primary-400 mb-2" />
        <p class="text-2xl font-bold text-white">¥{{ data.summary.totalSales.toLocaleString() }}</p>
        <p class="text-xs text-gray-400">{{ data.summary.month }}销售额</p>
      </div>
      <div class="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
        <ArrowUpRight class="w-6 h-6 text-green-400 mb-2" />
        <p class="text-2xl font-bold text-green-400">+{{ data.summary.growth }}%</p>
        <p class="text-xs text-gray-400">环比增长</p>
      </div>
      <div class="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
        <MapPin class="w-6 h-6 text-blue-400 mb-2" />
        <p class="text-2xl font-bold text-white">{{ data.summary.regions }}</p>
        <p class="text-xs text-gray-400">覆盖区域</p>
      </div>
      <div class="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
        <BarChart3 class="w-6 h-6 text-purple-400 mb-2" />
        <p class="text-2xl font-bold text-white">4</p>
        <p class="text-xs text-gray-400">核心产品</p>
      </div>
    </div>
    
    <div class="grid grid-cols-2 gap-4">
      <div class="p-4 rounded-xl bg-white/5 border border-white/10">
        <h3 class="text-sm font-medium text-gray-400 mb-4">{{ data.charts[0].title }}</h3>
        <div class="flex items-end justify-between h-32 gap-2">
          <div v-for="(value, index) in data.charts[0].data" :key="index" class="flex-1 flex flex-col items-center gap-1">
            <div class="w-full bg-gradient-to-t from-primary-500 to-primary-400 rounded-t-lg transition-all duration-500" :style="{ height: `${(value / Math.max(...data.charts[0].data)) * 100}%` }" />
            <span class="text-xs text-gray-400">{{ data.charts[0].labels[index] }}</span>
          </div>
        </div>
      </div>
      
      <div class="p-4 rounded-xl bg-white/5 border border-white/10">
        <h3 class="text-sm font-medium text-gray-400 mb-4">{{ data.charts[1].title }}</h3>
        <div class="relative h-32">
          <svg class="w-full h-full" viewBox="0 0 200 100">
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="rgba(14, 165, 233, 0.5)" />
                <stop offset="100%" stop-color="rgba(14, 165, 233, 0)" />
              </linearGradient>
            </defs>
            <path :d="areaPath" fill="url(#lineGradient)" />
            <path :d="linePath" fill="none" stroke="#0ea5e9" stroke-width="2" />
            <circle v-for="(point, index) in linePoints" :key="index" :cx="point.x" :cy="point.y" r="4" fill="#0ea5e9" />
          </svg>
          <div class="absolute bottom-0 left-0 right-0 flex justify-between px-2">
            <span v-for="label in data.charts[1].labels" :key="label" class="text-xs text-gray-400">{{ label }}</span>
          </div>
        </div>
      </div>
    </div>
    
    <div class="p-4 rounded-xl bg-white/5 border border-white/10">
      <h3 class="text-sm font-medium text-gray-400 mb-4">产品销售排行</h3>
      <div class="space-y-3">
        <div v-for="(product, index) in data.topProducts" :key="index" class="flex items-center gap-3">
          <span class="w-6 text-center text-sm font-medium" :class="index < 3 ? 'text-yellow-400' : 'text-gray-400'">{{ index + 1 }}</span>
          <div class="flex-1">
            <div class="flex items-center justify-between mb-1">
              <span class="text-sm text-white">{{ product.name }}</span>
              <span class="text-sm text-gray-400">¥{{ product.sales.toLocaleString() }} ({{ product.percentage }}%)</span>
            </div>
            <div class="h-2 bg-white/10 rounded-full overflow-hidden">
              <div class="h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-full" :style="{ width: `${product.percentage}%` }" />
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
      <h3 class="text-sm font-medium text-yellow-400 mb-3">建议</h3>
      <div class="space-y-2">
        <div v-for="(rec, index) in data.recommendations" :key="index" class="flex items-start gap-2">
          <Lightbulb class="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
          <span class="text-sm text-gray-300">{{ rec }}</span>
        </div>
      </div>
    </div>
    
    <div class="flex justify-end gap-3">
      <button class="btn-secondary flex items-center gap-2">
        <Table class="w-4 h-4" />
        导出Excel
      </button>
      <button class="btn-primary flex items-center gap-2">
        <Presentation class="w-4 h-4" />
        生成PPT
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { TrendingUp, ArrowUpRight, MapPin, BarChart3, Lightbulb, Table, Presentation } from 'lucide-vue-next'

const props = defineProps({
  data: {
    type: Object,
    required: true
  }
})

const linePoints = computed(() => {
  const data = props.data.charts[1].data
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  
  return data.map((value, index) => ({
    x: (index / (data.length - 1)) * 200,
    y: 100 - ((value - min) / range) * 80 - 10
  }))
})

const linePath = computed(() => {
  if (linePoints.value.length === 0) return ''
  return linePoints.value.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
})

const areaPath = computed(() => {
  if (linePoints.value.length === 0) return ''
  const path = linePoints.value.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  const lastPoint = linePoints.value[linePoints.value.length - 1]
  const firstPoint = linePoints.value[0]
  return `${path} L ${lastPoint.x} 100 L ${firstPoint.x} 100 Z`
})
</script>
