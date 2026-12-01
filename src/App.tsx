import { useEffect, useRef, useState } from 'react'
import { AudioLines, Keyboard, MessageSquareText, NotebookPen, ShieldCheck } from 'lucide-react'
import { CalculationPanel, DetailsPanel, DescriptionPanel } from './components/Panels'
import { Hero, Progress, Sidebar, Topbar } from './components/Workspace'
import Report from './components/Report'
import ComplaintContacts from './components/ComplaintContacts'
import { Rights } from './components/Rights'
import { sectionFromHash } from './content/rights'
import { draftKey, loadDraft } from './services/draft'
import { emptyDraft, fields, sampleDraft, translate, type Draft } from './utils/wages'

export default function App() {
  const [draft, setDraft] = useState(loadDraft)
  const [page, setPage] = useState(() => sectionFromHash(window.location.hash))
  const main = useRef<HTMLElement>(null)
  useEffect(() => {
    function navigate() {
      setPage(sectionFromHash(window.location.hash))
      requestAnimationFrame(() => {
        main.current?.focus({ preventScroll: true })
        window.scrollTo(0, 0)
      })
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])
  const [saved, setSaved] = useState(true)
  const [confirm, setConfirm] = useState<'sample' | 'reset' | null>(null)
  const section = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const t = translate(draft.lang)
  const hasDraft = Boolean(draft.issue || fields.some(f => draft.answers[f]))
  const labels = [t('Describe', 'समस्या', 'Batayein'), t('Details', 'जानकारी', 'Details'), t('Calculation', 'गणना', 'Hisaab'), t('Report', 'रिपोर्ट', 'Report')]
  useEffect(() => {
    try {
      if (hasDraft || draft.lang !== 'English') localStorage.setItem(draftKey, JSON.stringify(draft))
      else localStorage.removeItem(draftKey)
      setSaved(true)
    } catch { setSaved(false) }
    document.documentElement.lang = draft.lang === 'English' ? 'en-IN' : draft.lang === 'हिन्दी' ? 'hi-IN' : 'hi-Latn'
  }, [draft, hasDraft])
  useEffect(() => {
    if (confirm) dialog.current?.showModal()
    else dialog.current?.close()
  }, [confirm])
  function focusPanel() {
    requestAnimationFrame(() => {
      section.current?.focus({ preventScroll: true })
      section.current?.scrollIntoView({ behavior: 'instant', block: 'nearest' })
    })
  }
  function go(step: number, question = 0) {
    setDraft(current => ({ ...current, step, question }))
    focusPanel()
  }
  function replace(kind: 'sample' | 'reset') {
    setConfirm(null)
    setDraft(kind === 'sample' ? sampleDraft(draft.lang) : emptyDraft(draft.lang))
    focusPanel()
  }
  const responseTitle = [
    t('Describe your issue', 'अपनी समस्या बताएँ', 'Apni dikkat batayein'),
    t('Work details', 'काम की जानकारी', 'Kaam ki details'),
    t('Wage calculation', 'मज़दूरी की गणना', 'Mazdoori ka hisaab'),
    t('Report preview', 'रिपोर्ट का पूर्वावलोकन', 'Report preview'),
  ][draft.step]
  const Icon = [MessageSquareText, Keyboard, AudioLines, NotebookPen][draft.step]
  return <>
    <Topbar active={page} lang={draft.lang} t={t} setLang={lang => setDraft(current => ({ ...current, lang }))}/>
    <main className="wrap" ref={main} tabIndex={-1}>
      {page === 'home' ? <>
        <Hero t={t} lang={draft.lang}/>
        <Progress labels={labels} step={draft.step} go={go}/>
        <div className="layout">
          <section className="panel card" ref={section} tabIndex={-1} aria-label={responseTitle}>
            <div className="panelTop noPrint"><span><Icon size={17}/>{responseTitle}</span>
              <small>{t('Step', 'चरण', 'Step')} {draft.step + 1} / 4</small></div>
            <div className="panelBody" key={draft.lang + '-' + draft.step}>
              {draft.step === 0 && <DescriptionPanel draft={draft} setDraft={setDraft} go={go}/>}
              {draft.step === 1 && <DetailsPanel key={draft.question} draft={draft} setDraft={setDraft} go={go}/>}
              {draft.step === 2 && <CalculationPanel draft={draft} edit={() => go(1)} generate={() => {
                setDraft(current => ({ ...current, step: 3, reportDate: new Date().toISOString() }))
                focusPanel()
              }}/>}
              {draft.step === 3 && <Report draft={draft} toggle={index => setDraft(current => ({
                ...current, evidence: current.evidence.includes(index) ? current.evidence.filter(i => i !== index) : [...current.evidence, index],
              }))}/>}
            </div>
          </section>
          <Sidebar t={t} saved={saved} hasDraft={hasDraft} reset={() => setConfirm('reset')} sample={() => hasDraft ? setConfirm('sample') : replace('sample')}/>
        </div>
      </> : <Rights key={page + draft.lang} section={page} lang={draft.lang}/>}
    </main>
    <footer className="wrap siteFooter">
      {page === 'home' && <ComplaintContacts lang={draft.lang} t={t} inFooter/>}
      <div className="footerMeta">
        <span><img src="/voice.svg" alt="" width="19" height="19"/>MazVoice</span>
        <span>{t('Every Worker Deserves to Be Heard.', 'हर श्रमिक की आवाज़ सुनी जानी चाहिए।', 'Har worker ki awaaz suni jaani chahiye.')}</span>
      </div>
    </footer>
    <dialog ref={dialog} onCancel={() => setConfirm(null)} aria-labelledby="confirm-title">
      <ShieldCheck/><h2 id="confirm-title">{confirm === 'sample' ? t('Replace your draft with the sample?', 'ड्राफ़्ट को नमूने से बदलें?', 'Draft ko sample se badlein?')
        : t('Clear your draft from this device?', 'इस डिवाइस से ड्राफ़्ट मिटाएँ?', 'Is device se draft mitayein?')}</h2>
      <p>{t('Your current case details will be removed.', 'आपके मौजूदा मामले की जानकारी मिट जाएगी।', 'Aapke current case ki details hat jaayengi.')}</p>
      <div className="actions"><button className="secondary" autoFocus onClick={() => setConfirm(null)}>{t('Keep draft', 'ड्राफ़्ट रखें', 'Draft rakhein')}</button>
        <button className="primary" onClick={() => confirm && replace(confirm)}>{confirm === 'sample' ? t('Load sample', 'नमूना खोलें', 'Sample kholein') : t('Clear draft', 'ड्राफ़्ट मिटाएँ', 'Draft mitayein')}</button></div>
    </dialog>
  </>
}

