import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowRight, ArrowUpRight, Bath, BedDouble, Bell, CalendarCheck, Check, ChevronDown,
  Ellipsis, Eye, Flame, Heart, Lock, Mail, MapPin, MessageCircle, Phone, QrCode, Ruler,
  Send, Share2, ShieldCheck, UserX, X, Zap,
} from 'lucide-react'
import { variants, variantSteps, sharedCopy, PRICE } from './agentVariants'
import { initMetrika, goal } from './analytics'
import './agents.css'

/* ---------- data ---------- */

// Free photos from Unsplash (unsplash.com/license), linked, not hosted
const u = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

const OWNER_EMAIL = 'ian@derbikov.com'

const agent = {
  name: 'Sarah Mitchell',
  title: 'Luxury Homes · Miami, FL',
  domain: 'homes.sarahmitchell.com',
  photo: u('1573496359142-b8d87734a5a2', 400),
}

const listings = [
  {
    slug: '1430-bayview-ter', name: 'The Bayview', address: '1430 Bayview Ter', area: 'Coconut Grove, FL',
    price: 4850000, beds: 5, baths: 6, sqft: 5200, status: 'Just listed', lat: 25.728, lon: -80.238,
    photos: ['1613490493576-7fde63acd811', '1600607687939-ce8a6c25118c', '1600210492486-724fe5c67fb0'],
    desc: 'Waterfront-adjacent modern estate with a 60-ft infinity pool, double-height living room and a private dock two blocks away. Walk to the Grove’s cafés and marinas.',
  },
  {
    slug: '88-palm-ave', name: 'Palm Court Villa', address: '88 Palm Ave', area: 'Miami Beach, FL',
    price: 3295000, beds: 4, baths: 4, sqft: 3900, status: 'Open house Sat', lat: 25.79, lon: -80.143,
    photos: ['1512917774080-9991f1c4c750', '1600210492486-724fe5c67fb0', '1600607687939-ce8a6c25118c'],
    desc: 'Bright island villa behind a gated drive. Floor-to-ceiling glass opens to a heated pool and a tropical garden designed for entertaining.',
  },
  {
    slug: '2215-ridgewood-ln', name: 'The Glass House', address: '2215 Ridgewood Ln', area: 'Coral Gables, FL',
    price: 2650000, beds: 4, baths: 3.5, sqft: 3400, status: 'Price improved', lat: 25.721, lon: -80.268,
    photos: ['1600585154340-be6161a56a0c', '1600607687939-ce8a6c25118c', '1600210492486-724fe5c67fb0'],
    desc: 'Architect-designed home wrapped around a 100-year-old oak. Warm timber, walls of glass and a chef’s kitchen that opens straight to the lawn.',
  },
  {
    slug: '77-harbor-dr', name: 'Casa Blanca', address: '77 Harbor Dr', area: 'Key Biscayne, FL',
    price: 6400000, beds: 6, baths: 7, sqft: 6800, status: 'Private showing', lat: 25.693, lon: -80.162,
    photos: ['1600596542815-ffad4c1539a9', '1580587771525-78b9dba3b914', '1600607687939-ce8a6c25118c'],
    desc: 'Contemporary white-stucco residence with ocean breezes, rooftop terrace and resort-style pool. Minutes from the beach and the Key Biscayne Yacht Club.',
  },
  {
    slug: '512-hibiscus-way', name: 'The Veranda', address: '512 Hibiscus Way', area: 'Pinecrest, FL',
    price: 1975000, beds: 3, baths: 3, sqft: 2900, status: 'New', lat: 25.667, lon: -80.308,
    photos: ['1564013799919-ab600027ffc6', '1600210492486-724fe5c67fb0', '1600607687939-ce8a6c25118c'],
    desc: 'Classic two-story with wraparound verandas, a saltwater pool and a lush half-acre lot on one of Pinecrest’s quietest streets.',
  },
]

const money = (n) => '$' + n.toLocaleString('en-US')

