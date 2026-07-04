<template>
  <div class="space-y-6">
    <div class="grid grid-cols-4 gap-4">
      <div class="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
        <File class="w-8 h-8 mx-auto mb-2 text-primary-400" />
        <p class="text-2xl font-bold text-white">{{ data.statistics.totalFiles }}</p>
        <p class="text-xs text-gray-400">总文件数</p>
      </div>
      <div class="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-center">
        <Move class="w-8 h-8 mx-auto mb-2 text-green-400" />
        <p class="text-2xl font-bold text-green-400">{{ data.statistics.movedFiles }}</p>
        <p class="text-xs text-gray-400">已移动</p>
      </div>
      <div class="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-center">
        <Trash2 class="w-8 h-8 mx-auto mb-2 text-red-400" />
        <p class="text-2xl font-bold text-red-400">{{ data.statistics.deletedDuplicates }}</p>
        <p class="text-xs text-gray-400">已删除重复</p>
      </div>
      <div class="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-center">
        <Folder class="w-8 h-8 mx-auto mb-2 text-blue-400" />
        <p class="text-2xl font-bold text-blue-400">{{ data.statistics.organizedFolders }}</p>
        <p class="text-xs text-gray-400">分类文件夹</p>
      </div>
    </div>
    
    <div class="grid grid-cols-3 gap-4">
      <div
        v-for="folder in data.folders"
        :key="folder.name"
        class="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer"
      >
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
            <Folder class="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <p class="font-medium text-white">{{ folder.name }}</p>
            <p class="text-xs text-gray-400">{{ folder.count }} 个文件</p>
          </div>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-sm text-gray-300">{{ folder.size }}</span>
          <ChevronRight class="w-4 h-4 text-gray-500" />
        </div>
      </div>
    </div>
    
    <div class="p-4 rounded-xl bg-white/5 border border-white/10">
      <h3 class="text-sm font-medium text-gray-400 mb-3">整理操作</h3>
      <div class="space-y-2">
        <div v-for="(action, index) in data.actions" :key="index" class="flex items-center gap-2 text-sm text-gray-300">
          <CheckCircle class="w-4 h-4 text-green-400" />
          {{ action }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { File, Move, Trash2, Folder, ChevronRight, CheckCircle } from 'lucide-vue-next'

defineProps({
  data: {
    type: Object,
    required: true
  }
})
</script>
