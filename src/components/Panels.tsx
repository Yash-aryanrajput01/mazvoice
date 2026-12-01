import { useState, type Dispatch, type SetStateAction } from 'react'
import { Keyboard } from 'lucide-react'
import { VoiceInput } from './VoiceInput'
import { ReadAloud } from './ReadAloud'
import { describeCopy, questionHint } from '../content/narration'
import { detailLabels, fieldError, fields, questions, translate, type Draft } from '../utils/wages'
import { spokenNumber } from '../utils/dictation'
export { default as CalculationPanel } from './Calculation'

type Props = {
  draft: Draft
  setDraft: Dispatch<SetStateAction<Draft>>
  go: (step: number, question?: number) => void
}

export function DescriptionPanel({ draft, setDraft, go }: Props) {
  const t = translate(draft.lang)
  const [error, setError] = useState(false)
  const { title: prompt, intro } = describeCopy(t)
  return <form onSubmit={event => {
    event.preventDefault()
    if (!draft.issue.trim()) { setError(true); document.getElementById('issue')?.focus(); return }
    go(1)
  }}>
    <div className="panelTitle"><h2>{prompt}</h2><ReadAloud lang={draft.lang} t={t} clip="describe"/></div>
    <p className="intro">{intro}</p>
    <VoiceInput lang={draft.lang} t={t} onWords={words => setDraft(current => ({ ...current, issue: [current.issue, words].filter(Boolean).join(' ').slice(0, 4000) }))}/>
    <label className="fieldLabel" htmlFor="issue"><Keyboard size={17}/>{t('Your description', 'आपका विवरण', 'Aapka description')}</label>
    <textarea id="issue" maxLength={4000} value={draft.issue} aria-invalid={error && !draft.issue.trim()}
      placeholder={t('For example, I worked 26 days but was only paid for 20…', 'उदाहरण के लिए, मैंने 26 दिन काम किया पर 20 दिन का भुगतान मिला…', 'Jaise, maine 26 din kaam kiya par 20 din ki payment mili…')}
      onChange={e => setDraft(current => ({ ...current, issue: e.target.value }))}/>
    {error && !draft.issue.trim() && <p className="error" role="alert">{t('Describe the issue to continue.', 'आगे बढ़ने के लिए समस्या बताएँ।', 'Aage badhne ke liye dikkat batayein.')}</p>}
    <div className="actions"><button className="primary">{t('Continue to details', 'जानकारी भरें', 'Details bharein')}</button></div>
  </form>
}

export function DetailsPanel({ draft, setDraft, go }: Props) {
  const t = translate(draft.lang)
  const i = draft.question
  const field = fields[i]
  const prompt = questions(t)[i]
  const label = detailLabels(t)[i]
  const [attempted, setAttempted] = useState(false)
  const error = attempted ? fieldError(field, draft.answers, t) : ''
  const hint = questionHint(field, t)
  function update(value: string) {
    setDraft(current => ({ ...current, answers: { ...current.answers, [field]: value.slice(0, 200) } }))
  }
  function advance() {
    setAttempted(true)
    if (fieldError(field, draft.answers, t)) { document.getElementById('answer')?.focus(); return }
    if (i < fields.length - 1) go(1, i + 1)
    else {
      const firstInvalid = fields.findIndex(f => fieldError(f, draft.answers, t))
      go(firstInvalid < 0 ? 2 : 1, Math.max(0, firstInvalid))
    }
  }
  return <form onSubmit={e => { e.preventDefault(); advance() }}>
    <span className="eyebrow">{t('Question', 'सवाल', 'Sawaal')} {i + 1} / {fields.length}</span>
    <div className="panelTitle"><h2>{prompt}</h2><ReadAloud lang={draft.lang} t={t} clip={`question-${field}`}/></div>
    <p className="intro">{hint}</p>
    <VoiceInput lang={draft.lang} t={t} compact onWords={words => update(i < 4 ? spokenNumber(words) : words)}/>
    <label className="fieldLabel" htmlFor="answer">{label}</label>
    <input id="answer" value={draft.answers[field]} onChange={e => update(e.target.value)} maxLength={200}
      inputMode={i < 2 ? 'numeric' : i < 4 ? 'decimal' : 'text'} aria-invalid={Boolean(error)}
      placeholder={['26', '20', '200', '4000', t('e.g. Jaipur', 'जैसे जयपुर', 'Jaise Jaipur'), t('e.g. 1–26 June', 'जैसे 1–26 जून', 'Jaise 1–26 June')][i]}/>
    {error && <p className="error" role="alert">{error}</p>}
    <div className="actions"><button className="primary">{i === fields.length - 1 ? t('Calculate wages', 'मज़दूरी की गणना करें', 'Mazdoori calculate karein') : t('Continue', 'आगे बढ़ें', 'Aage badhein')}</button>
      <button type="button" className="secondary" onClick={() => i === 0 ? go(0) : go(1, i - 1)}>{t('Back', 'पीछे', 'Peechhe')}</button></div>
  </form>
}

