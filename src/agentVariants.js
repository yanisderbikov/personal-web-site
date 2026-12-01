import {
  Bell, BellRing, Building2, CalendarCheck, CalendarPlus, Clock, MousePointerClick, Crown, Download, Eye, EyeOff, FileSignature,
  Flame, Gem, Globe, Hourglass, Image, Link2, MessageCircle, Palette, Phone, Share2, ShieldCheck,
  Smartphone, Sparkles, Timer, UserX, Zap,
} from 'lucide-react'

// Four positioning variants of the same product. None of them uses the word "CRM":
// the product is described as "your own listing website that tells you who's interested".

const shared = {
  whiteLabel: (name) => [
    [Globe, 'Your own web address'], [Palette, 'Your logo, colors & photo'], [EyeOff, `No “${name}” anywhere`],
    [Phone, 'Your number on every page'], [Download, 'Download your client list anytime'], [ShieldCheck, 'Leaves with you, not your brokerage'],
  ],
  compare: (price) => [
    ['Only your contact info on the page', 0, 1, 2],
    ['Your own web address', 0, 0, 2],
    ['Shows your other homes, not competitors’', 0, 1, 2],
    ['Tells you who opened what — and when', 0, 1, 2],
    ['Buyers book showings in your free times', 0, 1, 2],
    ['Stays yours if you switch brokerages', 0, 0, 2],
    ['Time to set up', 'Instant', 'Weeks', '10 minutes'],
    ['Cost', 'Free (you pay in clients)', 'Varies', `$${price}/mo`],
  ],
  notSoftware: (name) => [
    `Is this another complicated program I have to learn?`,
    `No. There is nothing to fill in and nothing to set up. You send links like you do today — ${name} builds your list of interested buyers on its own and tells you on your phone who to call.`,
  ],
  showingSteps: [
    [CalendarPlus, 'You mark your free times', 'or we read them from your Google Calendar.'],
    [MousePointerClick, 'The buyer picks one', 'right on the home’s page. No calls, no texts.'],
    [BellRing, 'You both get a notification', 'with the home, the address and the time.'],
    [CalendarCheck, 'It’s in both calendars', 'your Google Calendar and the buyer’s.'],
    [ShieldCheck, 'No overlaps', 'once a time is booked, nobody else can take it.'],
  ],
  faqs: (name, price) => [
    ['Will my clients ever see your brand?', `No. Pages live on your web address and carry your name, photo, colors and phone number. No “powered by”, no app to download, no login for your clients.`],
    ['Do I need my own website address?', 'Use one you already own — we connect it — or we help you get one like homes.yourname.com during setup.'],
    ['Can I share homes that aren’t my listings?', 'Yes — present any home you’re working on with a buyer. We help you stay within your MLS display rules.'],
    ['When do I pay?', `Reserving a spot is free. You pay $${price}/month only once your site is live, and you can cancel anytime.`],
    ['Does it work with my calendar?', 'Yes — with Google Calendar. Times you’re busy there are blocked automatically, and every booked showing lands in it with the home, the address and the buyer’s contact. Buyers get a regular calendar invite.'],
    ['What if two buyers want the same time?', 'Only one gets it. The moment a time is booked it disappears for every other buyer, so you’re never double-booked.'],
    ['Does it work for rentals?', 'Yes. Switch your funnel to rentals and it tracks inquiries, showings, applications and deposits instead of offers and earnest money. You can rename, add or remove any stage.'],
    ['What if I switch brokerages?', 'Nothing changes for your clients. The address, the pages and your client history are yours, not your brokerage’s.'],
  ],
}

