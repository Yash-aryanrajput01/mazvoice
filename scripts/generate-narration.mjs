import { mkdir, rename, stat, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { createServer } from 'vite'

const { values } = parseArgs({
  options: {
    'dry-run': { type: 'boolean' },
    clip: { type: 'string' },
    language: { type: 'string' },
  },
})

async function run() {
  if (values.language && !['en', 'hi'].includes(values.language)) {
    throw new Error('Use --language en or --language hi.')
  }

  const server = await createServer({
    configFile: false,
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, watch: null },
  })
  let jobs
  try {
    const { narrationIds, clipFile, clipText } = await server.ssrLoadModule('/src/content/narration.ts')
    if (values.clip && !narrationIds.includes(values.clip)) throw new Error('Unknown narration clip.')
    jobs = narrationIds.filter(id => !values.clip || values.clip === id).flatMap(id => [
      { lang: 'en', text: clipText(id, 'English'), file: clipFile(id, 'English') },
      { lang: 'hi', text: clipText(id, 'हिन्दी'), file: clipFile(id, 'हिन्दी') },
    ]).filter(job => !values.language || values.language === job.lang)
  } finally {
    await server.close()
  }

  const pending = []
  for (const job of jobs) {
    const path = resolve('public/narration', job.file)
    const info = await stat(path).catch(error => {
      if (error.code === 'ENOENT') return undefined
      throw error
    })
    if (!info?.size) pending.push({ ...job, path })
  }
  const characters = pending.reduce((total, job) => total + Array.from(job.text).length, 0)
  console.log(`${pending.length} clips to generate (${characters} input characters). ${jobs.length - pending.length} existing clips skipped.`)
  if (values['dry-run'] || !pending.length) return

  const apiKey = process.env.ELEVENLABS_API_KEY?.trim()
  if (!apiKey || apiKey === 'your-api-key') {
    throw new Error('Set ELEVENLABS_API_KEY in the local .env file, then run the command again.')
  }
  const { ElevenLabsClient } = await import('@elevenlabs/elevenlabs-js')
  const client = new ElevenLabsClient({ apiKey })
  const defaultVoice = 'JBFqnCBsd6RMkjVDRZzb'
  for (const job of pending) {
    const voice = (job.lang === 'en' ? process.env.ELEVENLABS_VOICE_EN : process.env.ELEVENLABS_VOICE_HI)?.trim() || defaultVoice
    let bytes
    try {
      const stream = await client.textToSpeech.convert(voice, {
        text: job.text,
        modelId: 'eleven_multilingual_v2',
        outputFormat: 'mp3_44100_64',
      }, { maxRetries: 0, timeoutInSeconds: 90 })
      bytes = Buffer.from(await new Response(stream).arrayBuffer())
    } catch (error) {
      const suffix = Number.isInteger(error?.statusCode) ? ` (HTTP ${error.statusCode})` : ''
      throw new Error(`ElevenLabs could not generate ${job.file}${suffix}.`)
    }
    if (!bytes.length) throw new Error(`ElevenLabs returned empty audio for ${job.file}.`)
    await mkdir(dirname(job.path), { recursive: true })
    const draftPath = `${job.path}.${process.pid}.tmp`
    await writeFile(draftPath, bytes)
    await rename(draftPath, job.path)
    console.log(`Generated ${job.file}`)
  }
}

await run().catch(error => {
  console.error(error.message)
  process.exitCode = 1
})

