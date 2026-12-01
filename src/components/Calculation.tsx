import { FileText, Pencil } from 'lucide-react'
import { reportData } from '../utils/report'
import { money, translate, type Draft } from '../utils/wages'
import { ReadAloud } from './VoiceInput'

export default function Calculation({ draft, edit, generate }: { draft: Draft, edit: () => void, generate: () => void }) {
  const { value, amountLabel, method, disclaimer } = reportData(draft)
  const t = translate(draft.lang)
  const lines = [
    [t('Unpaid days', 'बिना भुगतान के दिन', 'Unpaid din'), value.worked + ' − ' + value.paid, String(value.unpaidDays)],
    [t('Expected wages', 'अपेक्षित मज़दूरी', 'Expected mazdoori'), value.worked + ' × ' + money(value.rate), money(value.expected)],
    [t('Payment received', 'मिली हुई राशि', 'Mili rakam'), value.supplied ? t('Entered by you', 'आपने दर्ज की', 'Aapne enter ki') : value.paid + ' × ' + money(value.rate), money(value.received)],
  ]
  return <>
    <div className="panelTitle"><h2>{t('Your wage estimate', 'आपकी मज़दूरी का अनुमान', 'Aapki mazdoori ka estimate')}</h2>
      <ReadAloud lang={draft.lang} t={t} text={amountLabel + ' ' + money(value.unpaid) + '. ' + method}/></div>
    <div className="amount"><span>{amountLabel}</span><strong>{money(value.unpaid)}</strong>
      <small>{money(value.expected)} − {money(value.received)}{value.received > value.expected ? ' → ₹0' : ''}</small>
    </div>
    <dl className="rows">{lines.map(([label, formula, result]) => <div key={label}><dt>{label}<small>{formula}</small></dt><dd>{result}</dd></div>)}</dl>
    <p>{method}</p><small>{disclaimer}</small>
    <div className="actions"><button className="primary" onClick={generate}><FileText size={17}/>{t('Generate report', 'रिपोर्ट बनाएँ', 'Report banayein')}</button>
      <button className="secondary" onClick={edit}><Pencil size={16}/>{t('Edit details', 'जानकारी बदलें', 'Details badlein')}</button></div>
  </>
}

