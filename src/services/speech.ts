import { useEffect, useRef, useState } from 'react'
import type { Language } from '../utils/wages'

type RecognitionResult = { isFinal: boolean, 0: { transcript: string } }
interface BrowserRecognition {
  lang: string
  interimResults: boolean
  continuous: boolean
  onstart: (() => void) | null
  onend: (() => void) | null
  onerror: ((event: { error: string }) => void) | null
  onresult: ((event: { resultIndex: number, results: ArrayLike<RecognitionResult> }) => void) | null
  start(): void
  stop(): void
  abort(): void
}
type Constructor = new () => BrowserRecognition
const speechWindow = window as Window & { SpeechRecognition?: Constructor, webkitSpeechRecognition?: Constructor }
const Constructor = speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition
export const locale = (lang: Language) => lang === 'English' ? 'en-IN' : 'hi-IN'

export function useVoice(lang: Language, onWords: (text: string) => void) {
  const current = useRef<BrowserRecognition | null>(null)
  const callback = useRef(onWords)
  callback.current = onWords
  const [state, setState] = useState<'idle' | 'starting' | 'listening' | 'stopping'>('idle')
  const [error, setError] = useState('')
  const [interim, setInterim] = useState('')
  useEffect(() => () => {
    const instance = current.current
    current.current = null
    instance?.abort()
    window.speechSynthesis?.cancel()
  }, [])

  function listen() {
    if (!Constructor || current.current) return
    window.speechSynthesis?.cancel()
    const instance = new Constructor()
    current.current = instance
    instance.lang = locale(lang)
    instance.interimResults = true
    instance.continuous = false
    setError('')
    setState('starting')
    instance.onstart = () => { if (current.current === instance) setState('listening') }
    instance.onresult = event => {
      if (current.current !== instance) return
      let partial = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i]
        if (result.isFinal) callback.current(result[0].transcript.trim())
        else partial += result[0].transcript
      }
      setInterim(partial)
    }
    instance.onerror = event => {
      if (current.current === instance && event.error !== 'aborted') setError(event.error)
    }
    instance.onend = () => {
      if (current.current !== instance) return
      current.current = null
      setState('idle')
      setInterim('')
    }
    try { instance.start() } catch {
      current.current = null
      setError('unavailable')
      setState('idle')
    }
  }

  function stop() {
    if (current.current) {
      setState('stopping')
      current.current.stop()
    }
  }
  return { supported: Boolean(Constructor), state, error, interim, listen, stop }
}

