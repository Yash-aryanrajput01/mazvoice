import { detailLabels, estimate, money, translate, type Draft, type Translate } from './wages'

export function evidenceList(t: Translate) {
  return [
    t('Attendance records', 'हाज़िरी का रिकॉर्ड', 'Attendance record'),
    t('Payment messages', 'भुगतान के संदेश', 'Payment messages'),
    t('Wage slips or receipts', 'मज़दूरी की पर्चियाँ या रसीदें', 'Wage slips ya receipts'),
    t('Work agreement or messages', 'काम का समझौता या संदेश', 'Kaam ka agreement ya messages'),
  ]
}

export function guidance(t: Translate) {
  return [
    t('Keep copies of your attendance and payment records.', 'हाज़िरी और भुगतान के रिकॉर्ड की प्रतियाँ रखें।', 'Attendance aur payment records ki copies rakhein.'),
    t('If it feels safe, ask your employer for a written explanation of the payment.', 'सुरक्षित लगे तो नियोक्ता से भुगतान का लिखित विवरण माँगें।', 'Safe lage toh employer se payment ki written detail maangein.'),
    t('A local labour office or worker-support organisation can help you check the process for your state and work arrangement.', 'अपने राज्य और काम के अनुसार प्रक्रिया जानने के लिए स्थानीय श्रम कार्यालय या श्रमिक सहायता संगठन से संपर्क करें।', 'Apne state aur kaam ke liye process local labour office ya worker-support organisation se poochhein.'),
  ]
}

export function reportData(draft: Draft) {
  const t = translate(draft.lang)
  const labels = detailLabels(t)
  const value = estimate(draft.answers)
  const rows = [
    [labels[0], String(value.worked)], [labels[1], String(value.paid)], [labels[2], money(value.rate)],
    [t('Unpaid days', 'बिना भुगतान के दिन', 'Unpaid din'), String(value.unpaidDays)],
    [t('Expected wages', 'अपेक्षित मज़दूरी', 'Expected mazdoori'), money(value.expected)],
    [value.supplied ? labels[3] : t('Payment inferred from days paid', 'भुगतान के दिनों से अनुमानित राशि', 'Paid din se nikli rakam'), money(value.received)],
  ]
  if (draft.answers.place.trim()) rows.push([labels[4], draft.answers.place.trim()])
  if (draft.answers.period.trim()) rows.push([labels[5], draft.answers.period.trim()])
  const title = t('Wage dispute report', 'मज़दूरी विवाद रिपोर्ट', 'Mazdoori dispute report')
  const date = new Date(draft.reportDate || Date.now()).toLocaleDateString(draft.lang === 'हिन्दी' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
  const note = t('These figures are based on information supplied by the worker.', 'ये आँकड़े श्रमिक की दी हुई जानकारी पर आधारित हैं।', 'Yeh figures worker ki di hui jaankari par based hain.')
  const disclaimer = t('Estimated amount — not a legal determination.', 'अनुमानित राशि — कानूनी निर्णय नहीं।', 'Estimated amount — kanooni faisla nahi hai.')
  const amountLabel = t('Estimated unpaid wages', 'अनुमानित बकाया मज़दूरी', 'Estimated baaki mazdoori')
  const method = value.supplied
    ? t('The estimate uses the actual amount received. If payment covers expected wages, the balance is zero.', 'अनुमान में वास्तव में मिली राशि ली गई है। पूरा भुगतान मिलने पर बकाया शून्य है।', 'Estimate mein actual mili rakam li gayi hai. Puri payment par balance zero hai.')
    : t('You left the amount received blank, so payment is estimated from days paid × daily wage.', 'मिली हुई राशि खाली है, इसलिए भुगतान का अनुमान भुगतान के दिन × रोज़ की मज़दूरी से है।', 'Mili rakam blank hai, isliye payment ka estimate paid din × daily wage se hai.')
  const evidenceHeading = t('Supporting evidence checklist', 'दस्तावेज़ों की सूची', 'Evidence checklist')
  const nextHeading = t('Next steps', 'अगले कदम', 'Aage ke steps')
  const next = guidance(t)
  const evidence = evidenceList(t)
  const text = [
    'MazVoice', title, date, '', draft.issue, '', ...rows.map(row => row.join(': ')),
    amountLabel + ': ' + money(value.unpaid), method, disclaimer, note, '', evidenceHeading,
    ...evidence.map((item, index) => (draft.evidence.includes(index) ? '[x] ' : '[ ] ') + item),
    '', nextHeading, ...next.map(item => '- ' + item),
  ].join('\n')
  return { title, date, rows, value, method, amountLabel, note, disclaimer, evidenceHeading, evidence, nextHeading, next, text }
}

export function downloadReport(draft: Draft) {
  const url = URL.createObjectURL(new Blob(['\ufeff', reportData(draft).text], { type: 'text/plain;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'MazVoice-wage-report.txt'
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

