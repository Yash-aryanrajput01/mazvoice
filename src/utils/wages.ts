export type Language = 'English' | 'हिन्दी' | 'Hinglish'
export type Translate = (english: string, hindi: string, hinglish: string) => string
export const fields = ['worked', 'paid', 'rate', 'received', 'place', 'period'] as const
export type Field = typeof fields[number]
export type Answers = Record<Field, string>
export type Draft = {
  lang: Language
  issue: string
  step: number
  question: number
  answers: Answers
  evidence: number[]
  reportDate: string
}

export function translate(lang: Language): Translate {
  return (en, hi, mix) => lang === 'हिन्दी' ? hi : lang === 'Hinglish' ? mix : en
}

export function emptyDraft(lang: Language = 'English'): Draft {
  return {
    lang, issue: '', step: 0, question: 0, evidence: [], reportDate: '',
    answers: { worked: '', paid: '', rate: '', received: '', place: '', period: '' },
  }
}

export function sampleDraft(lang: Language): Draft {
  const t = translate(lang)
  return {
    ...emptyDraft(lang), step: 2,
    issue: t('I worked 26 days, but my employer paid me for only 20 days.',
      'मैंने 26 दिन काम किया, लेकिन मुझे सिर्फ़ 20 दिन की मज़दूरी मिली।',
      'Maine 26 din kaam kiya, par mujhe sirf 20 din ki mazdoori mili.'),
    answers: { worked: '26', paid: '20', rate: '200', received: '', place: '', period: '' },
  }
}

export function digits(value: string) {
  return value.trim().replace(/[०-९]/g, d => String(d.charCodeAt(0) - 2406))
}

export function fieldError(field: Field, answers: Answers, t: Translate): string {
  if (field === 'place' || field === 'period') return ''
  const value = digits(answers[field])
  if (field === 'received' && !value) return ''
  const days = field === 'worked' || field === 'paid'
  const pattern = days ? /^\d{1,6}$/ : /^\d{1,9}(?:\.\d{1,2})?$/
  if (!pattern.test(value)) {
    return days ? t('Enter a whole number of days (up to six digits).', 'दिनों की पूरी संख्या लिखें (छह अंकों तक)।', 'Din poore number mein likhein (6 digits tak).')
      : t('Enter a rupee amount with up to nine digits and two decimal places.', 'नौ अंकों तक की राशि लिखें, दशमलव के बाद अधिकतम दो अंक।', 'Rupee amount likhein, 9 digits aur decimal ke baad 2 digits tak.')
  }
  if ((field === 'worked' || field === 'rate') && Number(value) === 0) {
    return t('Enter a value greater than zero.', 'शून्य से बड़ी संख्या लिखें।', 'Zero se zyada likhein.')
  }
  if (field === 'paid' && Number(value) > Number(digits(answers.worked))) {
    return t('Days paid cannot exceed days worked.', 'भुगतान के दिन काम के दिनों से अधिक नहीं हो सकते।', 'Paid din, kaam ke din se zyada nahi ho sakte.')
  }
  if (field === 'rate' && !Number.isSafeInteger(Math.round(Number(value) * 100) * Number(digits(answers.worked)))) {
    return t('This total is too large to calculate accurately.', 'सही गणना के लिए यह राशि बहुत बड़ी है।', 'Yeh total accurate calculation ke liye bahut bada hai.')
  }
  return ''
}

export function estimate(answers: Answers) {
  const t = translate('English')
  for (const field of fields) {
    const error = fieldError(field, answers, t)
    if (error) throw new Error(error)
  }
  const worked = Number(digits(answers.worked))
  const paid = Number(digits(answers.paid))
  const ratePaise = Math.round(Number(digits(answers.rate)) * 100)
  const expectedPaise = worked * ratePaise
  const supplied = digits(answers.received) !== ''
  const receivedPaise = supplied ? Math.round(Number(digits(answers.received)) * 100) : paid * ratePaise
  return {
    worked, paid, unpaidDays: worked - paid, rate: ratePaise / 100,
    expected: expectedPaise / 100, received: receivedPaise / 100,
    unpaid: Math.max(0, expectedPaise - receivedPaise) / 100, supplied,
  }
}

export const money = (amount: number) => '₹' + amount.toLocaleString('en-IN', { maximumFractionDigits: 2 })

export function questions(t: Translate) {
  return [
    t('How many days did you work?', 'आपने कितने दिन काम किया?', 'Aapne kitne din kaam kiya?'),
    t('How many days were you paid for?', 'आपको कितने दिन का भुगतान मिला?', 'Kitne din ki mazdoori mili?'),
    t('What was your daily wage in rupees?', 'आपकी रोज़ की मज़दूरी कितने रुपये थी?', 'Aapki daily mazdoori kitne rupaye thi?'),
    t('How much money did you actually receive?', 'आपको कुल कितने रुपये मिले?', 'Aapko total kitne rupaye mile?'),
    t('Where did you work?', 'आपने कहाँ काम किया?', 'Aapne kahaan kaam kiya?'),
    t('When did you do this work?', 'आपने यह काम कब किया?', 'Aapne yeh kaam kab kiya?'),
  ]
}

export function detailLabels(t: Translate) {
  return [
    t('Days worked', 'काम के दिन', 'Kaam ke din'),
    t('Days paid', 'भुगतान के दिन', 'Paid din'),
    t('Daily wage', 'रोज़ की मज़दूरी', 'Daily mazdoori'),
    t('Amount received', 'मिली हुई राशि', 'Mili rakam'),
    t('Work location', 'काम का स्थान', 'Kaam ki jagah'),
    t('Work dates', 'काम की तारीखें', 'Kaam ki dates'),
  ]
}

