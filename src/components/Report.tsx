import { Download, Printer } from 'lucide-react'
import { downloadReport, reportData } from '../utils/report'
import { money, translate, type Draft } from '../utils/wages'
import ComplaintEmail from './ComplaintEmail'
import { ReadAloud } from './ReadAloud'

export default function Report({ draft, toggle }: { draft: Draft, toggle: (index: number) => void }) {
  const data = reportData(draft)
  const t = translate(draft.lang)
  return <>
    <article className="report" id="report">
      <header><span className="eyebrow">MazVoice</span><div className="panelTitle"><h2>{data.title}</h2><div className="noPrint"><ReadAloud lang={draft.lang} t={t} clip="report"/></div></div><time>{data.date}</time></header>
      <blockquote>{draft.issue}</blockquote>
      <dl className="rows">{data.rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <div className="resultline"><b>{data.amountLabel}</b><strong>{money(data.value.unpaid)}</strong></div>
      <p>{data.method}</p><p>{data.disclaimer} {data.note}</p>
      <h3>{data.evidenceHeading}</h3>
      {data.evidence.map((item, index) => <label className="checkrow" key={item}>
        <input type="checkbox" checked={draft.evidence.includes(index)} onChange={() => toggle(index)}/>{item}
      </label>)}
      <h3>{data.nextHeading}</h3><ul>{data.next.map(item => <li key={item}>{item}</li>)}</ul>
    </article>
    <div className="actions noPrint"><button className="primary" onClick={() => downloadReport(draft)}><Download size={17}/>{t('Download report', 'रिपोर्ट डाउनलोड करें', 'Report download karein')}</button>
      <button className="secondary" onClick={() => window.print()}><Printer size={17}/>{t('Print / Save PDF', 'प्रिंट / PDF सहेजें', 'Print / PDF save karein')}</button></div>
    <ComplaintEmail draft={draft} data={data}/>
  </>
}

