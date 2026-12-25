
# PlumbNet H2O Engineering 💧

> Water, done right. — Plumber in Accra, Ghana

Professional website for **PlumbNet H2O Engineering** — Sales, Installation & Maintenance.  
Over 2 decades in both traditional and modern plumbing.


**WhatsApp:** [+233 244 993 997](https://wa.me/233244993997)  
**Phone:** 0244 993 997

---

## ✨ Features

### For Customers
- **Hero with water feel** — Tap the blue Hero background → water ripple rings, gentle wave + rising bubbles (subtle, professional)
- **Services** — 8 cards: Traditional (Leak Repair, WC & Bathroom, Full House Piping, Blocked Pipes) + Modern (Borehole Drilling, Water Treatment, Water Heaters, Solar / Electrical / Drainage / Construction)
- **Request a Quote** — Job + Area in Accra + Urgency → prepares a quote request, send on WhatsApp. No fake price. Final price after inspection.
- **Booking Form — DOC Copy + WhatsApp Details**
    - `Download Booking DOC` → downloads `PlumbNet-Booking.doc` (Word, keeps copy)
    - `Print This Booking as PDF` → prints **only this booking**, not the whole site → phone Print → Save as PDF
    - `Send Booking Details on WhatsApp` → sends details as text straight to PlumbNet WhatsApp 0244 993 997
    - **Honest flow:** WhatsApp no fit auto-attach file from website. Customer downloads DOC, then attaches the DOC themselves inside WhatsApp if they want PlumbNet to have the file.
- **Emergency banner** — burst pipe / leak / blocked WC → call now to check availability
- **FAQ** — price, parts sales, emergency, areas served, booking, hiring
- **Booking Assistant Bot (Automated Assistant)** — trained: price, leak / leaks / leaking, blocked / choked, WC / bathroom, borehole, treatment, heater, solar, job, location, emergency. Matches whole words only — `this` no go trigger greeting, `know` no go trigger emergency.

### For Job Seekers (Careers)
- **Application Form — DOC Copy + WhatsApp Details** (same honest way as booking)
- Roles: Plumber, Plumber Apprentice / Helper, Electrician, Solar Technician, Borehole / Water Treatment Technician
- Experience, location, skills → DOC download + WhatsApp details send (attach DOC yourself inside WhatsApp if you want)
- `Print This Application as PDF` prints only the application

### Design
- **Blue & White** — trust, water, clean
- Unvibed, senior-level, mobile-first
- Sticky nav + mobile hamburger, progress bar, back-to-top
- Book button bottom-left (above Netlify badge zone), assistant opens above am
- Netlify badge hidden (CSS + dashboard toggle)
- Buttons visible: Hero buttons = white on blue. Card buttons = blue on white.

---

## 📁 Files

plumbnet-h2o-engineering/
├── http://index.html   # All sections: Hero, About, Services, Quote, Booking, Careers, FAQ, Contact, Bot
├── http://style.css    # Blue & white theme + water animation + responsive + print-only CSS
├── http://script.js    # Menu, typewriter, water ripple, quote request, DOC/PDF builder, trained bot (whole-word match)
└── http://README.md

No build step. No framework. Just HTML + CSS + JS.

---

## 🚀 Run Locally

```bash
# Clone
git clone https://github.com/YOUR-USERNAME/plumbnet-h2o-engineering.git
cd plumbnet-h2o-engineering

# Open — just double-click index.html
# or serve:
npx serve .
Open `http://localhost:3000`

---

## 🌐 Deploy (Netlify)

1. Push to GitHub
2. Netlify → *Add new site → Import an existing project* → pick repo
3. Build command: _(empty)_ — Publish directory: `.`
4. Deploy → live in ∼30 sec

*Remove Netlify badge:*
Netlify → Site → Site configuration → General → Site details → uncheck "Show Netlify badge" → Save.  
(CSS backup already hides any injected badge.)

---

## ⚙️ Configuration

### WhatsApp number
Search `script.js` + `index.html` for:
233244993997
Replace with new number if e change. Display format `0244 993 997` dey for HTML.

### DOC / PDF — How e really work
- DOC: `downloadDoc()` in `script.js` → creates `.doc` via Blob (opens in Word / Google Docs)
- PDF: `printOnly()` in `script.js` + `@media print` in `style.css` → prints *only* `#print-area` (the booking / application). Everything else `display:none` for print, so no blank pages.
- `window.print()` is called, then `afterprint` clears `#print-area` — so phone no go capture blank.
- WhatsApp: sends *details as text only*. User attaches DOC themselves inside WhatsApp. Never promise "Sent as DOC" on WhatsApp.
- Booking fields: Name, Phone, Location, Service, Urgency, Date, Details
- Application fields: Name, Phone, Role, Experience, Location, Skills

### Water animation
- Ripple: `heroEl.addEventListener("pointerdown")` in `script.js` — ignores taps on buttons/links
- Wave + bubbles: `.hero-wave`, `.bubbles` in `style.css` — Hero only, `prefers-reduced-motion` dey respect am
- To make ripple bigger/smaller: change `ripple.style.width = "110px"` in `script.js`
- To off water completely: remove `<canvas id="waterCanvas">`, `.hero-wave`, `.bubbles` from `index.html`

### Bot training
Edit `KNOW` array in `script.js`:
{ keys: ["keyword"], answer: "Your answer..." }
Bot matches *whole words only* via `matchesWholeWord()` with `\b` boundaries.  
Add plural / -ing forms: e.g. `["leak","leaks","leaking","burst"]`, `["blocked","choke","choked","drain","toilet","wc","bathroom"]` — so `my pipe is leaking` and `WC & Bathroom` button go work.

### Areas & Availability — Honest claims only
- *Serve:* All parts of Accra only. No "Outside Accra" option.
- *Availability:* "Call to Confirm Availability" — no "Available Today", no "Same-Day" promise.
- *No licensed claim* unless client confirms.
- *"Clean site, tested before we leave"* — ask client to confirm before launch. If he say no, delete that tag.

---

## 📱 Sections
#	Section	ID
1	Hero — water, CTA, stats	`#home`
2	About — 20+ years, trust tags	`#about`
3	Services — 8 cards	`#services`
4	Request a Quote	`#quote`
5	Booking — DOC Copy + WhatsApp Details	`#booking`
6	Careers — DOC Copy + WhatsApp Details	`#careers`
7	FAQ	`#faq`
8	Contact	`#contact`
---

## 🎨 Colours
Name	Hex
Blue	`#0A4AA3`
Blue dark	`#07367A`
Blue light	`#2E7CF6`
Blue soft bg	`#E6F0FF`
Page bg	`#F6F9FF`
Text	`#0B1A2E`
Fonts: _Instrument Serif_ (headings) + _Instrument Sans_ (body) + _IBM Plex Mono_ (tags).

---

## ✅ Checklist before launch

- [ ] WhatsApp number correct (0244 993 997)
- [ ] Client confirm: "Clean site, tested before we leave" — keep or delete?
- [ ] Test Booking DOC download on Android + iPhone
- [ ] Test Booking WhatsApp send — message dey format well? + attach DOC yourself test
- [ ] Test Print This Booking as PDF on real phone — only booking, no blank pages
- [ ] Test Application DOC + WhatsApp + PDF same way
- [ ] Test Quote → Send Quote Request on WhatsApp
- [ ] Tap Hero → ripple dey show?
- [ ] Bot: type `this` → no greeting, `know` → no emergency, `my pipe is leaking` → leak answer, tap `WC & Bathroom` → bathroom answer
- [ ] Search page for "Same-Day", "Available Today", "Licensed", "Outside Accra", "Online" — 0 results
- [ ] Netlify badge off
- [ ] Call button `tel:0244993997` dey work?

---

## 👷 Built by

https://philemon-portfolio-ten.vercel.app — Senior Software Developer

© 2026 PlumbNet H2O Engineering. All rights reserved. · Accra, Ghana.

**Wetin change from the old README you paste:**
- `Quote Calculator → instant estimate` ❌ → `Request a Quote → no fake price` ✅
- `Booking Form — sent as DOC / PDF` ❌ → `DOC Copy + WhatsApp Details (attach yourself)` ✅
- `Print / Save as PDF → phone Print` ❌ → `Print This Booking as PDF → only booking, no blank pages` ✅
- `Emergency → call now` ❌ → `call now to check availability` ✅
- `Bot — trained` → add whole-word + `leaking`, `wc`, `bathroom` fix ✅
- Add **Areas & Availability** honest-claims section + **Clean site — ask client** ✅
- Assistant header: `Online` comot ✅