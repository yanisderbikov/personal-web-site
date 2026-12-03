import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowRight, ArrowUpRight, Bath, BedDouble, Bell, CalendarCheck, CalendarDays, Check, ChevronDown, RotateCcw, TriangleAlert, Pencil, TrendingDown,
  Ellipsis, Eye, Heart, Lock, Mail, MapPin, MessageCircle, Phone, QrCode, Ruler,
  Send, Share2, ShieldCheck, UserX, X, Zap,
} from 'lucide-react'
import { variants, variantSteps, sharedCopy, PRICE } from './agentVariants'
import { initMetrika, goal, trackSectionViews } from './analytics'
import { sendLead } from './leadsApi'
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
  const booked = asked && asked !== 'pick'
  const score = Math.min(97, 52 + viewedCount * 8 + (saved ? 7 : 0) + (booked ? 12 : 0))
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
              {asked === 'pick' ? (
                <div className="kf-site-slots">
                  <p>Sarah’s free times</p>
                  <div>
                    {['Sat 10:00 AM', 'Sat 11:00 AM', 'Sat 3:30 PM'].map((t) => (
                      <button key={t} onClick={() => { setAsked(t); goal('demo_click', { variant: v.id, action: 'showing' }) }}>{t}</button>
                    ))}
                  </div>
                </div>
              ) : (
                <button className={`kf-site-cta ${asked ? 'is-done' : ''}`} onClick={() => !asked && setAsked('pick')}>
                  {asked ? <><Check size={16} /> Booked · {asked} · invite sent</> : <><CalendarCheck size={16} /> Book a private showing</>}
                </button>
              )}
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
        <p className="kf-agent-view-label">Meanwhile, on Sarah’s phone</p>
        <LeadCard live lead={{
          name: 'You (demo visitor)', photo: u('1500648767791-00dcc994a43e', 200), active: 'Viewing now',
          score, grade: score >= 75 ? 'Excellent' : 'Good', badge: booked ? 'Booked a showing' : viewedCount > 2 ? 'Actively shopping' : 'New buyer',
          tags: [`${viewedCount} home${viewedCount > 1 ? 's' : ''} viewed`, saved ? 'Saved a home' : 'Miami'],
        }} />
        <ul className="kf-feed">
          {booked && <li className="is-hot"><CalendarCheck size={14} /> Booked a showing · <b>{asked}</b> · in your Google Calendar</li>}
          {saved && <li><Heart size={14} /> Saved · <b>{l.name}</b></li>}
          {views.map((x, i) => <li key={i}><Eye size={14} /> Viewed <b>{listings[x.i].name}</b> · {x.t}</li>)}
        </ul>
        <p className="kf-agent-view-hint">Click other homes, photos, the heart or “Book a showing” — watch the score move. Sarah typed none of this.</p>
      </aside>
    </div>
  )
}

/* ---------- self-booked showings ---------- */

const DAYS = ['Thu', 'Fri', 'Sat']
const H0 = 10, H1 = 18 // calendar shows 10 AM – 6 PM
const fmt = (h) => `${((Math.floor(h) + 11) % 12) + 1}:${h % 1 ? '30' : '00'} ${h >= 12 ? 'PM' : 'AM'}`
const hourLabel = (h) => `${((h + 11) % 12) + 1} ${h >= 12 ? 'PM' : 'AM'}`

