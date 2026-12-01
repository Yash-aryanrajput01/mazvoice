import { digits } from './wages'

// Use a numeric answer only when the whole utterance is unambiguous.
// A worker can always review or correct the original transcript.
const smallNumbers: Record<string, number> = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7,
  eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13,
  fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18,
  nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50,
  sixty: 60, seventy: 70, eighty: 80, ninety: 90,
  शून्य: 0, एक: 1, दो: 2, तीन: 3, चार: 4, पाँच: 5, छह: 6, सात: 7,
  आठ: 8, नौ: 9, दस: 10, बीस: 20, छब्बीस: 26, पचास: 50,
}

export function spokenNumber(transcript: string): string {
  const plain = digits(transcript).toLowerCase().replace(/[.,।]$/, '').replace(/^₹\s*/, '')
    .replace(/\s*(?:days?|rupees?|दिन|रुपये|रुपए|रुपया)$/, '').trim()
  if (/^(?:\d+|\d{1,3}(?:,\d{2})*,\d{3}|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(plain)) return plain.replaceAll(',', '')
  if (plain in smallNumbers && Object.hasOwn(smallNumbers, plain)) return String(smallNumbers[plain])
  const words = plain.split(/[-\s]+/)
  if (words.length === 2) {
    const [a,b] = words.map(word => smallNumbers[word])
    if (a >= 20 && a % 10 === 0 && b > 0 && b < 10) return String(a + b)
    const scale = ['hundred','सौ'].includes(words[1]) ? 100 : ['thousand','हज़ार','हजार'].includes(words[1]) ? 1000 : 0
    if (a > 0 && scale) return String(a * scale)
  }
  return transcript.trim()
}

