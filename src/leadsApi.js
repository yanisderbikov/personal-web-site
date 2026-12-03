// Lead requests from the agent landings go to the backend (personal-web-site-back on Railway).
// VITE_API_URL overrides the address, e.g. http://localhost:8080 when running the backend locally.
const API_URL = (import.meta.env.VITE_API_URL || 'https://backend-production-416fe284.up.railway.app').replace(/\/$/, '')

const utm = () => {
  const q = new URLSearchParams(window.location.search)
  return { utmSource: q.get('utm_source'), utmMedium: q.get('utm_medium'), utmCampaign: q.get('utm_campaign') }
}

/** Sends the founding-spot form. Resolves with the saved lead, rejects on network or server errors. */
export async function sendLead({ name, email, market, tool, website }, variant) {
  const res = await fetch(`${API_URL}/api/leads`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name,
      email,
      market,
      currentTool: tool || null,
      variant,
      pagePath: window.location.pathname,
      referrer: document.referrer || null,
      ...utm(),
      website,
    }),
  })
  if (!res.ok) throw new Error(`Lead request failed: ${res.status}`)
  return res.json()
}
