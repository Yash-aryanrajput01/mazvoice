import type { Language } from '../utils/wages'

type Copy = readonly [english: string, hindi: string, hinglish: string]
type Link = { label: Copy, href: string }
type Topic = { title: Copy, body: Copy, link?: Link, date?: string }
type Guide = { title: Copy, intro: Copy, topics: Topic[], note?: Copy }

export function localize(copy: Copy, language: Language) {
  return copy[language === 'हिन्दी' ? 1 : language === 'Hinglish' ? 2 : 0]
}

export const sections = {
  home: ['Home', 'होम', 'Home'],
  'help-desk': ['Help Desk', 'सहायता केंद्र', 'Help Desk'],
  'labour-law': ['Labour Law', 'श्रम कानून', 'Labour Kanoon'],
  'how-to': ['How to', 'शिकायत कैसे करें', 'Shikayat kaise karein'],
  'employees-news': ['Employees News', 'कर्मचारी समाचार', 'Karmchari News'],
  'rti-act': ['RTI Act', 'सूचना का अधिकार', 'RTI Act'],
  about: ['About', 'परिचय', 'About'],
} satisfies Record<string, Copy>

export type Section = keyof typeof sections
export const sectionIds = Object.keys(sections) as Section[]

export function sectionFromHash(hash: string): Section {
  const candidate = hash.slice(1)
  return sectionIds.find(section => section === candidate) ?? 'home'
}

const codes = {
  label: ['Ministry of Labour and Employment', 'श्रम एवं रोजगार मंत्रालय', 'Labour Ministry'],
  href: 'https://www.labour.gov.in/offerings/schemes-and-services/details/labour-codes-gzNzQzMtQWa',
} satisfies Link
const epfo = {
  label: ['EPFO member passbook', 'ईपीएफओ सदस्य पासबुक', 'EPFO member passbook'],
  href: 'https://passbook.epfindia.gov.in/MemberPassBook/login',
} satisfies Link
const esic = {
  label: ['ESIC guide to benefits', 'ईएसआईसी लाभों की जानकारी', 'ESIC benefits guide'],
  href: 'https://nta.esic.gov.in/attachments/publicationfile/Standard_Note_on_Employees_State_Insurance_Scheme_as_on_01_01_2025_English_1757940841.pdf#page=9',
} satisfies Link
const rti = {
  label: ['RTI Online guide', 'ऑनलाइन आरटीआई की जानकारी', 'RTI Online guide'],
  href: 'https://rtionline.gov.in/faq.php',
} satisfies Link
const rulesNote: Copy = [
  'Use this as general information. The rules and complaint route can depend on your job, employer, state and the date of the issue.',
  'यह सामान्य जानकारी है। लागू नियम और शिकायत का रास्ता आपकी नौकरी, नियोक्ता, राज्य और मामले की तारीख पर निर्भर हो सकते हैं।',
  'Yeh general jaankari hai. Lagu rules aur complaint ka rasta aapki job, employer, state aur issue ki date par depend kar sakta hai.',
]

