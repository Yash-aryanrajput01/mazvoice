import { useEffect, useRef, useState } from 'react'
import { Square, Volume2 } from 'lucide-react'
import { clipFile, narrationParts, type NarrationId } from '../content/narration'
import { beginNarration, releaseNarration } from '../services/speech-playback'
import type { Language, Translate } from '../utils/wages'

type Props = {
  lang: Language
  t: Translate
  clip: NarrationId
  labelled?: boolean
  localDetails?: string
}

export function ReadAloud({ lang, t, clip, labelled, localDetails }: Props) {
  const [playing, setPlaying] = useState(false)
  const [status, setStatus] = useState<'unavailable' | 'noLocalVoice'>()
  const cancel = useRef<((unmount?: boolean) => void) | undefined>(undefined)

  useEffect(() => {
    setPlaying(false)
    setStatus(undefined)
    return () => { cancel.current?.(true) }
  }, [lang, clip, localDetails])

  function read() {
    if (cancel.current) { cancel.current(); return }
    let player: HTMLAudioElement | undefined
    let usedSpeech = false
    let stopped = false
    let detailsUnavailable = false
    const synthesis = window.speechSynthesis
    const language = lang === 'हिन्दी' ? 'hi-IN' : 'en-IN'
    const shortLanguage = language.slice(0, 2)

    function cleanUp() {
      if (!player) return
      player.onended = null
      player.onerror = null
      player.pause()
      player.removeAttribute('src')
      player.load()
      player = undefined
    }
    function stop(unmount = false) {
      stopped = true
      cleanUp()
      if (usedSpeech) synthesis?.cancel()
      cancel.current = undefined
      releaseNarration(stop)
      if (!unmount) setPlaying(false)
    }
    function finish(nextStatus?: typeof status) {
      if (stopped) return
      stop()
      setStatus(nextStatus ?? (detailsUnavailable ? 'noLocalVoice' : undefined))
    }
    function speak(chunks: string[], privateText: boolean, done: () => void) {
      if (stopped) return
      if (!synthesis || typeof SpeechSynthesisUtterance === 'undefined') {
        if (privateText) { detailsUnavailable = true; done() }
        else finish('unavailable')
        return
      }
      const voices = synthesis.getVoices().filter(voice => {
        const code = voice.lang.toLowerCase()
        return (code === shortLanguage || code.startsWith(shortLanguage + '-')) && (!privateText || voice.localService === true)
      })
      const matchingVoice = voices.find(voice => voice.lang.toLowerCase() === language.toLowerCase()) ?? voices[0]
      if (privateText && !matchingVoice) { detailsUnavailable = true; done(); return }
      function next(index: number) {
        if (stopped) return
        if (index === chunks.length) { done(); return }
        const utterance = new SpeechSynthesisUtterance(chunks[index])
        utterance.lang = language
        if (matchingVoice) utterance.voice = matchingVoice
        utterance.onend = () => next(index + 1)
        utterance.onerror = () => finish('unavailable')
        usedSpeech = true
        try { synthesis.speak(utterance) } catch { finish('unavailable') }
      }
      next(0)
    }
    function speakDetails() {
      if (localDetails) speak([localDetails], true, () => finish())
      else finish()
    }
    function fallback() {
      if (stopped || !player) return
      cleanUp()
      speak(narrationParts(clip, lang), false, speakDetails)
    }

    beginNarration(stop)
    cancel.current = stop
    setStatus(undefined)
    setPlaying(true)
    if (lang === 'Hinglish') {
      speak(narrationParts(clip, lang), false, speakDetails)
      return
    }
    player = new Audio('/narration/' + clipFile(clip, lang))
    player.onerror = fallback
    player.onended = () => { cleanUp(); speakDetails() }
    player.play().catch(fallback)
  }

  const label = playing ? t('Stop listening', 'सुनना बंद करें', 'Sunna band karein')
    : labelled ? t('Listen to this guide', 'यह गाइड सुनें', 'Yeh guide sunein')
    : t('Read aloud', 'सुनें', 'Sunein')
  return <div className="reader">
    <button type="button" className={labelled ? 'listenGuide' : 'iconbtn'} title={label} aria-label={label} onClick={read}>
      {playing ? <Square size={18} aria-hidden /> : <Volume2 size={19} aria-hidden />}{labelled && label}
    </button>
    {status && <small role="status">{status === 'noLocalVoice'
      ? t('The figures are shown on screen. An on-device voice is unavailable for this language.', 'आँकड़े स्क्रीन पर हैं। इस भाषा की डिवाइस वाली आवाज़ उपलब्ध नहीं है।', 'Figures screen par hain. Is language ki on-device voice available nahi hai.')
      : t('Audio unavailable. You can read the text on screen.', 'ऑडियो उपलब्ध नहीं है। स्क्रीन पर जानकारी पढ़ें।', 'Audio available nahi hai. Screen par text padhein.')}</small>}
  </div>
}

