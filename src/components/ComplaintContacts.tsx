import { Phone } from 'lucide-react'
import { labourOfficeSource, legalAidSource, wageClaimSource } from '../utils/complaint'
import type { Language, Translate } from '../utils/wages'
import { ReadAloud } from './ReadAloud'

export default function ComplaintContacts({ lang, t, inFooter = false }: { lang: Language, t: Translate, inFooter?: boolean }) {
  const Heading = inFooter ? 'h2' : 'h4'
  return (
  <div className="complaintContacts">
    <div className="panelTitle"><Heading><Phone size={17} aria-hidden />{t('Call for help', 'मदद के लिए फ़ोन करें', 'Madad ke liye phone karein')}</Heading><ReadAloud lang={lang} t={t} clip="contacts"/></div>
    <ul>
      <li><a href="tel:15100">15100</a>{' '}{t('National Legal Services Authority toll-free line for legal guidance.', 'कानूनी मार्गदर्शन के लिए राष्ट्रीय विधिक सेवा प्राधिकरण की टोल-फ़्री लाइन।', 'Kanooni guidance ke liye NALSA ki toll-free line.')}{' '}
        <a href={legalAidSource} target="_blank" rel="noreferrer">{t('NALSA information', 'नालसा की जानकारी', 'NALSA ki jaankari')}</a></li>
      <li><a href="tel:+911123710447">011-23710447</a>{' '}{t('Chief Labour Commissioner (Central) office. For a case handled by your state, contact the labour office where you worked.',
        'मुख्य श्रम आयुक्त (केंद्रीय) का कार्यालय। राज्य के मामले के लिए अपने कार्यस्थल के श्रम कार्यालय से संपर्क करें।',
        'Chief Labour Commissioner (Central) ka office. State ke case ke liye jahan kaam kiya wahan ke labour office se contact karein.')}{' '}
        <a href={labourOfficeSource} target="_blank" rel="noreferrer">{t('Ministry contact list', 'मंत्रालय की संपर्क सूची', 'Ministry contact list')}</a></li>
    </ul>
    <p>{t('Confirm the correct office and required filing method before sending. A draft email is a starting point for asking for help.',
      'ईमेल भेजने से पहले सही कार्यालय और दावा दर्ज करने का तरीका पता करें। यह मसौदा मदद माँगने की शुरुआत है।',
      'Email bhejne se pehle sahi office aur claim file karne ka tareeka confirm karein. Yeh draft madad maangne ki shuruaat hai.')}</p>
    <div className="complaintLinks">
      <a href={wageClaimSource} target="_blank" rel="noreferrer">{t('Code on Wages, 2019, Section 45', 'वेतन संहिता, 2019, धारा 45', 'Code on Wages, 2019, Section 45')}</a>
      <a href="#how-to">{t('Complaint routes and documents', 'शिकायत के रास्ते और दस्तावेज़', 'Complaint routes aur documents')}</a>
    </div>
  </div>
  )
}
