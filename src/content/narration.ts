import { guides, localize, sectionIds, type Section } from './rights'
import { fields, questions, translate, type Field, type Language } from '../utils/wages'

export function describeCopy(t: ReturnType<typeof translate>) {
  return {
    title: t('Tell us what happened', 'बताएँ क्या हुआ', 'Batayein kya hua'),
    intro: t('Speak in your own words, or type your wage issue below.', 'अपनी बात बोलें या नीचे अपनी मज़दूरी की समस्या लिखें।', 'Apne shabdon mein bolein, ya neeche mazdoori ki dikkat likhein.'),
  }
}

export function questionHint(field: Field, t: ReturnType<typeof translate>) {
  if (field === 'received') {
    return t('Optional. Leave blank to use days paid × daily wage. Enter 0 if you received nothing.', 'वैकल्पिक। खाली छोड़ने पर भुगतान के दिन × मज़दूरी ली जाएगी। कुछ न मिला हो तो 0 लिखें।', 'Optional. Blank par paid din × daily wage use hoga. Kuch nahi mila toh 0 likhein.')
  }
  if (field === 'period' || field === 'place') {
    return t('Optional. You can leave this blank.', 'वैकल्पिक। इसे खाली छोड़ सकते हैं।', 'Optional. Ise blank chhod sakte hain.')
  }
  return t('Confirm this answer before continuing.', 'आगे बढ़ने से पहले उत्तर जाँच लें।', 'Aage badhne se pehle answer check karein.')
}

const publicCopy = {
  welcome: [
    'Welcome to MazVoice. You can describe a wage problem by speaking or typing. We will ask for the work and pay details, explain the estimate, and help you make a report. Open Help Desk for job rights, or How to for complaint guidance.',
    'मज़वॉइस में आपका स्वागत है। मज़दूरी की समस्या बोलकर या लिखकर बताएँ। हम काम और भुगतान की जानकारी पूछेंगे, अनुमान समझाएँगे और रिपोर्ट बनाने में मदद करेंगे। नौकरी के अधिकारों के लिए सहायता केंद्र खोलें। शिकायत का तरीका जानने के लिए शिकायत कैसे करें चुनें।',
    'MazVoice mein aapka swagat hai. Mazdoori ki dikkat bolkar ya likhkar batayein. Hum kaam aur payment ki details poochhenge, estimate samjhayenge aur report banane mein madad karenge. Job rights ke liye Help Desk aur complaint ke liye How to kholein.',
  ],
  calculation: [
    'This step shows the wages you expected, the payment received, and the estimated unpaid balance. If you left the payment blank, we estimate it from the days paid and your daily rate. Review your numbers, then choose Generate Report. This is an estimate.',
    'यहाँ अपेक्षित मज़दूरी, मिला भुगतान और अनुमानित बकाया दिखता है। मिली रकम खाली छोड़ी है तो भुगतान के दिन और रोज़ की मज़दूरी से उसका अनुमान लगता है। अपना हिसाब जाँचकर रिपोर्ट बनाएँ। यह एक अनुमान है।',
    'Yahaan expected mazdoori, mili payment aur estimated baaki rakam dikhti hai. Rakam blank chhodi toh paid din aur daily rate se payment estimate hoti hai. Hisaab check karke report banayein. Yeh ek estimate hai.',
  ],
  report: [
    'Review the figures in your wage report and mark any supporting records you have. You can download the report or print it. Use Prepare a complaint email to write to the office that handles your case.',
    'रिपोर्ट का हिसाब जाँचें और जो सबूत आपके पास हैं, उन्हें चुनें। रिपोर्ट डाउनलोड या प्रिंट कर सकते हैं। अपने मामले के सही कार्यालय से संपर्क करने के लिए शिकायत का ईमेल तैयार करें।',
    'Wage report ka hisaab check karein aur jo evidence aapke paas hai use mark karein. Report download ya print karein. Sahi office se contact karne ke liye complaint email banayein.',
  ],
  complaint: [
    'Enter your name. Add the employer or contractor if you wish. Review the subject, then choose Generate email draft. Copy the subject and message into your email app. Ask the labour office which form and documents your case requires.',
    'अपना नाम लिखें। चाहें तो नियोक्ता या ठेकेदार का नाम जोड़ें। ईमेल का विषय जाँचें और मसौदा बनाएँ। विषय और संदेश अपने ईमेल ऐप में कॉपी करें। मामले के लिए सही फ़ॉर्म और दस्तावेज़ श्रम कार्यालय से पूछें।',
    'Apna naam likhein. Chahein toh employer ya contractor ka naam jodein. Subject check karke email draft banayein. Subject aur message email app mein copy karein. Sahi form aur documents labour office se poochhein.',
  ],
  contacts: [
    'For free legal guidance, call the National Legal Services Authority at one five one zero zero. For the central labour office, call zero one one, two three seven one zero four four seven. If your state handles the case, contact the labour office where you worked. The complaint guide explains what to prepare and where to file.',
    'मुफ़्त कानूनी मार्गदर्शन के लिए राष्ट्रीय विधिक सेवा प्राधिकरण का नंबर है, एक पाँच एक शून्य शून्य। केंद्रीय श्रम कार्यालय का नंबर है, शून्य एक एक, दो तीन सात एक शून्य चार चार सात। राज्य का मामला हो तो अपने कार्यस्थल के श्रम कार्यालय से संपर्क करें। शिकायत की गाइड में तैयारी और शिकायत दर्ज करने का तरीका है।',
    'Free kanooni guidance ke liye NALSA ka number hai, ek paanch ek zero zero. Central labour office ka number hai, zero ek ek, do teen saat ek zero chaar chaar saat. State ka case ho toh jahan kaam kiya wahan ke labour office se contact karein. Complaint guide mein taiyari aur file karne ka tareeka milega.',
  ],
} as const

type GuideSection = Exclude<Section, 'home'>
export type NarrationId = keyof typeof publicCopy | 'describe' | `question-${Field}` | `guide-${GuideSection}`
export const narrationIds: NarrationId[] = [
  'welcome', 'describe', ...fields.map(field => `question-${field}` as const),
  'calculation', 'report', 'complaint', 'contacts',
  ...sectionIds.filter(section => section !== 'home').map(section => `guide-${section}` as const),
]

export function narrationParts(id: NarrationId, lang: Language): string[] {
  const t = translate(lang)
  if (id === 'describe') {
    const { title, intro } = describeCopy(t)
    return [title, intro]
  }
  if (id.startsWith('question-')) {
    const field = id.slice(9) as Field
    return [questions(t)[fields.indexOf(field)], questionHint(field, t)]
  }
  if (id.startsWith('guide-')) {
    const guide = guides[id.slice(6) as GuideSection]
    const lines = [guide.title, guide.intro, ...guide.topics.flatMap(topic => [topic.title, topic.body])]
    if (guide.note) lines.push(guide.note)
    return lines.map(line => localize(line, lang))
  }
  return [localize(publicCopy[id as keyof typeof publicCopy], lang)]
}

export function clipText(id: NarrationId, lang: Language) {
  return narrationParts(id, lang).map(part => /[.?!।]$/.test(part) ? part : part + '.').join('\n\n')
}

// A clip recorded before a wording change must not play against newer guidance.
export function clipFile(id: NarrationId, lang: 'English' | 'हिन्दी') {
  let version = 2166136261
  for (const char of clipText(id, lang)) {
    version = Math.imul(version ^ char.codePointAt(0)!, 16777619)
  }
  return `${lang === 'हिन्दी' ? 'hi' : 'en'}/${id}-${(version >>> 0).toString(16)}.mp3`
}