export const variants = {
  /* ---------------- 1. KEYFOLIO — keep the client yours ---------------- */
  keyfolio: {
    id: 'keyfolio', name: 'Keyfolio', theme: 't-gold',
    metaTitle: 'Keyfolio — Your own listing website that keeps buyers yours',
    metaDesc: 'Send every home from your own website. No portal ads, no competing agents — and your phone tells you who looked. $50/month.',
    h1: ['Send a link that keeps the client ', 'yours.'],
    lede: 'Every home you share opens on **your own website** — your photo, your homes, your number. No portal ads. No competing agents. And your phone tells you who looked, what they loved, and when to call.',
    cta: 'Claim a founding spot', proof: ['Buyers book showings themselves', 'Live in 10 minutes', 'Nothing to learn', 'Cancel anytime'],
    pains: {
      title: 'You find the home.', em: 'Someone else gets the client.',
      text: 'Agents don’t lose buyers because they’re bad at their job. They lose them in the gap between sending a link and making the next call.',
      items: [
        [UserX, 'You send a Zillow link. They meet other agents.', 'Portal pages are built to sell buyers to agents. Your client taps “Contact agent” — and it isn’t you.'],
        [EyeOff, 'You have no idea if they even opened it.', 'Sent five homes on Tuesday. Silence. Did they look? Which one did they love? You’re guessing when to call.'],
        [Clock, 'A buyer went quiet months ago.', 'They’re back browsing tonight — on someone else’s site. Nobody tells you they’re ready again.'],
        [Building2, 'Your website belongs to your brokerage.', 'Switch brokerages and your web address, your pages and your reviews stay behind.'],
        [FileSignature, 'Buyers now sign before they tour.', 'Since the 2024 NAR settlement, buyer agreements come first. Your first impression has to earn the signature.'],
        [Sparkles, 'Premium service. Generic wrapper.', 'You sell beautiful homes through clunky MLS emails. Clients judge the wrapper first.'],
      ],
    },
    leak: {
      title: 'Same home. Same client.', em: 'Two very different endings.',
      bad: ['You send a portal link', ['Client opens a portal page', 'Sees “Contact agent” — three other faces', '“Similar homes” from other brokers', 'Taps the fastest responder'], 'Client lost. You never knew they looked.'],
      good: ['You send your Keyfolio link', ['Client opens homes.yourname.com', 'Sees only you — your photo, your number', 'Browses your other homes', 'Your phone: “Viewing now · 3rd visit”'], 'You call first. The client stays yours.'],
      meters: [
        ['Other agents on the page', 'Portal: 3+', 'Keyfolio: 0', 100, 0],
        ['Your homes shown next', 'Portal: none', 'Keyfolio: all of them', 6, 100],
        ['What you know after sending', 'Portal: nothing', 'Keyfolio: every view & save', 4, 100],
        ['Name your client remembers', 'Portal: the portal', 'Keyfolio: yours', 10, 100],
      ],
    },
    demo: { title: 'This is what your client sees.', em: 'And this is what you see.', text: 'Photos, location, your personal note and your other homes — in one link on your own website. Every click shows up on your phone.' },
    showings: { title: 'Buyers book showings themselves.', em: 'No back-and-forth. No overlaps.', text: 'Mark the times you’re free. Your buyer picks one right on the home’s page. You both get a notification, the showing lands in your Google Calendar and in theirs — and a taken time disappears for everyone else.' },
    funnel: { title: 'Every client, every step.', em: 'See exactly where deals stall.', text: 'Sales or rentals — every step is counted for you: who opened your homes, who booked, who actually showed up, who put down a deposit. Conversion between each step, and which source brings deals, not just clicks.' },
    leads: {
      title: 'You just send links.', em: 'It tells you who to call.',
      text: 'No software to learn, no contacts to type in. Everyone who opens your link shows up on your phone as a card — with the homes they looked at and how interested they are.',
      ticks: [
        [Eye, 'Who looked at what', 'every home, every return visit.'],
        [Bell, 'Wake-up alerts', '“Mathias opened your link again after 6 months.”'],
        [Flame, 'Interest score', 'so you call the 84 before the 40.'],
        [Phone, 'One tap to call or text', 'straight from the card.'],
      ],
    },
    steps: { title: 'Live tonight.', em: 'Not next quarter.' },
    wl: { title: 'Your brand.', em: 'Zero trace of us.', text: 'Your clients will never see the word Keyfolio. Not in the address, not on the page, not in a message.' },
    final: ['Stop sending clients', 'to someone else’s website.'],
  },

  /* ---------------- 2. HOMESIGNAL — know when to call ---------------- */
  homesignal: {
    id: 'homesignal', name: 'HomeSignal', theme: 't-navy',
    metaTitle: 'HomeSignal — Know the moment a buyer is ready',
    metaDesc: 'Send homes from your own website and get a ping when buyers open, return or save them. Call at the right moment. $50/month.',
    h1: ['Know the moment a buyer is ', 'ready.'],
    lede: 'Send homes from **your own website**. When a buyer opens one, comes back for a third look, or saves it — your phone buzzes. Call while they’re still looking, not a week later.',
    cta: 'Get early access', proof: ['Buyers book showings themselves', 'Works with the texts you already send', 'No app for your clients', 'Cancel anytime'],
    pains: {
      title: 'Most deals aren’t lost.', em: 'They’re called too late.',
      text: 'You send homes, then you wait. Call too early and you’re pushy. Call too late and they’ve toured with someone else.',
      items: [
        [EyeOff, 'You send a link into the void.', 'No reply. Did they open it? Did they hate it? Did they forward it to their spouse? You have no idea.'],
        [Hourglass, 'You follow up on a schedule, not a signal.', '“Just checking in” every Friday. Buyers ignore it — because it isn’t about what they’re looking at right now.'],
        [Clock, 'Old buyers wake up silently.', 'Someone from last spring is back browsing tonight. Without a signal, you find out when they’ve already signed elsewhere.'],
        [UserX, 'Portals ping other agents first.', 'When your buyer gets serious on a portal, the portal sends them to whoever pays — not you.'],
        [Timer, 'Speed wins the buyer.', 'Buyers tend to go with the agent who answers first. Seconds matter more than scripts.'],
        [FileSignature, 'Buyers now sign before they tour.', 'Since the 2024 NAR settlement, you need the conversation earlier. You need to know when it’s welcome.'],
      ],
    },
    leak: {
      title: 'Same buyer. Same homes.', em: 'Different timing.',
      bad: ['Without HomeSignal', ['You text three homes on Tuesday', 'Silence until Friday', 'You send “just checking in”', 'They toured with another agent Thursday'], 'You found out too late.'],
      good: ['With HomeSignal', ['You text three homes on Tuesday', 'Wed 9:14pm: “Opened The Bayview — 3rd visit”', 'You text: “Want to see it tomorrow?”', 'Showing booked Thursday'], 'You called at the right moment.'],
      meters: [
        ['When you hear they’re interested', 'Without: after they decide', 'With: the same minute', 15, 100],
        ['Follow-ups that feel pushy', 'Without: most of them', 'With: almost none', 80, 10],
        ['Old buyers you notice coming back', 'Without: none', 'With: every one', 4, 100],
        ['Time spent guessing who to call', 'Without: hours a week', 'With: none', 90, 5],
      ],
    },
    demo: { title: 'Click a home.', em: 'Watch the agent’s phone light up.', text: 'This is a real link from a sample agent. Look around, save a home, ask for a showing — every action appears on the right.' },
    showings: { title: 'Ready to see it?', em: 'They book it on the spot.', text: 'The moment a buyer gets serious, they pick one of your free times — no “when works for you?” texts. You both get a ping, it’s in your Google Calendar, and two buyers can never land on the same hour.' },
    funnel: { title: 'From first click to deposit,', em: 'measured on its own.', text: 'Sales or rentals — every step is counted for you: who opened your homes, who booked, who actually showed up, who put down a deposit. Conversion between each step, and which source brings deals, not just clicks.' },
    leads: {
      title: 'Not a program.', em: 'A tap on the shoulder.',
      text: 'You don’t type anything into anything. HomeSignal quietly watches the links you send and tells you three things: who’s looking, what they love, and who to call first today.',
      ticks: [
        [BellRing, 'Viewing now', 'see who’s on your page right this minute.'],
        [Bell, 'They’re back', 'alerts when a quiet buyer returns — even after months.'],
        [Flame, 'Hot first', 'buyers ranked by how interested they are.'],
        [MessageCircle, 'One tap to text', 'with the home they just looked at.'],
      ],
    },
    steps: { title: 'Set up in 10 minutes.', em: 'Pings from day one.' },
    wl: { title: 'They see you.', em: 'Never us.', text: 'Your buyers see your website, your name and your number. The alerts are only on your phone.' },
    final: ['Stop guessing when to call.', 'Let the buyer tell you.'],
  },

  /* ---------------- 3. ESTATECARD — look like a top agent ---------------- */
  estatecard: {
    id: 'estatecard', name: 'Estatecard', theme: 't-noir',
    metaTitle: 'Estatecard — A luxury website for every home you show',
    metaDesc: 'Magazine-style pages for every home, on your own web address, with your name on top. Look like a top-1% agent. $50/month.',
    h1: ['Present every home like a ', 'top-1% agent.'],
    lede: 'A **magazine-style page** for each home you show — on your own web address, with your name and photo on top. Clients remember you, not the portal. Ready in ten minutes, not ten weeks.',
    cta: 'Reserve my Estatecard', proof: ['Buyers book showings themselves', 'No designer needed', 'Looks perfect on phones', 'Cancel anytime'],
    pains: {
      title: 'You sell premium homes.', em: 'Your links look like classifieds.',
      text: 'Buyers at this level judge the agent by the experience. Today that experience is a portal page full of ads.',
      items: [
        [Sparkles, 'MLS emails look like 2009.', 'Grey tables, tiny photos, login screens. Not how a $3M home should arrive on a buyer’s phone.'],
        [UserX, 'Portal pages promote other agents.', 'Your carefully chosen home sits next to “Contact agent” buttons with someone else’s face.'],
        [Gem, 'Custom websites cost a fortune.', 'A designer and a developer, weeks of back-and-forth, and a monthly retainer just to add a new home.'],
        [Building2, 'Your brokerage owns your brand online.', 'Switch firms and your website, address and reputation stay with them.'],
        [Image, 'Every home needs its own page.', 'Making a single-property website for each listing by hand doesn’t scale past two a month.'],
        [FileSignature, 'Buyers now choose the agent first.', 'Since the 2024 NAR settlement, buyers sign with you before touring. Presentation is your pitch.'],
      ],
    },
    leak: {
      title: 'The same $4.8M home.', em: 'Two very different agents.',
      bad: ['Sent as a portal link', ['Banner ads and mortgage offers', 'Three other agents’ photos', '“Similar homes” from competitors', 'Your name? Nowhere.'], 'The buyer remembers the portal.'],
      good: ['Sent as your Estatecard', ['Full-screen photos, your note', 'Your name, photo and number on top', 'Only your other homes below', 'On homes.yourname.com'], 'The buyer remembers you.'],
      meters: [
        ['Your name on the page', 'Portal: hidden', 'Estatecard: on top', 8, 100],
        ['Distractions & ads', 'Portal: everywhere', 'Estatecard: none', 100, 0],
        ['Time to make a home page', 'Custom site: weeks', 'Estatecard: minutes', 100, 8],
        ['Looks on a phone', 'MLS email: cramped', 'Estatecard: magazine', 20, 100],
      ],
    },
    demo: { title: 'This is what lands', em: 'on your buyer’s phone.', text: 'Full-screen photos, the neighborhood map, your personal note and your other homes. Click around — the agent’s view is on the right.' },
    showings: { title: 'Private showings,', em: 'booked in two taps.', text: 'Your buyer chooses a time you’ve set aside — right on the home’s page. A confirmation for them, a notification for you, the showing in your Google Calendar. Never two clients at the same door.' },
    funnel: { title: 'Know your numbers', em: 'like a top-1% team.', text: 'Sales or rentals — every step is counted for you: who opened your homes, who booked, who actually showed up, who put down a deposit. Conversion between each step, and which source brings deals, not just clicks.' },
    leads: {
      title: 'Beautiful outside.', em: 'Quietly smart inside.',
      text: 'Nothing to manage. When someone opens your page, you get a simple card on your phone: who it is, which homes they looked at, and whether now is a good time to call.',
      ticks: [
        [Eye, 'Who opened your page', 'and which homes caught their eye.'],
        [Bell, 'Return-visit alerts', 'when a buyer comes back for another look.'],
        [Crown, 'Your VIPs on top', 'the most interested buyers first.'],
        [Phone, 'Call or text in one tap', 'right from the card.'],
      ],
    },
    steps: { title: 'Luxury presentation.', em: 'Zero design work.' },
    wl: { title: 'Your name on the door.', em: 'Ours nowhere.', text: 'Estatecard never appears in the address, the page or the footer. It looks like you hired a design studio.' },
    final: ['Make every home', 'look like your best listing.'],
  },

  /* ---------------- 4. LINKHAUS — one link instead of twenty ---------------- */
  linkhaus: {
    id: 'linkhaus', name: 'Linkhaus', theme: 't-sage',
    metaTitle: 'Linkhaus — Send every home in one beautiful link',
    metaDesc: 'Replace Zillow links, PDFs and screenshots with one link from your own website. Photos, map, price and your notes. $50/month.',
    h1: ['Stop sending Zillow links. Send ', 'yours.'],
    lede: 'Photos, map, price and your notes — in **one link your buyer scrolls on their phone**. No apps, no logins, no portal ads. Takes 30 seconds, and your phone tells you which homes they opened.',
    cta: 'Get my link', proof: ['Buyers book showings themselves', '30 seconds per home', 'No app, no login for clients', 'Cancel anytime'],
    pains: {
      title: 'Five apps, twenty links,', em: 'one confused buyer.',
      text: 'Screenshots in iMessage, PDFs in email, Zillow links in WhatsApp. Buyers lose track — and so do you.',
      items: [
        [Link2, 'Twenty links in a text thread.', 'Buyers scroll up looking for “the one with the pool”. Half the links are already off-market.'],
        [UserX, 'Every Zillow link is an ad for other agents.', 'You do the work of finding the home. The portal shows your buyer someone else to contact.'],
        [Smartphone, 'MLS emails break on phones.', 'Tiny photos, login walls, “view in browser”. Your buyer gives up after the first one.'],
        [EyeOff, 'You can’t tell what they opened.', 'Did they look at all five? Only the cheapest? You’re left guessing.'],
        [Clock, 'Making it look good takes forever.', 'Canva flyers and PDFs for every home eat evenings you don’t have.'],
        [Building2, 'Nothing is in one place.', 'Your homes live in the MLS, your photos in Dropbox, your notes in your head.'],
      ],
    },
    leak: {
      title: 'Sent the old way.', em: 'Sent the Linkhaus way.',
      bad: ['Old way', ['3 Zillow links, 1 PDF, 1 screenshot', 'Ads and other agents on each', 'Buyer loses track by Thursday', 'You don’t know what they opened'], 'Messy for them. Blind for you.'],
      good: ['Linkhaus', ['One link: homes.yourname.com', 'All five homes, swipe between them', 'Map, photos, your notes on each', 'Your phone: “Opened 3 of 5”'], 'Simple for them. Clear for you.'],
      meters: [
        ['Links your buyer has to keep track of', 'Old way: 5+', 'Linkhaus: 1', 100, 20],
        ['Time to share a home', 'PDF/flyer: 20 min', 'Linkhaus: 30 sec', 100, 4],
        ['Other agents shown', 'Portal links: 3+', 'Linkhaus: 0', 100, 0],
        ['Know what they opened', 'Old way: no', 'Linkhaus: yes', 4, 100],
      ],
    },
    demo: { title: 'One link.', em: 'Every home inside.', text: 'Tap through the homes below like your buyer would — photos, map, notes. The panel on the right is what the agent sees.' },
    showings: { title: 'No more “does 3pm work?”', em: 'They pick. It’s in both calendars.', text: 'Every home in your link has a “Book a showing” button with your free times. The buyer taps one, you both get a notification, it shows up in your Google Calendar — and nobody else can book the same time.' },
    funnel: { title: 'One link in.', em: 'Your whole funnel out.', text: 'Sales or rentals — every step is counted for you: who opened your homes, who booked, who actually showed up, who put down a deposit. Conversion between each step, and which source brings deals, not just clicks.' },
    leads: {
      title: 'No spreadsheets.', em: 'No new program to learn.',
      text: 'Linkhaus keeps a simple list of everyone you sent homes to and what they opened. You don’t type anything — it fills itself in from your links.',
      ticks: [
        [Eye, 'Opened 3 of 5', 'see exactly which homes they clicked.'],
        [Bell, 'Came back', 'a ping when they look again.'],
        [Flame, 'Most interested first', 'so you know who to text today.'],
        [Share2, 'Works where you text', 'iMessage, WhatsApp, email, Instagram.'],
      ],
    },
    steps: { title: 'Add a home in 30 seconds.', em: 'Share it in one.' },
    wl: { title: 'Your address.', em: 'Your name. Not ours.', text: 'Buyers see homes.yourname.com — never Linkhaus.' },
    final: ['One link.', 'Every home. All yours.'],
  },
}

export const variantSteps = [
  [Globe, 'Pick your web address', 'Use homes.yourname.com or any address you own. We do the technical part.'],
  [Sparkles, 'Add your homes', 'Upload photos and the address. We write the description — you add a personal note.'],
  [Share2, 'Send one link', 'Text it, email it, put it in your Instagram bio or on the yard sign.'],
  [Zap, 'Call at the right time', 'Your phone tells you when someone looks, saves or comes back.'],
]

export const sharedCopy = shared
export const PRICE = 50
