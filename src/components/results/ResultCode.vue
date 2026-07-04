<template>
  <div class="space-y-6">
    <div class="p-4 rounded-xl bg-white/5 border border-white/10">
      <h3 class="text-sm font-medium text-gray-400 mb-4">文件变更</h3>
      <div class="space-y-2">
        <div
          v-for="(change, index) in data.changes"
          :key="index"
          class="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
        >
          <div
            class="w-8 h-8 rounded-lg flex items-center justify-center"
            :class="change.action === '新建' ? 'bg-green-500/20' : 'bg-blue-500/20'"
          >
            <FileCode class="w-4 h-4" :class="change.action === '新建' ? 'text-green-400' : 'text-blue-400'" />
          </div>
          <div class="flex-1">
            <div class="flex items-center gap-2">
              <span class="text-sm font-mono text-white">{{ change.file }}</span>
              <span
                class="text-xs px-2 py-0.5 rounded-full"
                :class="change.action === '新建' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'"
              >
                {{ change.action }}
              </span>
            </div>
            <p class="text-xs text-gray-500">{{ change.description }}</p>
          </div>
        </div>
      </div>
    </div>
    
    <div class="p-4 rounded-xl bg-white/5 border border-white/10">
      <h3 class="text-sm font-medium text-gray-400 mb-3">{{ data.summary }}</h3>
      <div class="grid grid-cols-2 gap-2">
        <div v-for="(feature, index) in data.features" :key="index" class="flex items-center gap-2 text-sm text-gray-300">
          <CheckCircle class="w-4 h-4 text-green-400" />
          {{ feature }}
        </div>
      </div>
    </div>
    
    <div class="p-4 rounded-xl bg-gray-800/50 border border-gray-700/50">
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-sm font-medium text-gray-400">Commit 信息</h3>
        <button class="text-xs text-primary-400 hover:text-primary-300 flex items-center gap-1">
          <Copy class="w-3 h-3" />
          复制
        </button>
      </div>
      <pre class="text-sm font-mono text-gray-300 whitespace-pre-wrap bg-black/20 p-3 rounded-lg">{{ data.commit }}</pre>
    </div>
    
    <div class="flex justify-end gap-3">
      <button class="btn-secondary flex items-center gap-2">
        <GitBranch class="w-4 h-4" />
        创建分支
      </button>
      <button class="btn-primary flex items-center gap-2">
        <GitCommit class="w-4 h-4" />
        提交代码
      </button>
    </div>
  </div>
</template>

<script setup>
import { FileCode, CheckCircle, Copy, GitBranch, GitCommit } from 'lucide-vue-next'

defineProps({
  data: {
    type: Object,
    required: true
  }
})
</script>
