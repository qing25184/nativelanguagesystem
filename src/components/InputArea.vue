<template>
  <div class="w-full max-w-3xl mx-auto">
    <div class="glass-panel p-6 glow-effect">
      <div class="flex items-center gap-3 mb-4">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
          <Cpu class="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 class="text-lg font-bold text-white">OneOS</h2>
          <p class="text-xs text-gray-400">全球首个自然语言操作系统</p>
        </div>
        <div class="ml-auto hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-xs text-green-300">
          <span class="w-1.5 h-1.5 rounded-full bg-green-400" />
          可离线演示
        </div>
      </div>
      
      <div class="relative">
        <div class="flex items-center gap-3">
          <div class="flex-1 relative">
            <input
              v-model="query"
              @keyup.enter="submitQuery"
              type="text"
              placeholder="告诉 AI 你的目标..."
              class="w-full glass-input text-lg pr-12"
              :disabled="isProcessing"
            />
            <div v-if="!isProcessing && suggestions.length > 0" class="absolute top-full left-0 right-0 mt-2 glass-panel p-2 z-50">
              <button
                v-for="(suggestion, index) in suggestions"
                :key="index"
                @click="selectSuggestion(suggestion)"
                class="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 text-sm text-gray-300 transition-all"
              >
                <Sparkles class="w-4 h-4 inline-block mr-2 text-primary-400" />
                {{ suggestion }}
              </button>
            </div>
          </div>
          <button
            @click="submitQuery"
            :disabled="isProcessing || !query.trim()"
            class="btn-primary flex items-center gap-2 px-8"
            :class="{ 'opacity-50 cursor-not-allowed': isProcessing || !query.trim() }"
          >
            <Send v-if="!isProcessing" class="w-4 h-4" />
            <Loader2 v-else class="w-4 h-4 animate-spin" />
            <span>{{ isProcessing ? '执行中' : '执行' }}</span>
          </button>
        </div>
        
        <div v-if="!isProcessing && !query" class="mt-4 flex flex-wrap gap-2">
          <span class="text-xs text-gray-500">评审路线：</span>
          <button
            v-for="example in examples"
            :key="example"
            @click="selectSuggestion(example)"
            class="px-3 py-1 rounded-full text-xs bg-white/10 hover:bg-white/20 text-gray-400 hover:text-gray-300 transition-all"
          >
            {{ example }}
          </button>
        </div>
      </div>
      
      <div v-if="agentState.userQuery && !isProcessing" class="mt-4 p-3 rounded-xl bg-white/5 border border-white/10">
        <div class="flex items-center gap-2 text-sm">
          <MessageCircle class="w-4 h-4 text-gray-500" />
          <span class="text-gray-400">上次指令：</span>
          <span class="text-gray-200">{{ agentState.userQuery }}</span>
          <button
            @click="$emit('clear')"
            class="ml-auto text-xs text-gray-500 hover:text-gray-400"
          >
            清除
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Cpu, Send, Loader2, Sparkles, MessageCircle } from 'lucide-vue-next'
import { agentState } from '../stores/agentStore'

const emit = defineEmits(['submit', 'clear'])

const query = ref('')

const isProcessing = computed(() => agentState.isProcessing)

const examples = [
  '帮我制定北京三日游计划',
  '帮我分析本月销售数据并生成报告',
  '帮我回复所有未读邮件',
  '帮我整理桌面文件',
  '帮我订一张明天去上海的高铁票',
  '给这个Vue项目增加登录功能',
]

const suggestions = computed(() => {
  if (!query.value) return []
  return examples.filter(e => e.includes(query.value))
})

const submitQuery = () => {
  if (!query.value.trim() || isProcessing.value) return
  emit('submit', query.value)
}

const selectSuggestion = (suggestion) => {
  query.value = suggestion
}
</script>
