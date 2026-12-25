export const LEAD_EVENT = 'fg:open-lead'
export const INTRO_DONE_EVENT = 'fg:intro-done'
export const LEAD_STORAGE_KEY = 'fg-lead-claimed'
export const INTRO_STORAGE_KEY = 'fg-intro-seen'

export function openLead(source = 'site') {
  window.dispatchEvent(new CustomEvent(LEAD_EVENT, { detail: source }))
}

export function isValidIndianMobile(digits: string) {
  return /^[6-9]\d{9}$/.test(digits)
}
