# 🚀 OndernemersHub — Landing Page

Het alles-in-één platform voor Nederlandse ZZP'ers en MKB'ers.

## 🏃 Lokaal draaien

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 🚀 Deployen naar Vercel (gratis)

### Via GitHub (aanbevolen)

1. Maak een GitHub repo aan, bijv. `ondernemershub-landing`
2. Push de code:
```bash
git init
git add .
git commit -m "OndernemersHub landing page"
git branch -M main
git remote add origin https://github.com/JOUW-USERNAME/ondernemershub-landing.git
git push -u origin main
```
3. Ga naar vercel.com → log in met GitHub
4. Klik "Add New Project" → selecteer je repo
5. Klik "Deploy" — Vercel detecteert Vite automatisch
6. Live op `ondernemershub-landing.vercel.app`

### Via Vercel CLI (snelste)

```bash
npm install -g vercel
vercel login
vercel
```

Binnen 60 seconden live.

## 🌐 Eigen domein koppelen

1. Registreer `ondernemershub.nl` bij TransIP (€9,99/jaar)
2. In Vercel → Settings → Domains → Add `ondernemershub.nl`
3. DNS bij registrar: CNAME → `cname.vercel-dns.com`
4. SSL wordt automatisch geregeld

## 📧 Waitlist toevoegen

Vervang de CTA buttons met een email form via:
- Mailchimp (gratis tot 500 contacten)
- Tally.so (gratis, mooi design)
- Google Forms (gratis, simpelst)

## 📊 Analytics

Voeg Google Analytics of Plausible (privacy-friendly) toe in index.html.

## 🔧 Aanpassen

- Kleuren → `T` object bovenin App.jsx
- Pricing → `PRICING` array
- Testimonials → `TESTIMONIALS` array
- Contact → footer sectie

## 📁 Structuur

```
├── index.html          # SEO, OG tags, favicon
├── vercel.json         # SPA routing + security headers
├── src/
│   ├── main.jsx        # Entry point
│   └── App.jsx         # Complete landing page
└── README.md
```