const leads = [
  {
    name: 'Mathias Falk', photo: u('1507003211169-0a1dd7228f2d', 200), active: 'Last active 6 months ago',
    wake: 'Opened your link again · 2 min ago', score: 84, grade: 'Excellent', badge: 'Moving soon',
    tags: ['0-3 months', 'Strong Fit'], more: 3,
  },
  {
    name: 'Emily Carter', photo: u('1438761681033-6461ffad8d80', 200), active: 'Viewing now',
    score: 92, grade: 'Excellent', badge: 'Pre-approved', tags: ['$3–5M', 'Coconut Grove'], more: 2,
  },
  {
    name: 'David Okafor', photo: u('1472099645785-5658abf4ff4e', 200), active: 'Last active 3 days ago',
    score: 61, grade: 'Good', badge: 'Browsing', tags: ['6-12 months', 'Waterfront'], more: 1,
  },
]

// "**bold**" inside copy strings
const rich = (s) => s.split('**').map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))

/* ---------- small pieces ---------- */

function Logo({ v, light }) {
  return (
    <a className={`kf-logo ${light ? 'is-light' : ''}`} href={`/agents/${v.id}`} aria-label={`${v.name} home`}>
      <span className="kf-logo-mark"><KeyMark /></span>{v.name}
    </a>
  )
}

function KeyMark() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <circle cx="8" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M12 12h9M18 12v3.5M21 12v2.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

function LeadCard({ lead, compact, live }) {
  return (
    <article className={`kf-lead ${compact ? 'is-compact' : ''}`}>
      <div className="kf-lead-head">
        <img src={lead.photo} alt="" loading="lazy" />
        <div>
          <h4>{lead.name}</h4>
          <p className={live ? 'is-live' : ''}>{live && <span className="kf-dot" />}{lead.active}</p>
        </div>
      </div>
      {lead.wake && <div className="kf-wake"><Bell size={14} /> {lead.wake}</div>}
      {!compact && (
        <div className="kf-lead-actions">
          <span><Phone size={16} /> Call</span><span><MessageCircle size={16} /> Text</span><span><Mail size={16} /> Email</span><span className="is-icon"><Ellipsis size={16} /></span>
        </div>
      )}
      <div className="kf-lead-tags">
        <span className={`kf-score ${lead.score >= 75 ? '' : 'is-mid'}`}><b>{lead.score}</b> Lead Score: {lead.grade}</span>
        <span className="kf-badge">{lead.badge}</span>
        {lead.tags.map((t) => <span className="kf-tag" key={t}>{t}</span>)}
        {lead.more ? <span className="kf-tag">+{lead.more}</span> : null}
      </div>
    </article>
  )
}

function Head({ s, left, dark }) {
  return (
    <div className={`kf-head ${left ? 'is-left' : ''}`} data-reveal>
      <p className="kf-kicker">{s.kicker}</p>
      <h2>{s.title}<br /><em>{s.em}</em></h2>
      {s.text && <p>{s.text}</p>}
    </div>
  )
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.kf [data-reveal]')
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target) }
    }), { threshold: 0.12 })
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [])
}

/* ---------- interactive demo ---------- */

