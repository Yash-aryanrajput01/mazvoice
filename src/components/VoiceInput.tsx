import { useState } from 'react'
import { Mic, MicOff, Square, Volume2 } from 'lucide-react'
import { useVoice, locale } from '../services/speech'
import type { Language, Translate } from '../utils/wages'

type Props = { lang: Language, t: Translate, onWords: (text: string) => void, compact?: boolean }
export function VoiceInput({ lang, t, onWords, compact }: Props) {
  const voice = useVoice(lang, onWords)
  const busy = voice.state !== 'idle'
  const blocked = !voice.supported
  const label = blocked ? t('Voice unavailable', 'वॉइस उपलब्ध नहीं', 'Voice available nahi hai')
    : voice.state === 'starting' ? t('Starting microphone…', 'माइक शुरू हो रहा है…', 'Mic shuru ho raha hai…')
    : voice.state === 'listening' ? t('Listening · tap to stop', 'सुन रहे हैं · रोकें', 'Sun rahe hain · rok dein')
    : voice.state === 'stopping' ? t('Finishing…', 'पूरा हो रहा है…', 'Poora ho raha hai…')
    : voice.error ? t('Retry microphone', 'माइक फिर आज़माएँ', 'Mic phir try karein')
    : t('Tap to speak', 'बोलने के लिए दबाएँ', 'Bolne ke liye tap karein')
  const message = blocked ? t('This browser cannot take dictation. Type your answer below.', 'यह ब्राउज़र आवाज़ नहीं ले सकता। नीचे लिखें।', 'Is browser mein dictation nahi hai. Neeche type karein.')
    : voice.error === 'not-allowed' || voice.error === 'service-not-allowed' ? t('Microphone access was denied. Allow access or type below.', 'माइक की अनुमति नहीं मिली। अनुमति दें या नीचे लिखें।', 'Mic permission nahi mili. Allow karein ya neeche type karein.')
    : voice.error ? t('Speech input did not finish. Try again or type below.', 'आवाज़ दर्ज नहीं हुई। फिर कोशिश करें या नीचे लिखें।', 'Voice record nahi hui. Phir try karein ya neeche type karein.')
    : t('Your browser may process audio online.', 'आपका ब्राउज़र आवाज़ ऑनलाइन संसाधित कर सकता है।', 'Aapka browser audio online process kar sakta hai.')
  return <div className={'voicebox ' + (compact ? 'compact ' : '') + (busy ? 'busy' : '')}>
    <button type="button" className="voiceAction" disabled={blocked || voice.state === 'stopping'} onClick={busy ? voice.stop : voice.listen}>
      <span className="micDisc">{blocked ? <MicOff/> : busy ? <Square/> : <Mic/>}</span>
      <strong>{label}</strong>
    </button>
    <small role="status">{voice.interim || message}</small>
  </div>
}

export function ReadAloud({ lang, t, text }: { lang: Language, t: Translate, text: string }) {
  const [error, setError] = useState(false)
  function read() {
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      setError(true)
      return
    }
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = locale(lang)
    utterance.onerror = e => setError(!['canceled', 'interrupted'].includes(e.error))
    setError(false)
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }
  return <div className="reader"><button type="button" className="iconbtn" title={t('Read aloud', 'सुनें', 'Sunein')} aria-label={t('Read aloud', 'सुनें', 'Sunein')} onClick={read}><Volume2 size={19}/></button>
    {error && <small role="status">{t('Read-aloud unavailable.', 'पढ़कर सुनाना उपलब्ध नहीं।', 'Read-aloud available nahi hai.')}</small>}</div>
}

