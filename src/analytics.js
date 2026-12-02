// Yandex Metrika for the agent landings: clickmap + webvisor show where people go and click.
// Set the counter id here or via VITE_YM_ID at build time.
export const YM_ID = Number(import.meta.env.VITE_YM_ID || 0)

let started = false

export function initMetrika() {
  if (started || !YM_ID || typeof window === 'undefined') return
  started = true
  window.ym = window.ym || function ym() { (window.ym.a = window.ym.a || []).push(arguments) }
  window.ym.l = Date.now()
  const s = document.createElement('script')
  s.async = true
  s.src = `https://mc.yandex.ru/metrika/tag.js?id=${YM_ID}`
  document.head.appendChild(s)
  window.ym(YM_ID, 'init', {
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: true,
  })
}

// Goals: cta_click, form_submit, demo_click (create them in Metrika as JS goals with the same ids)
export function goal(id, params) {
  if (YM_ID) window.ym?.(YM_ID, 'reachGoal', id, params)
}