function Demo({ v }) {
  const [idx, setIdx] = useState(0)
  const [photo, setPhoto] = useState(0)
  const [views, setViews] = useState([{ i: 0, t: 'just now' }])
  const [saved, setSaved] = useState(false)
  const [asked, setAsked] = useState(false)
  const scroller = useRef(null)
  const l = listings[idx]

  const open = (i) => {
    goal('demo_click', { variant: v.id, action: 'open_home' })
    setIdx(i); setPhoto(0); setSaved(false); setAsked(false)
    setViews((prev) => [{ i, t: 'just now' }, ...prev.map((x) => ({ ...x, t: x.t === 'just now' ? '1 min ago' : x.t }))].slice(0, 6))
    scroller.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const viewedCount = new Set(views.map((x) => x.i)).size
  const score = Math.min(97, 52 + viewedCount * 8 + (saved ? 7 : 0) + (asked ? 12 : 0))
  const d = 0.012
  const map = `https://www.openstreetmap.org/export/embed.html?bbox=${l.lon - d},${l.lat - d * 0.7},${l.lon + d},${l.lat + d * 0.7}&layer=mapnik&marker=${l.lat},${l.lon}`

  return (
    <div className="kf-demo">
      <div className="kf-browser">
        <div className="kf-browser-bar">
          <span className="kf-lights"><i /><i /><i /></span>
          <span className="kf-url"><Lock size={12} /> {agent.domain}/<b>{l.slug}</b></span>
          <span className="kf-browser-tag">Your client’s view</span>
        </div>
        <div className="kf-site" ref={scroller}>
          <header className="kf-site-agent">
            <img src={agent.photo} alt="Sample agent" />
            <div><strong>{agent.name}</strong><small>{agent.title}</small></div>
            <a className="kf-site-call" href="#demo" onClick={(e) => e.preventDefault()}><Phone size={14} /> Call</a>
            <a className="kf-site-text" href="#demo" onClick={(e) => e.preventDefault()}><MessageCircle size={14} /> Text</a>
          </header>

          <div className="kf-gallery">
            <img src={u(l.photos[photo], 1400)} alt={l.name} key={l.photos[photo]} />
            <span className="kf-status">{l.status}</span>
            <button className={`kf-save ${saved ? 'is-on' : ''}`} onClick={() => { setSaved(!saved); goal('demo_click', { variant: v.id, action: 'save' }) }} aria-label="Save home"><Heart size={16} /></button>
            <div className="kf-thumbs">
              {l.photos.map((p, i) => (
                <button key={p + i} className={i === photo ? 'is-on' : ''} onClick={() => setPhoto(i)} aria-label={`Photo ${i + 1}`}>
                  <img src={u(p, 200)} alt="" />
                </button>
              ))}
            </div>
          </div>

          <div className="kf-site-body">
            <div className="kf-site-main">
              <p className="kf-site-price">{money(l.price)}</p>
              <h3>{l.name}</h3>
              <p className="kf-site-addr"><MapPin size={14} /> {l.address}, {l.area}</p>
              <div className="kf-specs">
                <span><BedDouble size={16} /> {l.beds} beds</span><span><Bath size={16} /> {l.baths} baths</span><span><Ruler size={16} /> {l.sqft.toLocaleString('en-US')} sqft</span>
              </div>
              <p className="kf-site-desc">{l.desc}</p>
              <p className="kf-site-note">“I walked this one Tuesday — the light in the living room at 5pm is unreal. Happy to show you this week.” <span>— Sarah</span></p>
              <button className={`kf-site-cta ${asked ? 'is-done' : ''}`} onClick={() => { setAsked(true); goal('demo_click', { variant: v.id, action: 'showing' }) }}>
                {asked ? <><Check size={16} /> Sarah will text you within the hour</> : <><CalendarCheck size={16} /> Schedule a private showing</>}
              </button>
            </div>
            <div className="kf-map">
              <iframe title={`Map of ${l.address}`} src={map} loading="lazy" />
              <span><MapPin size={13} /> {l.area}</span>
            </div>
          </div>

          <div className="kf-more">
            <h4>More homes from Sarah</h4>
            <div className="kf-more-grid">
              {listings.map((x, i) => i !== idx && (
                <button key={x.slug} onClick={() => open(i)}>
                  <img src={u(x.photos[0], 500)} alt="" loading="lazy" />
                  <span className="kf-more-price">{money(x.price)}</span>
                  <span className="kf-more-name">{x.name} · {x.area.replace(', FL', '')}</span>
                  <span className="kf-more-specs">{x.beds} bd · {x.baths} ba · {x.sqft.toLocaleString('en-US')} sqft</span>
                </button>
              ))}
            </div>
          </div>
          <footer className="kf-site-foot">© {agent.name} · {agent.domain}</footer>
        </div>
      </div>

      <aside className="kf-agent-view">
        <p className="kf-agent-view-label"><span className="kf-dot" /> Meanwhile, on Sarah’s phone</p>
        <LeadCard live lead={{
          name: 'You (demo visitor)', photo: u('1500648767791-00dcc994a43e', 200), active: 'Viewing now',
          score, grade: score >= 75 ? 'Excellent' : 'Good', badge: asked ? 'Wants a showing' : viewedCount > 2 ? 'Actively shopping' : 'New buyer',
          tags: [`${viewedCount} home${viewedCount > 1 ? 's' : ''} viewed`, saved ? 'Saved a home' : 'Miami'],
        }} />
        <ul className="kf-feed">
          {asked && <li className="is-hot"><Flame size={14} /> Requested a showing · <b>{l.name}</b></li>}
          {saved && <li><Heart size={14} /> Saved · <b>{l.name}</b></li>}
          {views.map((x, i) => <li key={i}><Eye size={14} /> Viewed <b>{listings[x.i].name}</b> · {x.t}</li>)}
        </ul>
        <p className="kf-agent-view-hint">Click other homes, photos, the heart or “Schedule” — watch the score move. Sarah typed none of this.</p>
      </aside>
    </div>
  )
}

/* ---------- infographic ---------- */

function LeakGraphic({ leak }) {
  const lane = (kind, [label, steps, end]) => (
    <div className={`kf-lane is-${kind}`}>
      <p className="kf-lane-label">{kind === 'bad' ? <X size={14} /> : <Check size={14} />} {label}</p>
      <ol>{steps.map((s, i) => <li key={s}><span>{i + 1}</span>{s}</li>)}</ol>
      <div className="kf-lane-end">{kind === 'bad' ? <UserX size={18} /> : <Zap size={18} />} {end}</div>
    </div>
  )
  return (
    <div className="kf-leak" data-reveal>
      {lane('bad', leak.bad)}
      <div className="kf-leak-mid" aria-hidden="true"><span>vs</span></div>
      {lane('good', leak.good)}
      <div className="kf-meters">
        {leak.meters.map(([label, a, b, pa, pb]) => (
          <div className="kf-meter" key={label}>
            <p>{label}</p>
            <div className="kf-bar is-bad"><i style={{ '--w': pa + '%' }} /><span>{a}</span></div>
            <div className="kf-bar is-good"><i style={{ '--w': pb + '%' }} /><span>{b}</span></div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- signup ---------- */

function Reserve({ v }) {
  const [form, setForm] = useState({ name: '', email: '', market: '', tool: '' })
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    goal('form_submit', { variant: v.id })
    const subject = encodeURIComponent(`${v.name} founding spot — $${PRICE}/mo`)
    const body = encodeURIComponent(
      `Hi,\n\nI'd like to reserve a ${v.name} spot at $${PRICE}/month.\n\nName: ${form.name}\nEmail: ${form.email}\nMarket / city: ${form.market}\nHow I send homes to buyers today: ${form.tool || '—'}\n\nThanks!`,
    )
    window.location.href = `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <form className="kf-form" onSubmit={submit}>
      {sent ? (
        <div className="kf-form-done">
          <Check size={28} />
          <h4>Almost there</h4>
          <p>Your email app opened with your details — hit send and your founding price is locked. Didn’t open? Write to <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>.</p>
        </div>
      ) : (
        <>
          <label>Full name<input required value={form.name} onChange={set('name')} placeholder="Sarah Mitchell" autoComplete="name" /></label>
          <label>Work email<input required type="email" value={form.email} onChange={set('email')} placeholder="sarah@yourbrokerage.com" autoComplete="email" /></label>
          <label>Your market<input required value={form.market} onChange={set('market')} placeholder="Miami, FL" /></label>
          <label>How do you send homes to buyers today? <em>(optional)</em><input value={form.tool} onChange={set('tool')} placeholder="Zillow links, MLS emails, PDFs…" /></label>
          <button className="kf-btn kf-btn-gold" type="submit">Reserve my spot <ArrowRight size={18} /></button>
          <p className="kf-form-note"><ShieldCheck size={14} /> Free to reserve. Billed only when your site is live.</p>
        </>
      )}
    </form>
  )
}

/* ---------- page ---------- */

export default function AgentsPage({ variant = 'keyfolio' }) {
  const v = variants[variant] || variants.keyfolio
  useReveal()
  const [faq, setFaq] = useState(0)
  const faqs = [sharedCopy.notSoftware(v.name), ...sharedCopy.faqs(v.name, PRICE)]

  useEffect(() => {
    initMetrika()
    const prev = document.body.style.background
    document.body.style.background = getComputedStyle(document.querySelector('.kf')).getPropertyValue('--bg')
    return () => { document.body.style.background = prev }
  }, [])

  const cta = (where) => () => goal('cta_click', { variant: v.id, where })

  return (
    <div className={`kf ${v.theme}`}>
      <header className="kf-nav">
        <div className="kf-wrap kf-nav-inner">
          <Logo v={v} />
          <nav aria-label="Main">
            <a href="#problem">Why agents switch</a>
            <a href="#demo">Live demo</a>
            <a href="#leads">How you’ll know</a>
            <a href="#pricing">Pricing</a>
          </nav>
          <a className="kf-btn kf-btn-dark kf-btn-sm" href="#pricing" onClick={cta('nav')}>Get early access</a>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="kf-hero">
          <div className="kf-wrap kf-hero-grid">
            <div className="kf-hero-copy">
              <p className="kf-eyebrow"><span className="kf-dot" /> {v.eyebrow}</p>
              <h1>{v.h1[0]}<em>{v.h1[1]}</em></h1>
              <p className="kf-lede">{rich(v.lede)}</p>
              <div className="kf-hero-cta">
                <a className="kf-btn kf-btn-gold" href="#pricing" onClick={cta('hero')}>{v.cta} — ${PRICE}/mo <ArrowRight size={18} /></a>
                <a className="kf-btn kf-btn-ghost" href="#demo" onClick={cta('hero_demo')}>Try the live demo</a>
              </div>
              <ul className="kf-hero-proof">{v.proof.map((p) => <li key={p}><Check size={15} /> {p}</li>)}</ul>
            </div>

            <div className="kf-hero-visual" aria-hidden="true">
              <div className="kf-phone">
                <div className="kf-phone-url"><Lock size={10} /> homes.sarahmitchell.com</div>
                <img className="kf-phone-hero" src={u('1613490493576-7fde63acd811', 800)} alt="" />
                <div className="kf-phone-body">
                  <p className="kf-phone-price">$4,850,000</p>
                  <p className="kf-phone-name">The Bayview · Coconut Grove</p>
                  <p className="kf-phone-specs">5 bd · 6 ba · 5,200 sqft</p>
                  <div className="kf-phone-agent"><img src={agent.photo} alt="" /><span><b>Sarah Mitchell</b><small>Your agent</small></span><i><Phone size={13} /></i></div>
                  <p className="kf-phone-more">More homes from Sarah</p>
                  <div className="kf-phone-row">
                    <img src={u('1512917774080-9991f1c4c750', 300)} alt="" />
                    <img src={u('1600585154340-be6161a56a0c', 300)} alt="" />
                    <img src={u('1600596542815-ffad4c1539a9', 300)} alt="" />
                  </div>
                </div>
              </div>
              <div className="kf-float kf-float-lead"><LeadCard lead={leads[0]} /></div>
              <div className="kf-float kf-float-ping"><Bell size={15} /><span><b>Emily Carter</b> is viewing The Bayview · 3rd visit</span></div>
            </div>
          </div>
        </section>

        {/* STRIP */}
        <section className="kf-strip">
          <div className="kf-wrap kf-strip-inner">
            <span>Share it anywhere:</span>
            <span><MessageCircle size={16} /> Text</span><span><Mail size={16} /> Email</span><span><Share2 size={16} /> Instagram bio</span><span><QrCode size={16} /> Yard-sign QR</span><span><Send size={16} /> WhatsApp</span>
          </div>
        </section>

        {/* PROBLEMS */}
        <section className="kf-section" id="problem">
          <div className="kf-wrap">
            <Head s={v.pains} />
            <div className="kf-pains">
              {v.pains.items.map(([Icon, title, text], i) => (
                <article key={title} data-reveal style={{ '--d': `${i * 60}ms` }}>
                  <Icon size={24} strokeWidth={1.6} />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* INFOGRAPHIC */}
        <section className="kf-section kf-dark">
          <div className="kf-wrap">
            <Head s={v.leak} />
            <LeakGraphic leak={v.leak} />
          </div>
        </section>

        {/* DEMO */}
        <section className="kf-section" id="demo">
          <div className="kf-wrap">
            <Head s={v.demo} />
            <Demo v={v} />
            <p className="kf-demo-foot">Sample agent and homes for illustration. Photos: <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a>. Map: © OpenStreetMap contributors.</p>
          </div>
        </section>

        {/* WHO'S INTERESTED (no "CRM" talk) */}
        <section className="kf-section kf-sand" id="leads">
          <div className="kf-wrap kf-leads-grid">
            <div>
              <Head s={v.leads} left />
              <ul className="kf-ticks" data-reveal>
                {v.leads.ticks.map(([Icon, b, t]) => <li key={b}><Icon size={18} /><span><b>{b}</b> — {t}</span></li>)}
              </ul>
            </div>
            <div className="kf-leads-stack" data-reveal>
              {leads.map((l, i) => <LeadCard key={l.name} lead={l} live={i === 1} />)}
            </div>
          </div>
        </section>

        {/* HOW */}
        <section className="kf-section">
          <div className="kf-wrap">
            <Head s={v.steps} />
            <div className="kf-steps">
              {variantSteps.map(([Icon, t, d], i) => (
                <article key={t} data-reveal style={{ '--d': `${i * 80}ms` }}>
                  <span className="kf-step-n">0{i + 1}</span>
                  <Icon size={22} strokeWidth={1.6} />
                  <h3>{t}</h3>
                  <p>{d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHITE LABEL + COMPARE */}
        <section className="kf-section kf-dark">
          <div className="kf-wrap">
            <Head s={v.wl} />
            <div className="kf-wl" data-reveal>
              {sharedCopy.whiteLabel(v.name).map(([Icon, t]) => <div key={t}><Icon size={20} strokeWidth={1.6} /> {t}</div>)}
            </div>
            <div className="kf-table-wrap" data-reveal>
              <table className="kf-table">
                <thead><tr><th></th><th>Portal link</th><th>Brokerage site</th><th className="is-us">{v.name}</th></tr></thead>
                <tbody>
                  {sharedCopy.compare(PRICE).map(([row, ...cells]) => (
                    <tr key={row}>
                      <td>{row}</td>
                      {cells.map((c, i) => (
                        <td key={i} className={i === 2 ? 'is-us' : ''}>
                          {typeof c === 'number' ? (c === 2 ? <Check size={18} className="is-yes" /> : c === 1 ? <span className="kf-partial">Sometimes</span> : <X size={18} className="is-no" />) : c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="kf-section" id="pricing">
          <div className="kf-wrap kf-price-grid">
            <div className="kf-price-card" data-reveal>
              <p className="kf-kicker">07 · Pricing</p>
              <p className="kf-price-tag">Founding agent · early access</p>
              <div className="kf-price"><span>$</span>{PRICE}<small>/month</small></div>
              <p className="kf-price-sub">One plan. Everything included. Less than one lunch with a client.</p>
              <ul>
                {['Your own website for every home', 'Unlimited homes & links', 'See who opened what, and when', 'Phone alerts when buyers come back', 'Your brand only — zero trace of us', 'Nothing to learn, cancel anytime'].map((f) => <li key={f}><Check size={16} /> {f}</li>)}
              </ul>
              <p className="kf-price-math"><Zap size={15} /> One saved client on a $1M sale ≈ $25,000+ in commission. That’s 40+ years of {v.name}.</p>
            </div>
            <div className="kf-reserve" data-reveal>
              <h3>Reserve your founding spot</h3>
              <p>We’re onboarding a small group of agents first. Founding agents keep the ${PRICE}/mo price and shape what we build next.</p>
              <Reserve v={v} />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="kf-section kf-sand">
          <div className="kf-wrap kf-faq-grid">
            <Head s={{ kicker: '08 · Questions', title: 'Good questions', em: 'agents ask.' }} left />
            <div className="kf-faq">
              {faqs.map(([q, a], i) => (
                <div className={`kf-faq-item ${faq === i ? 'is-open' : ''}`} key={q}>
                  <button onClick={() => setFaq(faq === i ? -1 : i)} aria-expanded={faq === i}>{q}<ChevronDown size={18} /></button>
                  <p>{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL */}
        <section className="kf-final">
          <div className="kf-wrap">
            <h2>{v.final[0]}<br /><em>{v.final[1]}</em></h2>
            <a className="kf-btn kf-btn-gold" href="#pricing" onClick={cta('final')}>{v.cta} — ${PRICE}/mo <ArrowUpRight size={18} /></a>
            <p>Free to reserve · Billed only when your site is live</p>
          </div>
        </section>
      </main>

      <footer className="kf-foot">
        <div className="kf-wrap kf-foot-inner">
          <Logo v={v} light />
          <p>© {new Date().getFullYear()} {v.name} · Early access · Built by <a href="/">Ian Derbikov</a></p>
          <a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a>
        </div>
      </footer>
    </div>
  )
}

export { variants }
