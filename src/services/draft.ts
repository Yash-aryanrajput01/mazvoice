import { emptyDraft, fieldError, fields, translate, type Draft } from '../utils/wages'

export const draftKey = 'mazvoice.draft.v1'

export function loadDraft(): Draft {
  try {
    const raw = localStorage.getItem(draftKey)
    if (!raw) return emptyDraft()
    const data = JSON.parse(raw)
    const draft = emptyDraft(['English', 'हिन्दी', 'Hinglish'].includes(data.lang) ? data.lang : 'English')
    if (typeof data.issue === 'string') draft.issue = data.issue.slice(0, 4000)
    for (const field of fields) {
      const value = data.answers?.[field]
      if (typeof value === 'string') draft.answers[field] = value.slice(0, 200)
    }
    if (Array.isArray(data.evidence)) draft.evidence = [0, 1, 2, 3].filter(i => data.evidence.includes(i))
    if (typeof data.reportDate === 'string' && Number.isFinite(Date.parse(data.reportDate))) draft.reportDate = data.reportDate
    const firstInvalid = fields.findIndex(f => fieldError(f, draft.answers, translate(draft.lang)))
    const step = Number.isInteger(data.step) ? Math.max(0, Math.min(3, data.step)) : 0
    draft.step = draft.issue.trim() ? Math.min(step, firstInvalid < 0 ? 3 : 1) : 0
    draft.question = Number.isInteger(data.question) ? Math.max(0, Math.min(fields.length - 1, data.question, firstInvalid < 0 ? fields.length - 1 : firstInvalid)) : 0
    return draft
  } catch {
    return emptyDraft()
  }
}

