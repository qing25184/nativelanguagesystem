<template>
  <div v-if="agentState.finalResult" class="glass-panel p-6 animate-fade-in">
    <div class="flex items-center gap-3 mb-6">
      <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
        <CheckCircle class="w-6 h-6 text-white" />
      </div>
      <div>
        <h2 class="text-xl font-bold text-white">{{ agentState.finalResult.title }}</h2>
        <p class="text-sm text-gray-400">任务已完成</p>
      </div>
    </div>
    
    <ResultAIResponse v-if="agentState.finalResult.type === 'ai_response'" :data="agentState.finalResult" />
    <ResultTrip v-else-if="agentState.finalResult.type === 'trip'" :data="agentState.finalResult" />
    <ResultFiles v-else-if="agentState.finalResult.type === 'files'" :data="agentState.finalResult" />
    <ResultTicket v-else-if="agentState.finalResult.type === 'ticket'" :data="agentState.finalResult" />
    <ResultReport v-else-if="agentState.finalResult.type === 'report'" :data="agentState.finalResult" />
    <ResultCode v-else-if="agentState.finalResult.type === 'code'" :data="agentState.finalResult" />
    <ResultEmail v-else-if="agentState.finalResult.type === 'email'" :data="agentState.finalResult" />
  </div>
</template>

<script setup>
import { CheckCircle } from 'lucide-vue-next'
import { agentState } from '../stores/agentStore'
import ResultAIResponse from './results/ResultAIResponse.vue'
import ResultTrip from './results/ResultTrip.vue'
import ResultFiles from './results/ResultFiles.vue'
import ResultTicket from './results/ResultTicket.vue'
import ResultReport from './results/ResultReport.vue'
import ResultCode from './results/ResultCode.vue'
import ResultEmail from './results/ResultEmail.vue'
</script>