const calBusy = [
  { d: 0, h: 10, len: 1, kind: 'show', t: 'Showing · Palm Court Villa', who: 'Emily Carter' },
  { d: 0, h: 14, len: 1.5, kind: 'busy', t: 'Closing · Ridgewood Ln' },
  { d: 1, h: 11, len: 1, kind: 'show', t: 'Showing · Casa Blanca', who: 'David Okafor' },
  { d: 1, h: 14, len: 1, kind: 'show', t: 'Showing · The Bayview', who: 'Mathias Falk' },
  { d: 2, h: 13, len: 2, kind: 'busy', t: 'Open house · Palm Court Villa' },
]
// times Sarah opened for showings; Fri 2 PM is already taken by Mathias
const calOpen = [
  { d: 0, h: 12 }, { d: 0, h: 16 }, { d: 1, h: 10 }, { d: 1, h: 14, taken: true },
  { d: 1, h: 16 }, { d: 2, h: 10 }, { d: 2, h: 11 }, { d: 2, h: 15.5 },
]
const calClash = [
  { d: 0, h: 10, len: 1, kind: 'show', t: 'Showing · Palm Court Villa', who: 'Emily Carter' },
  { d: 0, h: 14, len: 1.5, kind: 'busy', t: 'Closing · Ridgewood Ln' },
  { d: 1, h: 11, len: 1, kind: 'show', t: 'Showing · Casa Blanca', who: 'Mathias Falk' },
  { d: 2, h: 11, len: 1, kind: 'clash', lane: 0, t: 'The Bayview', who: 'Emily Carter' },
  { d: 2, h: 11, len: 1, kind: 'clash', lane: 1, t: 'Casa Blanca', who: 'David Okafor' },
  { d: 2, h: 13, len: 2, kind: 'busy', lane: 0, t: 'Open house · Palm Court Villa' },
  { d: 2, h: 14, len: 1, kind: 'clash', lane: 1, t: 'The Glass House', who: 'Mathias Falk' },
]
const thread = [
  ['Emily Carter', 'Can you do Saturday at 11 for The Bayview?', 'Yes, perfect!'],
  ['David Okafor', 'Does Saturday 11 work for Casa Blanca?', 'Works — see you there'],
  ['Mathias Falk', 'How about Sat afternoon, around 2?', 'Great, 2 it is'],
]

