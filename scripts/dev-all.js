import { spawn } from 'node:child_process'

const commands = [
  { name: 'server', args: ['run', 'dev:server'] },
  { name: 'web', args: ['run', 'dev'] },
]

const children = commands.map(({ name, args }) => {
  const child = spawn('npm', args, {
    stdio: 'inherit',
    shell: process.platform === 'win32',
  })

  child.on('exit', (code, signal) => {
    if (code && code !== 0) {
      console.error(`[${name}] exited with code ${code}`)
      shutdown(code)
    }
    if (signal) {
      shutdown(0)
    }
  })

  return child
})

let shuttingDown = false

function shutdown(code = 0) {
  if (shuttingDown) return
  shuttingDown = true
  for (const child of children) {
    if (!child.killed) child.kill('SIGTERM')
  }
  process.exit(code)
}

process.on('SIGINT', () => shutdown(0))
process.on('SIGTERM', () => shutdown(0))