export const guides: Record<Exclude<Section, 'home'>, Guide> = {
  'help-desk': {
    title: ['Employee help desk', 'कर्मचारी सहायता केंद्र', 'Karmchari help desk'],
    intro: [
      'Find a first step for pay, benefits or a problem at work. This guide is for salaried private employees, contract staff, daily-wage workers and other employees.',
      'वेतन, लाभ या काम की समस्या पर पहला कदम जानें। यह जानकारी निजी क्षेत्र के वेतनभोगी कर्मचारियों, ठेका कर्मियों, दिहाड़ी कामगारों और अन्य कर्मचारियों के लिए है।',
      'Salary, benefits ya kaam ki dikkat par pehla step jaanein. Yeh private salaried staff, contract staff, daily-wage workers aur doosre employees ke liye hai.',
    ],
    topics: [
      { title: ['Salary and minimum wages', 'वेतन और न्यूनतम मज़दूरी', 'Salary aur minimum wage'],
        body: ['Compare your offer letter, payslip and bank credit. If pay is short, note the dates and amounts. Check the minimum wage notification for your work location and category.',
          'नियुक्ति पत्र, वेतन पर्ची और बैंक में आई रकम की तुलना करें। कम भुगतान हुआ है तो तारीख और रकम लिखें। अपने कार्यस्थल और श्रेणी की न्यूनतम मज़दूरी की अधिसूचना देखें।',
          'Offer letter, payslip aur bank mein aayi rakam compare karein. Kam payment hui hai toh dates aur rakam likhein. Apni location aur category ka minimum wage notice dekhein.'], link: codes },
      { title: ['Provident fund and pension', 'भविष्य निधि और पेंशन', 'PF aur pension'],
        body: ['Check your EPF passbook against the deductions on your payslip. Keep the relevant months handy if you need to report missing contributions.',
          'ईपीएफ पासबुक में जमा राशि को वेतन पर्ची की कटौती से मिलाएँ। अंशदान जमा न हुआ हो तो संबंधित महीने लिख लें।',
          'EPF passbook mein deposit ko payslip ki deduction se milayein. Contribution missing ho toh sambandhit mahine likh lein.'], link: epfo },
      { title: ['ESI benefits', 'ईएसआई लाभ', 'ESI benefits'],
        body: ['If your job is covered by ESI, check your registration and ask ESIC which medical or cash benefits may apply to you.',
          'अगर आपकी नौकरी ईएसआई के दायरे में है, तो अपना पंजीकरण जाँचें और ईएसआईसी से पूछें कि कौन से चिकित्सा या नकद लाभ मिल सकते हैं।',
          'Job ESI ke under hai toh registration check karein aur ESIC se medical ya cash benefits ki jaankari lein.'], link: esic },
      { title: ['Gratuity and final settlement', 'ग्रेच्युटी और अंतिम भुगतान', 'Gratuity aur final settlement'],
        body: ['Ask for a written breakdown of your final dues. Check gratuity eligibility against your employment type and length of service.',
          'अंतिम भुगतान का लिखित हिसाब माँगें। नौकरी के प्रकार और सेवा अवधि के आधार पर ग्रेच्युटी की पात्रता जाँचें।',
          'Final dues ka written breakup maangein. Job type aur service period ke hisaab se gratuity eligibility check karein.'], link: codes },
    ],
    note: rulesNote,
  },
  'labour-law': {
    title: ['Job rights and labour law', 'नौकरी के अधिकार और श्रम कानून', 'Job rights aur labour kanoon'],
    intro: ['Start with the topic that matches your situation. The Ministry publishes the four Labour Codes, implementation notices and current Central Rules.',
      'अपनी स्थिति से जुड़ा विषय चुनें। मंत्रालय चार श्रम संहिताएँ, लागू होने की अधिसूचनाएँ और मौजूदा केंद्रीय नियम प्रकाशित करता है।',
      'Apni situation ka topic chunein. Ministry chaar Labour Codes, unke implementation notices aur current Central Rules publish karti hai.'],
    topics: [
      { title: ['Pay, overtime and bonus', 'वेतन, ओवरटाइम और बोनस', 'Pay, overtime aur bonus'],
        body: ['The Code on Wages is the starting point for wage payments, applicable minimum rates and bonus eligibility. Keep a record of shifts, hours and payments.',
          'वेतन भुगतान, लागू न्यूनतम दर और बोनस की पात्रता के लिए वेतन संहिता देखें। अपनी शिफ़्ट, काम के घंटे और भुगतान का रिकॉर्ड रखें।',
          'Wage payment, applicable minimum rate aur bonus eligibility ke liye Code on Wages dekhein. Shifts, hours aur payments ka record rakhein.'], link: codes },
      { title: ['Termination and disputes', 'नौकरी से हटाना और विवाद', 'Termination aur disputes'],
        body: ['Keep your appointment letter, any notice and the dates of events. The Industrial Relations Code is one starting point. Your role and employer determine which route applies.',
          'नियुक्ति पत्र, मिला नोटिस और घटनाओं की तारीखें सँभालें। औद्योगिक संबंध संहिता से शुरुआत कर सकते हैं। शिकायत का रास्ता आपकी भूमिका और नियोक्ता पर निर्भर करता है।',
          'Appointment letter, notice aur ghatnaon ki dates rakhein. Industrial Relations Code se shuru karein. Aapki role aur employer ke hisaab se route badal sakta hai.'], link: codes },
      { title: ['Hours, safety and contract work', 'काम के घंटे, सुरक्षा और ठेका काम', 'Work hours, safety aur contract work'],
        body: ['For workplace safety, working conditions or contract labour, check the Occupational Safety, Health and Working Conditions Code and the rules that apply at your worksite.',
          'कार्यस्थल की सुरक्षा, काम की स्थितियों या ठेका श्रम के लिए व्यावसायिक सुरक्षा, स्वास्थ्य और कार्यदशा संहिता तथा अपने कार्यस्थल के नियम देखें।',
          'Workplace safety, work conditions ya contract labour ke liye Occupational Safety Code aur worksite par lagu rules dekhein.'], link: codes },
      { title: ['Social security', 'सामाजिक सुरक्षा', 'Social security'],
        body: ['The Code on Social Security covers topics including provident fund, ESI and gratuity. Check coverage and eligibility for your job before filing a claim.',
          'सामाजिक सुरक्षा संहिता में भविष्य निधि, ईएसआई और ग्रेच्युटी जैसे विषय हैं। दावा करने से पहले अपनी नौकरी की कवरेज और पात्रता जाँचें।',
          'Social Security Code mein PF, ESI aur gratuity jaise topics hain. Claim karne se pehle apni job ki coverage aur eligibility check karein.'], link: codes },
    ],
    note: rulesNote,
  },
  'how-to': {
    title: ['How to make a complaint', 'शिकायत कैसे दर्ज करें', 'Shikayat kaise darj karein'],
    intro: ['Write down what happened, gather copies of the relevant records and choose the route for your issue.',
      'जो हुआ उसे लिखें, संबंधित रिकॉर्ड की प्रतियाँ रखें और अपनी समस्या के लिए सही रास्ता चुनें।',
      'Jo hua woh likhein, relevant records ki copies rakhein aur apne issue ka route chunein.'],
    topics: [
      { title: ['Unpaid wages or job termination', 'बकाया वेतन या नौकरी से हटाना', 'Baaki salary ya termination'],
        body: ['Keep your payslips, attendance, messages and any notice. Ask your state labour office which authority handles your case, or check whether your issue can be filed through SAMADHAN.',
          'वेतन पर्चियाँ, हाज़िरी, संदेश और मिला नोटिस रखें। राज्य श्रम कार्यालय से पूछें कि आपका मामला किस प्राधिकरण के पास जाएगा, या समाधान पोर्टल पर अपनी समस्या की श्रेणी देखें।',
          'Payslips, attendance, messages aur notice rakhein. State labour office se sahi authority poochhein, ya SAMADHAN par dekhein ki aapka issue file ho sakta hai.'],
        link: { label: ['SAMADHAN portal', 'समाधान पोर्टल', 'SAMADHAN portal'], href: 'https://apps.labour.gov.in/state-samadhan/' } },
      { title: ['PF deposit, account or claim', 'पीएफ जमा, खाता या दावा', 'PF deposit, account ya claim'],
        body: ['Gather your UAN or claim reference and the months or payments you are disputing. Use EPFiGMS to file and track the grievance.',
          'अपना यूएएन या दावा नंबर और विवाद वाले महीने या भुगतान लिख लें। ईपीएफआईजीएमएस पर शिकायत दर्ज करें और उसकी स्थिति देखें।',
          'Apna UAN ya claim number aur dispute wale mahine ya payments likhein. EPFiGMS par complaint file aur track karein.'],
        link: { label: ['EPFiGMS grievance portal', 'ईपीएफआईजीएमएस शिकायत पोर्टल', 'EPFiGMS complaint portal'], href: 'https://epfigms.gov.in/' } },
      { title: ['ESI registration or benefits', 'ईएसआई पंजीकरण या लाभ', 'ESI registration ya benefits'],
        body: ['Keep your insurance number and claim details. Contact your ESIC branch or use the public grievance portal and select ESIC when available.',
          'अपना बीमा नंबर और दावे की जानकारी रखें। ईएसआईसी शाखा से संपर्क करें या जन शिकायत पोर्टल पर उपलब्ध हो तो ईएसआईसी चुनें।',
          'Insurance number aur claim details rakhein. ESIC branch se contact karein ya public grievance portal par ESIC select karein, agar option mile.'],
        link: { label: ['Public grievance portal', 'जन शिकायत पोर्टल', 'Public grievance portal'], href: 'https://pgportal.gov.in/' } },
      { title: ['After filing', 'दर्ज करने के बाद', 'File karne ke baad'],
        body: ['Save the acknowledgement number and use the official channel to check progress. Submit sensitive documents only through the relevant official channel.',
          'पावती नंबर सहेजें और आधिकारिक माध्यम से स्थिति देखें। संवेदनशील दस्तावेज़ सिर्फ़ संबंधित आधिकारिक माध्यम पर दें।',
          'Acknowledgement number save karein aur official channel par status check karein. Sensitive documents sirf sambandhit official channel par dein.'] },
    ],
    note: rulesNote,
  },
  'employees-news': {
    title: ['Employee news and notices', 'कर्मचारी समाचार और सूचनाएँ', 'Karmchari news aur notices'],
    intro: ['Read selected government updates on rules, pay and benefits. Use the source links to check notices issued after these entries.',
      'नियमों, वेतन और लाभों पर चुनी हुई सरकारी खबरें पढ़ें। इसके बाद जारी सूचनाएँ देखने के लिए आधिकारिक लिंक खोलें।',
      'Rules, pay aur benefits par chuni hui government updates padhein. Inke baad ke notices ke liye source links kholein.'],
    topics: [
      { date: '2026-11-19', title: ['EPF board approves a periodic withdrawal proposal', 'ईपीएफ बोर्ड ने किस्तों में निकासी का प्रस्ताव मंज़ूर किया', 'EPF board ne instalment withdrawal ka proposal approve kiya'],
        body: ['The board approved a proposal for retiring members to draw their PF savings in instalments. Check EPFO for the launch date and eligibility before planning a withdrawal.',
          'बोर्ड ने सेवानिवृत्त होने वाले सदस्यों को पीएफ बचत किस्तों में निकालने का प्रस्ताव मंज़ूर किया। निकासी की योजना से पहले ईपीएफओ से शुरुआत की तारीख और पात्रता जाँचें।',
          'Board ne retire hone wale members ke liye PF savings instalments mein nikalne ka proposal approve kiya. Withdrawal plan karne se pehle EPFO se launch date aur eligibility check karein.'],
        link: { label: ['Press Information Bureau release', 'पत्र सूचना कार्यालय की विज्ञप्ति', 'PIB press release'], href: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2338667&lang=1&reg=1' } },
      { date: '2026-10-25', title: ['Ministry compiles Labour Code FAQs', 'श्रम संहिताओं पर मंत्रालय के सवाल-जवाब', 'Labour Codes par Ministry ke FAQs'],
        body: ['The Ministry lists a consolidated FAQ on the four Labour Codes and Central Rules. Use it to locate guidance on wages, industrial relations, social security or safety.',
          'मंत्रालय ने चार श्रम संहिताओं और केंद्रीय नियमों के सवाल-जवाब एक जगह दिए हैं। उसमें वेतन, औद्योगिक संबंध, सामाजिक सुरक्षा और सुरक्षा नियम देखें।',
          'Ministry ne chaar Labour Codes aur Central Rules ke FAQs ek jagah diye hain. Wahan wages, industrial relations, social security aur safety ki jaankari dekhein.'], link: codes },
      { title: ['Browse official labour updates', 'आधिकारिक श्रम समाचार देखें', 'Official labour updates dekhein'],
        body: ['The Ministry’s press release list is a starting point for newer notices. For a particular wage rate or benefit, check the notification that covers your location and job.',
          'नई सूचनाओं के लिए मंत्रालय की विज्ञप्तियों की सूची देखें। किसी वेतन दर या लाभ के लिए अपने कार्यस्थल और नौकरी पर लागू अधिसूचना जाँचें।',
          'Naye notices ke liye Ministry ki press releases dekhein. Kisi wage rate ya benefit ke liye apni location aur job par lagu notice check karein.'],
        link: { label: ['Labour Ministry press releases', 'श्रम मंत्रालय की विज्ञप्तियाँ', 'Labour Ministry press releases'], href: 'https://www.labour.gov.in/documents/press-release' } },
    ],
  },
  'rti-act': {
    title: ['Right to Information', 'सूचना का अधिकार', 'Soochna ka adhikar'],
    intro: ['Under the Right to Information Act, 2005, Indian citizens can request existing records from a public authority. For example, you can ask a labour department for a copy of a specific wage notification.',
      'सूचना का अधिकार अधिनियम, 2005 के तहत भारतीय नागरिक किसी लोक प्राधिकरण से उपलब्ध रिकॉर्ड माँग सकते हैं। जैसे, आप श्रम विभाग से किसी खास वेतन अधिसूचना की प्रति माँग सकते हैं।',
      'RTI Act, 2005 ke tahat Indian citizens public authority se maujood records maang sakte hain. Jaise, labour department se kisi wage notification ki copy maang sakte hain.'],
    topics: [
      { title: ['Write a specific request', 'स्पष्ट आवेदन लिखें', 'Saaf request likhein'],
        body: ['Name the record and the period it should cover. For example, “Please provide the minimum-wage notification for this district and job category in effect on 1 October 2026.”',
          'रिकॉर्ड का नाम और उसकी अवधि लिखें। जैसे, “इस ज़िले और कार्य श्रेणी के लिए 1 अक्टूबर 2026 को लागू न्यूनतम मज़दूरी की अधिसूचना की प्रति दें।”',
          'Record aur period likhein. Jaise, “Is district aur job category ke liye 1 October 2026 ko lagu minimum wage notice ki copy dein.”'] },
      { title: ['File with the right authority', 'सही प्राधिकरण को आवेदन दें', 'Sahi authority ko file karein'],
        body: ['Use RTI Online for central authorities listed there. For a state department, follow that state’s portal or contact its Public Information Officer. Save your receipt.',
          'सूचीबद्ध केंद्रीय प्राधिकरण के लिए आरटीआई ऑनलाइन खोलें। राज्य विभाग के लिए राज्य की व्यवस्था अपनाएँ या उसके लोक सूचना अधिकारी से संपर्क करें। रसीद रखें।',
          'Listed central authority ke liye RTI Online use karein. State department ke liye state portal ya uske Public Information Officer se contact karein. Receipt save karein.'], link: rti },
      { title: ['Ask for a first appeal', 'पहली अपील करें', 'Pehli appeal karein'],
        body: ['If the reply is incomplete or the response period expires, check the first appeal process with the same authority. Keep the original application number and any reply.',
          'जवाब अधूरा है या जवाब देने की अवधि बीत गई है, तो उसी प्राधिकरण की पहली अपील प्रक्रिया देखें। मूल आवेदन नंबर और मिला जवाब रखें।',
          'Reply adhura ho ya response ka samay khatam ho jaye, toh usi authority ki first appeal process dekhein. Original application number aur reply rakhein.'], link: rti },
    ],
    note: ['To seek payment or another remedy, use the complaint routes in How to. Use RTI to request records held by a public authority.',
      'भुगतान या अन्य समाधान के लिए शिकायत वाला अनुभाग देखें। लोक प्राधिकरण के रिकॉर्ड के लिए आरटीआई का उपयोग करें।',
      'Payment ya kisi remedy ke liye How to section dekhein. Public authority ke records ke liye RTI use karein.'],
  },
  about: {
    title: ['About MazVoice', 'MazVoice के बारे में', 'MazVoice ke baare mein'],
    intro: ['MazVoice helps daily-wage workers, contract workers and salaried employees in India understand job rights and find the next step in plain language.',
      'MazVoice भारत में दिहाड़ी कामगारों, ठेका कर्मियों और वेतनभोगी कर्मचारियों को नौकरी के अधिकार और आगे का कदम सरल भाषा में समझाता है।',
      'MazVoice India mein daily-wage, contract aur salaried workers ko job rights aur agla step seedhi bhasha mein samjhata hai.'],
    topics: [
      { title: ['Understand your options', 'अपने विकल्प समझें', 'Apne options samjhein'],
        body: ['Browse pay, PF, pension and ESIC topics, find a complaint route, or learn how to request public records.',
          'वेतन, पीएफ, पेंशन और ईएसआईसी की जानकारी पढ़ें, शिकायत का रास्ता खोजें या सरकारी रिकॉर्ड माँगने का तरीका जानें।',
          'Pay, PF, pension aur ESIC ki jaankari padhein, complaint ka route dhoondhein ya public record maangna seekhein.'] },
      { title: ['Prepare a wage report', 'मज़दूरी की रिपोर्ट तैयार करें', 'Wage report banayein'],
        body: ['On Home, speak or type what happened, confirm the amounts and save a report. Your browser keeps the draft on this device.',
          'होम पर अपनी बात बोलें या लिखें, रकम जाँचें और रिपोर्ट सहेजें। ब्राउज़र ड्राफ़्ट इसी डिवाइस पर रखता है।',
          'Home par bolkar ya type karke apni baat batayein, rakam check karein aur report save karein. Browser draft isi device par rakhta hai.'] },
    ],
    note: rulesNote,
  },
}

