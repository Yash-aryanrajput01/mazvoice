import { AudioLines, Check, ChevronDown, FileText, FlaskConical, Globe2, LockKeyhole, RotateCcw, ShieldCheck } from 'lucide-react'
import type { Language, Translate } from '../utils/wages'

export function Topbar({ lang, t, setLang }: { lang: Language, t: Translate, setLang: (lang: Language) => void }) {
  return <header className="topbar"><div className="wrap topinner">
    <div className="brand"><img src="/voice.svg" width="38" height="38" alt=""/><span>Maz<span>Voice</span></span></div>
    <div className="lang"><Globe2 size={17}/><select aria-label="Language / भाषा" value={lang} onChange={e => setLang(e.target.value as Language)}>
      <option>English</option><option>हिन्दी</option><option>Hinglish</option></select><ChevronDown size={15}/></div>
    <span className="headPrivacy"><LockKeyhole size={15}/>{t('Local workspace', 'स्थानीय कार्यक्षेत्र', 'Local workspace')}</span>
  </div></header>
}

function Soundwave() {
  return <svg className="wave" viewBox="0 0 560 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="ink" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox"><stop stopColor="#39bea5" stopOpacity="0"/><stop offset=".27" stopColor="#58dfb8"/><stop offset=".68" stopColor="#92f1c7"/><stop offset="1" stopColor="#20a799"/></linearGradient></defs>
    {Array.from({length: 31}, (_, line) => {
      const pts = Array.from({length: 149}, (_, i) => {
        const x = i * 4
        const envelope = 12 + 56 * Math.exp(-Math.pow((x - 265) / 165, 2))
        const y = 105 + envelope * Math.sin(x / 46 - line / 19) * Math.cos(x / 113 + line / 28) + (line - 15) * 1.5
        return (i === 0 ? 'M' : 'L') + x + ',' + y.toFixed(1)
      }).join(' ')
      return <path key={line} d={pts} fill="none" stroke="url(#ink)" strokeWidth="1.25"/>
    })}
  </svg>
}

export function Hero({ t }: { t: Translate }) {
  return <section className="hero"><Soundwave/><div className="heroCopy">
    <span className="heroLabel"><AudioLines size={17}/>{t('Worker assistance', 'श्रमिक सहायता', 'Worker assistance')}</span>
    <h1>{t('Your voice, your rights.', 'आपकी आवाज़, आपका हक़।', 'Aapki awaaz, aapka haq.')}</h1>
    <p>{t('Talk through a wage issue and prepare a report in your own words.', 'अपनी मज़दूरी की समस्या बताएँ और अपने शब्दों में रिपोर्ट तैयार करें।', 'Apni mazdoori ki baat batayein aur apne shabdon mein report banayein.')}</p>
  </div></section>
}

export function Progress({ labels, step, go }: { labels: string[], step: number, go: (i: number) => void }) {
  return <nav className="steps" aria-label="Case progress">{labels.map((label, i) =>
    <button key={i} className={i === step ? 'current' : i < step ? 'complete' : ''} disabled={i > step}
      aria-current={step === i ? 'step' : undefined} onClick={() => go(i)}>
      <span>{i < step ? <Check size={15}/> : i + 1}</span>{label}
    </button>)}</nav>
}

export function Sidebar({ t, sample, reset, hasDraft, saved }: { t: Translate, sample: () => void, reset: () => void, hasDraft: boolean, saved: boolean }) {
  return <aside>
    <section className="demo card"><div className="demoArt" aria-hidden="true"><div className="paper rear"></div><div className="paper front"><FileText size={16}/><i/><i/><i/><b>₹</b></div></div>
      <div className="demoBody"><span className="eyebrow"><FlaskConical size={14}/>{t('Sample scenario', 'नमूना मामला', 'Sample scenario')}</span>
      <h3>{t('Six days of unpaid work', 'छह दिन की बकाया मज़दूरी', 'Chhe din ki baaki mazdoori')}</h3>
      <p>{t('Explore a case with 26 days worked, 20 days paid, and a ₹200 daily wage.', '26 दिन काम, 20 दिन का भुगतान और ₹200 रोज़ की मज़दूरी का उदाहरण देखें।', '26 din kaam, 20 din ki payment aur ₹200 daily wage ka example dekhein.')}</p>
      <button className="sampleButton" onClick={sample}>{t('Try sample case', 'नमूना मामला देखें', 'Sample case kholein')}</button></div>
    </section>
    <section className="privacy card"><ShieldCheck size={22}/><div><h3>{t('Your local draft', 'आपका स्थानीय ड्राफ़्ट', 'Aapka local draft')}</h3>
      <p>{saved ? t('This browser saves your case on this device. Reset it when using a shared device.', 'इस डिवाइस के ब्राउज़र में आपका मामला सहेजा जाता है। साझा डिवाइस पर इसे रीसेट करें।', 'Case isi device ke browser mein save hota hai. Shared device par reset karein.')
        : t('Storage is unavailable. Download your report before closing.', 'स्टोरेज उपलब्ध नहीं है। बंद करने से पहले रिपोर्ट डाउनलोड करें।', 'Storage available nahi hai. Band karne se pehle report download karein.')}</p>
      <button className="textButton" onClick={reset} disabled={!hasDraft}><RotateCcw size={14}/>{t('Reset draft', 'ड्राफ़्ट रीसेट करें', 'Draft reset karein')}</button></div>
    </section>
  </aside>
}

