import type { reportData } from './report'
import { money, translate, type Draft } from './wages'

export const wageClaimSource = 'https://www.labour.gov.in/static/uploads/2025/06/c328da14bbb15fc4ad571dc33e7a4ab3.pdf#page=20'
export const labourOfficeSource = 'https://labour.gov.in/sites/default/files/CCCEnglish1.pdf#page=14'
export const legalAidSource = 'https://nalsa.gov.in/faqs/'

type ReportData = ReturnType<typeof reportData>

export function complaintSubject(draft: Draft, data: ReportData) {
  const t = translate(draft.lang)
  return data.value.unpaid > 0
    ? t('Request for help with unpaid wages', 'बकाया वेतन के लिए सहायता का अनुरोध', 'Baaki salary ke liye madad ki request')
    : t('Request to review a wage payment', 'वेतन भुगतान की जाँच का अनुरोध', 'Salary payment review ki request')
}

export function complaintBody(draft: Draft, data: ReportData, name: string, employer: string) {
  const t = translate(draft.lang)
  const evidence = data.evidence.filter((_, index) => draft.evidence.includes(index))
  const employerDetails = employer.trim()
    ? [t('Employer or contractor', 'नियोक्ता या ठेकेदार', 'Employer ya contractor') + ': ' + employer.trim()]
    : []
  const paymentBasis = data.value.supplied
    ? t('I have used the amount I received.', 'मैंने वास्तव में मिली राशि का उपयोग किया है।', 'Maine actual mili rakam use ki hai.')
    : t('I estimated the payment using days paid multiplied by my daily wage.', 'मैंने भुगतान के दिन और रोज़ की मज़दूरी से मिली राशि का अनुमान लगाया है।', 'Maine paid din × daily wage se payment estimate ki hai.')
  return [
    t('Dear Labour Officer,', 'माननीय श्रम अधिकारी,', 'Namaste Labour Officer,'),
    '',
    t('I am writing to ask for help reviewing a wage payment.', 'मैं अपने वेतन भुगतान की जाँच में सहायता चाहता/चाहती हूँ।', 'Main apni salary payment ki jaanch ke liye madad chahta/chahti hoon.'),
    draft.issue.trim(),
    '',
    ...employerDetails,
    ...data.rows.map(([label, value]) => label + ': ' + value),
    data.amountLabel + ': ' + money(data.value.unpaid),
    paymentBasis,
    ...(evidence.length ? ['', t('I can provide these records', 'मैं ये रिकॉर्ड दे सकता/सकती हूँ', 'Main yeh records de sakta/sakti hoon') + ': ' + evidence.join(', ') + '.'] : []),
    '',
    t('Please let me know which office handles this matter, which documents are needed, and how to submit a wage claim under Section 45 of the Code on Wages, 2019, if it applies to my case.',
      'कृपया बताएँ कि मेरा मामला किस कार्यालय के पास जाएगा, कौन से दस्तावेज़ चाहिए और अगर मेरे मामले पर वेतन संहिता, 2019 की धारा 45 लागू होती है तो दावा कैसे दाखिल करूँ।',
      'Please batayein ki kaunsa office yeh matter handle karega, kaun se documents chahiye aur agar Code on Wages, 2019 ki Section 45 lagu hai toh wage claim kaise file karoon.'),
    '',
    t('Thank you,', 'धन्यवाद,', 'Dhanyavaad,'),
    name.trim(),
  ].join('\n')
}

