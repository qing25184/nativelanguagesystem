import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import https from 'https'
import fs from 'fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { agentRouter } from './agent.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

dotenv.config({ path: join(__dirname, '..', '.env') })

const app = express()
const PORT = process.env.PORT || 3000

const downloadsDir = join(__dirname, '../public/downloads')
if (!fs.existsSync(downloadsDir)) {
  fs.mkdirSync(downloadsDir, { recursive: true })
}

app.use(cors())
app.use(express.json({ limit: '10mb' }))

app.use('/api/agent', agentRouter)

app.use('/downloads', express.static(downloadsDir))

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', model: 'qwen-plus', timestamp: new Date().toISOString() })
})

app.listen(PORT, () => {
  console.log(`\n`)
  console.log(`  🚀 OneOS Server running at http://localhost:${PORT}`)
  console.log(`  🤖 AI Model: qwen-plus (阿里云通义千问)`)
  console.log(`  🔑 API Key: ${process.env.DASHSCOPE_API_KEY ? '已配置' : '未配置❌'}\n`)
})
