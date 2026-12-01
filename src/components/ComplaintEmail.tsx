import { useRef, useState, type FormEvent } from 'react'
import { Copy, Mail } from 'lucide-react'
import { complaintBody, complaintSubject } from '../utils/complaint'
import ComplaintContacts from './ComplaintContacts'
import { ReadAloud } from './ReadAloud'
import type { reportData } from '../utils/report'
import { translate, type Draft } from '../utils/wages'

export default function ComplaintEmail({ draft, data }: { draft: Draft, data: ReturnType<typeof reportData> }) {
  const t = translate(draft.lang)
  const [name, setName] = useState('')
  const [employer, setEmployer] = useState('')
  const [subject, setSubject] = useState(() => complaintSubject(draft, data))
  const [showDraft, setShowDraft] = useState(false)
  const [feedback, setFeedback] = useState<{ field: 'subject' | 'body', copied: boolean }>()
  const subjectField = useRef<HTMLInputElement>(null)
  const bodyField = useRef<HTMLTextAreaElement>(null)
  const ready = Boolean(name.trim() && subject.trim())
  const message = showDraft && ready ? complaintBody(draft, data, name, employer) : ''

  function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (ready) {
      setFeedback(undefined)
      setShowDraft(true)
      requestAnimationFrame(() => bodyField.current?.focus())
    }
  }

  async function copy(field: 'subject' | 'body') {
    const element = field === 'subject' ? subjectField.current : bodyField.current
    if (!element) return
    try {
      await navigator.clipboard.writeText(element.value.trim())
      setFeedback({ field, copied: true })
    } catch {
      element.focus()
      element.select()
      setFeedback({ field, copied: false })
    }
  }

  return <section className="complaintEmail noPrint" aria-labelledby="complaint-heading">
    <div className="panelTitle"><h3 id="complaint-heading"><Mail size={21} aria-hidden />{t('Prepare a complaint email', 'शिकायत का ईमेल तैयार करें', 'Complaint email banayein')}</h3><ReadAloud lang={draft.lang} t={t} clip="complaint"/></div>
    <p>{t('Use your wage report to draft a message you can review and paste into your email. Your name and employer details stay in this form until you leave the report.',
      'वेतन रिपोर्ट से ईमेल का मसौदा बनाएँ। उसे पढ़कर अपने ईमेल में पेस्ट करें। नाम और नियोक्ता की जानकारी रिपोर्ट से बाहर निकलने तक इस फ़ॉर्म में रहती है।',
      'Wage report se email draft banayein. Use check karke apne email mein paste karein. Naam aur employer ki details report chhodne tak isi form mein rehti hain.')}</p>
    <form onSubmit={generate}>
      <div className="complaintFields">
        <label>{t('Your full name', 'आपका पूरा नाम', 'Aapka poora naam')}
          <input name="complaint-name" autoComplete="off" maxLength={120} required pattern=".*\S.*" value={name}
            title={t('Enter your full name.', 'अपना पूरा नाम लिखें।', 'Apna poora naam likhein.')}
            onChange={e => { setName(e.target.value); setFeedback(undefined) }}/>
        </label>
        <label>{t('Employer or contractor (optional)', 'नियोक्ता या ठेकेदार (वैकल्पिक)', 'Employer ya contractor (optional)')}
          <input name="complaint-employer" autoComplete="off" maxLength={160} value={employer}
            onChange={e => { setEmployer(e.target.value); setFeedback(undefined) }}/>
        </label>
      </div>
      <label>{t('Email subject', 'ईमेल का विषय', 'Email subject')}
        <input ref={subjectField} name="complaint-subject" autoComplete="off" maxLength={160} required pattern=".*\S.*" value={subject}
          title={t('Enter an email subject.', 'ईमेल का विषय लिखें।', 'Email subject likhein.')}
          onChange={e => { setSubject(e.target.value); setFeedback(undefined) }}/>
      </label>
      <div className="actions">
        <button className="primary" type="submit">{t('Generate email draft', 'ईमेल का मसौदा बनाएँ', 'Email draft banayein')}</button>
      </div>
    </form>
    {message && <div className="complaintPreview">
      <label>{t('Email body', 'ईमेल का संदेश', 'Email ka message')}
        <textarea ref={bodyField} value={message} rows={11} readOnly/>
      </label>
      <div className="actions">
        <button className="secondary" type="button" onClick={() => copy('subject')}><Copy size={16} aria-hidden />{t('Copy subject', 'विषय कॉपी करें', 'Subject copy karein')}</button>
        <button className="secondary" type="button" onClick={() => copy('body')}><Copy size={16} aria-hidden />{t('Copy email body', 'ईमेल संदेश कॉपी करें', 'Email message copy karein')}</button>
      </div>
      {feedback && <p className="copyFeedback" role="status">{feedback.copied
        ? feedback.field === 'subject' ? t('Subject copied.', 'विषय कॉपी हो गया।', 'Subject copy ho gaya.')
          : t('Email body copied.', 'ईमेल संदेश कॉपी हो गया।', 'Email message copy ho gaya.')
        : t('Text selected. Use your device’s copy command.', 'टेक्स्ट चुन लिया गया है। अपने डिवाइस से कॉपी करें।', 'Text select ho gaya. Apne device se copy karein.')}</p>}
    </div>}
    <ComplaintContacts lang={draft.lang} t={t}/>
  </section>
}