function Calendar({ events, open, mine }) {
  return (
    <div className="kf-cal">
      <div className="kf-cal-head"><span />{DAYS.map((d, i) => <b key={d}>{d} <small>{12 + i}</small></b>)}</div>
      <div className="kf-cal-body" style={{ '--rows': H1 - H0 }}>
        <div className="kf-cal-times">{Array.from({ length: H1 - H0 }, (_, i) => <span key={i}>{hourLabel(H0 + i)}</span>)}</div>
        {DAYS.map((d, di) => (
          <div className="kf-cal-col" key={d}>
            {open.filter((o) => o.d === di && !o.taken).map((o) => (
              <div key={'o' + o.h} className="kf-ev is-open" style={{ top: `${((o.h - H0) / (H1 - H0)) * 100}%`, height: `${100 / (H1 - H0)}%` }}>Open for showings</div>
            ))}
            {events.filter((e) => e.d === di).map((e, i) => (
              <div
                key={i}
                className={`kf-ev is-${e.kind} ${e.lane !== undefined ? 'has-lane' : ''} ${e === mine ? 'is-new' : ''}`}
                style={{ top: `${((e.h - H0) / (H1 - H0)) * 100}%`, height: `${(e.len / (H1 - H0)) * 100}%`, '--lane': e.lane || 0 }}
              >
                <b>{e.kind === 'clash' && <TriangleAlert size={11} />}{e.t}</b>
                {e.who && <span>{fmt(e.h)} · {e.who}</span>}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function Showings({ v }) {
  const [mode, setMode] = useState('with')
  const [booked, setBooked] = useState(null)
  const mine = booked && { d: booked.d, h: booked.h, len: 1, kind: 'new', t: 'Showing · The Bayview', who: 'You' }
  const events = mode === 'old' ? calClash : mine ? [...calBusy, mine] : calBusy
  const open = mode === 'old' ? [] : calOpen.filter((o) => o !== booked)

  const pick = (o) => { setBooked(o); goal('demo_click', { variant: v.id, action: 'book_slot' }) }

  return (
    <div className="kf-book" data-reveal>
      <div className="kf-book-toggle" role="tablist" aria-label="Compare">
        <button role="tab" aria-selected={mode === 'old'} className={mode === 'old' ? 'is-on' : ''} onClick={() => setMode('old')}>Old way: texting times</button>
        <button role="tab" aria-selected={mode === 'with'} className={mode === 'with' ? 'is-on' : ''} onClick={() => setMode('with')}>With {v.name}</button>
      </div>

      <div className="kf-book-grid">
        <div className="kf-book-buyer">
          {mode === 'old' ? (
            <>
              <p className="kf-book-label">Sarah’s texts this week</p>
              <div className="kf-thread">
                {thread.map(([who, ask, yes]) => (
                  <div key={who} className="kf-thread-chat">
                    <small>To {who}</small>
                    <p className="is-out">{ask}</p>
                    <p className="is-in">{yes}</p>
                  </div>
                ))}
              </div>
              <p className="kf-book-bad"><TriangleAlert size={15} /> Three yeses. Two of them for Saturday at 11 — and one on top of the open house.</p>
            </>
          ) : (
            <>
              <p className="kf-book-label">Your buyer, on the home’s page</p>
              <div className="kf-picker">
                <div className="kf-picker-home">
                  <img src={u(listings[0].photos[0], 300)} alt="" />
                  <span><b>Book a showing</b><small>The Bayview · with Sarah</small></span>
                </div>
                {booked ? (
                  <div className="kf-picker-done">
                    <CalendarCheck size={26} />
                    <h4>You’re booked</h4>
                    <p><b>{DAYS[booked.d]}, Dec {12 + booked.d} · {fmt(booked.h)}</b><br />1430 Bayview Ter with Sarah Mitchell</p>
                    <span className="kf-picker-chip"><Check size={13} /> Calendar invite sent</span>
                    <span className="kf-picker-chip"><Bell size={13} /> Reminder 1 hour before</span>
                    <button onClick={() => setBooked(null)}><RotateCcw size={13} /> Pick another time</button>
                  </div>
                ) : (
                  DAYS.map((d, di) => (
                    <div className="kf-picker-day" key={d}>
                      <p>{d}, Dec {12 + di}</p>
                      <div>
                        {calOpen.filter((o) => o.d === di).map((o) => (
                          <button key={o.h} disabled={o.taken} onClick={() => pick(o)}>
                            {o.taken ? 'Taken' : fmt(o.h)}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
              {!booked && <p className="kf-book-hint">Pick a time — watch it land in Sarah’s calendar.</p>}
            </>
          )}
        </div>

        <div className="kf-book-agent">
          <div className="kf-book-cal-bar">
            <span><CalendarDays size={15} /> Sarah’s Google Calendar</span>
            <small>{mode === 'old' ? 'Filled in by hand' : `Synced with ${v.name}`}</small>
          </div>
          {mode === 'with' && booked && (
            <div className="kf-book-toast" key={booked.d + '-' + booked.h}>
              <Bell size={15} />
              <span><b>New showing booked</b> · You · The Bayview · {DAYS[booked.d]} {fmt(booked.h)}. Added to Google Calendar.</span>
            </div>
          )}
          <Calendar events={events} open={open} mine={mine} />
          {mode === 'old'
            ? <p className="kf-book-note is-bad"><TriangleAlert size={15} /> Double-booked at 11 AM, and a showing on top of the open house.</p>
            : <p className="kf-book-note"><Check size={15} /> No overlaps: a booked time disappears for every other buyer, and busy times are never offered.</p>}
        </div>
      </div>
    </div>
  )
}

/* ---------- sales / rental funnel (interactive) ---------- */

// Sample monthly funnel for one agent. Every number in the section is computed from
// the monthly leads and the step conversions, so the sliders and the goal stay in sync.
const funnels = {
  sale: {
    label: 'Home sales', leads: 140, leadMax: 1000, goalMax: 12,
    perDeal: 25000, perDealNote: 'at ~$25k average commission',
    stages: [
      ['Opened your homes', 'link clicks, QR scans, Instagram'],
      ['Came back or saved', '2+ visits or saved a home', 41],
      ['Booked a showing', 'picked a time themselves', 38],
      ['Showed up', 'reminders sent automatically', 86],
      ['Made an offer', 'logged in one tap after the showing', 25],
      ['Earnest money deposited', 'under contract', 43],
    ],
    tips: [
      '',
      'Send fewer, better-matched homes with a personal note — buyers come back to homes picked for them.',
      'Put “Book a showing” on every home — buyers book when it takes two taps, not a phone call.',
      'Reminders the day before and an hour before cut no-shows.',
      'Follow up the same day as the showing — that’s when buyers decide whether to make an offer.',
      'Line up the buyer’s lender before the offer — deals fall apart on financing, not on the house.',
    ],
    // share of leads, showings and deposits each source brings
    sources: [['Texts & email', 0.38, 0.41, 0.5], ['Instagram bio', 0.36, 0.28, 0.17], ['Yard-sign QR', 0.155, 0.22, 0.33], ['Open house sign-ins', 0.105, 0.09, 0]],
  },
  rent: {
    label: 'Rentals', leads: 230, leadMax: 2000, goalMax: 30,
    perDeal: 2500, perDealNote: 'at ~$2.5k average fee',
    stages: [
      ['Inquiries', 'opened a listing or messaged you'],
      ['Came back or saved', '2+ visits or saved a unit', 40],
      ['Booked a showing', 'picked a time themselves', 52],
      ['Showed up', 'reminders sent automatically', 83],
      ['Applied', 'application submitted', 39],
      ['Deposit paid', 'security deposit, lease to sign', 46],
    ],
    tips: [
      '',
      'Answer within minutes — renters message several listings at once.',
      'Let renters book a showing right from the listing; nobody waits for a call back.',
      'Reminders the day before and an hour before cut no-shows.',
      'Send the application link right after the showing — renters who don’t apply the same day apply elsewhere.',
      'Make the deposit payable online the same day the application is approved.',
    ],
    sources: [['Facebook Marketplace', 0.38, 0.37, 0.29], ['Instagram', 0.3, 0.27, 0.24], ['Texts & referrals', 0.19, 0.18, 0.24], ['Yard-sign QR', 0.13, 0.18, 0.23]],
  },
}
const initFunnel = (k) => ({ leads: funnels[k].leads, conv: funnels[k].stages.slice(1).map((x) => x[2]) })
const usd = (n) => (n >= 1000 ? `$${Math.round(n / 1000).toLocaleString('en-US')}k` : `$${Math.round(n)}`)
const num = (n) => (n < 10 ? Math.round(n * 10) / 10 : Math.round(n)).toLocaleString('en-US')

function Funnel({ v }) {
  const [mode, setMode] = useState('sale')
  const [state, setState] = useState({ sale: initFunnel('sale'), rent: initFunnel('rent') })
  const tracked = useRef({})
  const f = funnels[mode]
  const { leads, conv } = state[mode]

  const counts = [leads]
  conv.forEach((c, i) => counts.push(counts[i] * (c / 100)))
  const deposits = counts[counts.length - 1]
  const rate = conv.reduce((a, c) => a * (c / 100), 1)
  const worst = conv.indexOf(Math.min(...conv)) // conv[worst] leads into stage worst + 1
  const lifted = Math.min(95, conv[worst] + 15)
  const depositsLifted = deposits * (lifted / conv[worst])
  const leadMax = Math.max(f.leadMax, leads)
  const goalValue = Math.max(1, Math.round(deposits))
  const goalMax = Math.max(f.goalMax, goalValue)

  const track = (action) => {
    if (tracked.current[action]) return
    tracked.current[action] = true
    goal('demo_click', { variant: v.id, action })
  }
  const touched = useRef(false)
  const update = (patch) => { touched.current = true; setState((s) => ({ ...s, [mode]: { ...s[mode], ...patch } })) }

  // Values people set: sent 2 s after they stop moving the sliders, so one drag is one event.
  useEffect(() => {
    if (!touched.current) return
    const t = setTimeout(() => {
      goal('funnel_set', {
        variant: v.id,
        type: mode,
        leads_per_month: leads,
        deals_goal: Math.max(1, Math.round(deposits)),
        overall_conversion: Math.round(rate * 1000) / 10,
        conversions: Object.fromEntries(f.stages.slice(1).map(([name], i) => [name, conv[i]])),
      })
    }, 2000)
    return () => clearTimeout(t)
  }, [state, mode]) // eslint-disable-line react-hooks/exhaustive-deps
  const setConv = (i, val) => update({ conv: conv.map((c, j) => (j === i ? val : c)) })
  const setGoal = (g) => update({ leads: Math.max(1, Math.ceil(g / rate)) })

  return (
    <div className="kf-funnel" data-reveal>
      <div className="kf-funnel-bar">
        <div className="kf-book-toggle is-light" role="tablist" aria-label="Funnel type">
          {Object.entries(funnels).map(([k, x]) => (
            <button key={k} role="tab" aria-selected={mode === k} className={mode === k ? 'is-on' : ''} onClick={() => { setMode(k); track('funnel_' + k) }}>{x.label}</button>
          ))}
        </div>
        <span className="kf-funnel-period">Per month · drag any slider</span>
      </div>

      <div className="kf-funnel-grid">
        <div className="kf-funnel-card">
          <ol className="kf-funnel-steps">
            {f.stages.map(([name, hint], i) => (
              <li key={name} className={i === worst + 1 ? 'is-worst' : ''} style={{ '--i': i }}>
                <div className="kf-funnel-name"><b>{name}</b><small>{hint}</small></div>
                <div className="kf-funnel-track"><i style={{ '--w': `${Math.max(12, (counts[i] / leads) * 100)}%` }}><span>{num(counts[i])}</span></i></div>
                <div className="kf-funnel-conv">
                  {i === 0 ? <><b>{leads}</b><small>a month</small></> : <><b>{conv[i - 1]}%</b><small>of previous</small></>}
                </div>
                <input
                  className="kf-range"
                  type="range"
                  aria-label={i === 0 ? `${name} per month` : `Conversion to ${name}`}
                  min={i === 0 ? 10 : 1}
                  max={i === 0 ? leadMax : 100}
                  step={i === 0 ? 10 : 1}
                  value={i === 0 ? leads : conv[i - 1]}
                  onChange={(e) => (i === 0 ? update({ leads: +e.target.value }) : setConv(i - 1, +e.target.value))}
                  onPointerUp={() => track('funnel_slider')}
                  style={{ '--p': `${i === 0 ? ((leads - 10) / (leadMax - 10)) * 100 : ((conv[i - 1] - 1) / 99) * 100}%` }}
                />
              </li>
            ))}
          </ol>
          <div className="kf-funnel-foot">
            <div className="kf-funnel-edit"><Pencil size={14} /> Your stages, your words — rename them, add “Pre-approved” or “Application fee”, or remove what you don’t use.</div>
            <button className="kf-funnel-reset" onClick={() => setState((s) => ({ ...s, [mode]: initFunnel(mode) }))}><RotateCcw size={13} /> Reset</button>
          </div>
        </div>

        <div className="kf-funnel-side">
          <div className="kf-goal">
            <p className="kf-goal-q">How many {mode === 'sale' ? 'deals' : 'rentals'} a month do you want?</p>
            <div className="kf-goal-n"><b>{goalValue}</b><span>deposits a month</span></div>
            <input
              className="kf-range is-dark"
              type="range" min={1} max={goalMax} value={goalValue}
              aria-label="Deposits you want per month"
              onChange={(e) => setGoal(+e.target.value)}
              onPointerUp={() => track('funnel_goal')}
              style={{ '--p': `${((goalValue - 1) / (goalMax - 1)) * 100}%` }}
            />
            <p className="kf-goal-need">At your current conversion that takes</p>
            <div className="kf-goal-grid">
              <div><b>{num(leads)}</b><span>{mode === 'sale' ? 'people opening your homes' : 'inquiries'}</span></div>
              <div><b>{num(counts[2])}</b><span>booked showings</span></div>
              <div><b>{usd(deposits * f.perDeal)}</b><span>a month, {f.perDealNote}</span></div>
            </div>
          </div>

          <div className="kf-funnel-kpis">
            <div><b>{Math.round(rate * 1000) / 10}%</b><span>{mode === 'sale' ? 'first click' : 'inquiry'} → deposit</span></div>
            <div><b>{conv[2]}%</b><span>showed up to a booked showing</span></div>
          </div>

          <div className="kf-funnel-leak">
            <p><TrendingDown size={16} /> Biggest drop: <b>{f.stages[worst][0]} → {f.stages[worst + 1][0]}</b> ({conv[worst]}%)</p>
            <span>Lift it to {lifted}% and the same leads bring <b>{num(depositsLifted)}</b> deposits a month instead of {num(deposits)}.</span>
            <span>{f.tips[worst + 1]}</span>
          </div>

          <div className="kf-funnel-sources">
            <p className="kf-funnel-sub">Where deposits come from</p>
            <table>
              <thead><tr><th>Source</th><th>Leads</th><th>Showings</th><th>Deposits</th></tr></thead>
              <tbody>
                {f.sources.map(([src, a, b, c]) => (
                  <tr key={src}><td>{src}</td><td>{num(leads * a)}</td><td>{num(counts[2] * b)}</td><td><b>{num(deposits * c)}</b></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <p className="kf-demo-foot">Sample numbers for illustration. Your real numbers fill in on their own from your links and bookings.</p>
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
  const [form, setForm] = useState({ name: '', email: '', market: '', tool: '', website: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const started = useRef(false)
  const start = () => { if (!started.current) { started.current = true; goal('form_start', { variant: v.id }) } }

  // Fallback when the backend can't be reached: the same details in an email.
  const mailto = () => {
    const subject = encodeURIComponent(`${v.name} founding spot — $${PRICE}/mo`)
    const body = encodeURIComponent(
      `Hi,\n\nI'd like to reserve a ${v.name} spot at $${PRICE}/month.\n\nName: ${form.name}\nEmail: ${form.email}\nMarket / city: ${form.market}\nHow I send homes to buyers today: ${form.tool || '—'}\n\nThanks!`,
    )
    return `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`
  }

  const submit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    try {
      await sendLead(form, v.id)
      goal('form_submit', { variant: v.id })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="kf-form kf-form-done" role="status">
        <Check size={28} />
        <h4>You’re on the list</h4>
        <p>Thanks, {form.name.trim().split(/\s+/)[0]}. We’ll email you at <b>{form.email}</b> within one business day to set up your site. Your ${PRICE}/mo founding price is locked.</p>
      </div>
    )
  }

  return (
    <form className="kf-form" onSubmit={submit} onFocus={start}>
      <label>Full name<input required maxLength={200} value={form.name} onChange={set('name')} placeholder="Sarah Mitchell" autoComplete="name" /></label>
      <label>Work email<input required type="email" maxLength={320} value={form.email} onChange={set('email')} placeholder="sarah@yourbrokerage.com" autoComplete="email" /></label>
      <label>Your market<input required maxLength={200} value={form.market} onChange={set('market')} placeholder="Miami, FL" /></label>
      <label>How do you send homes to buyers today? <em>(optional)</em><input maxLength={500} value={form.tool} onChange={set('tool')} placeholder="Zillow links, MLS emails, PDFs…" /></label>
      {/* honeypot: hidden from people; bots fill it in and the backend drops the request */}
      <label className="kf-hp" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></label>
      <button className="kf-btn kf-btn-gold" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : <>Reserve my spot <ArrowRight size={18} /></>}
      </button>
      {status === 'error' && (
        <p className="kf-form-error" role="alert">
          Couldn’t send that — please try again, or <a href={mailto()}>email us your details</a>.
        </p>
      )}
      <p className="kf-form-note"><ShieldCheck size={14} /> Free to reserve. Billed only when your site is live.</p>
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
    const stopViews = trackSectionViews(['demo', 'showings', 'funnel', 'pricing'], { variant: v.id })
    const prev = document.body.style.background
    document.body.style.background = getComputedStyle(document.querySelector('.kf')).getPropertyValue('--bg')
    return () => { stopViews(); document.body.style.background = prev }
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
            <a href="#showings">Showings</a>
            <a href="#funnel">Your numbers</a>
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

        {/* SHOWINGS */}
        <section className="kf-section kf-dark" id="showings">
          <div className="kf-wrap">
            <Head s={v.showings} />
            <Showings v={v} />
            <ol className="kf-book-steps">
              {sharedCopy.showingSteps.map(([Icon, b, t], i) => (
                <li key={b} data-reveal style={{ '--d': `${i * 60}ms` }}><Icon size={20} strokeWidth={1.6} /><b>{b}</b><span>{t}</span></li>
              ))}
            </ol>
          </div>
        </section>

        {/* FUNNEL */}
        <section className="kf-section" id="funnel">
          <div className="kf-wrap">
            <Head s={v.funnel} />
            <Funnel v={v} />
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
              <div className="kf-price"><span>$</span>{PRICE}<small>/month</small></div>
              <p className="kf-price-sub">One plan. Everything included. Less than one lunch with a client.</p>
              <ul>
                {['Your own website for every home', 'Unlimited homes & links', 'See who opened what, and when', 'Phone alerts when buyers come back', 'Buyers book showings, synced to Google Calendar', 'Sales & rental funnel with conversion at every step', 'Your brand only — zero trace of us', 'Nothing to learn, cancel anytime'].map((f) => <li key={f}><Check size={16} /> {f}</li>)}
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
            <Head s={{ title: 'Good questions', em: 'agents ask.' }} left />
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
