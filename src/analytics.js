// Yandex Metrika. The counter id comes from VITE_YM_ID, which is set only in
// .env.production, so `npm run dev` never tracks. A production build opened on
// localhost (vite preview) is skipped too.
export const YM_ID = Number(import.meta.env.VITE_YM_ID || 0)

const LOCAL_HOST = /^(localhost|127\.0\.0\.1|\[::1\]|0\.0\.0\.0)$|\.(local|localhost|test)$/
const enabled = () => YM_ID > 0 && typeof window !== 'undefined' && !LOCAL_HOST.test(window.location.hostname)

let started = false

export function initMetrika() {
  if (started || !enabled()) return
  started = true
  window.ym = window.ym || function ym() { (window.ym.a = window.ym.a || []).push(arguments) }
  window.ym.l = Date.now()
  const s = document.createElement('script')
  s.async = true
  s.src = `https://mc.yandex.ru/metrika/tag.js?id=${YM_ID}`
  document.head.appendChild(s)
  window.ym(YM_ID, 'init', {
    webvisor: true,
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    ecommerce: 'dataLayer',
    referrer: document.referrer,
    url: window.location.href,
  })
}

/**
 * JS goals (create them in Metrika with the same ids):
 *   view_demo, view_showings, view_funnel, view_pricing — section scrolled into view
 *   cta_click     — any "Get access" / "Reserve" button
 *   demo_click    — interaction with the live demo, booking slots or the funnel
 *   form_start    — first field of the lead form focused
 *   form_submit   — lead form sent (contact left)
 *   contact_click — mailto link on the studio pages
 */
export function goal(id, params) {
  if (enabled()) window.ym?.(YM_ID, 'reachGoal', id, params)
}

// Fires view_<id> once per page load when a section with that id becomes visible.
export function trackSectionViews(ids, params) {
  if (!enabled() || !('IntersectionObserver' in window)) return () => {}
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return
    goal(`view_${en.target.id}`, params)
    io.unobserve(en.target)
  }), { threshold: 0.35 })
  ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
  return () => io.disconnect()
}
