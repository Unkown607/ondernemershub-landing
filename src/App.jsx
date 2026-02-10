import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════════════════
// DESIGN TOKENS
// ═══════════════════════════════════════════════════════════════════
const T = {
  brand: "#1B4F72", brandLight: "#2E86C1", brandBg: "#EBF5FB",
  dark: "#0B1D2E", darkMid: "#162D44",
  green: "#27AE60", greenLight: "#2ECC71",
  orange: "#E67E22", purple: "#8E44AD", teal: "#16A085", red: "#C0392B",
  text: "#0B1D2E", textMid: "#5A6B7F", textLight: "#94A3B8",
  bg: "#FAFBFD", white: "#FFFFFF", border: "#E8ECF1",
};

const MODULES = [
  { icon: "📊", name: "Administratie", desc: "Facturen, boekhouding, BTW-aangifte, bonnen scanner met AI, bankkoppeling, rapportages. Alles geautomatiseerd.", color: T.brand, features: ["AI bonnen scanner", "Automatische BTW", "ING/Bunq koppeling", "Winst & Verlies rapport"] },
  { icon: "⚖️", name: "Juridisch", desc: "Contracten, templates, Wet DBA scanner, GDPR toolkit, incasso, AI contract checker. Altijd compliant.", color: T.purple, features: ["15+ templates", "AI contract check", "Wet DBA scanner", "No cure no pay incasso"] },
  { icon: "📣", name: "Marketing & CRM", desc: "Website builder, CRM, email marketing, social media planner, reviews, AI content, SEO toolkit.", color: T.red, features: ["AI content generator", "Social media planner", "Email automation", "SEO score checker"] },
  { icon: "🛡️", name: "Verzekeringen", desc: "Polissenbeheer, vergelijker, AI advies, risicoscanner, AOV calculator, claims afhandeling.", color: T.teal, features: ["Premie vergelijker", "AI risico-advies", "AOV calculator", "Claims tracking"] },
  { icon: "🖥️", name: "ICT & Beheer", desc: "Hosting, domein, security scanner, software stack, support tickets. Je digitale basis op orde.", color: T.orange, features: ["Security scanner", "Uptime monitoring", "Software overzicht", "Support desk"] },
  { icon: "🎯", name: "Coaching & Groei", desc: "AI business coach, doelen tracker, mentor matching, leertrajecten. Groei als ondernemer.", color: T.purple, features: ["AI business coach", "Doelen & KPI tracker", "Mentor matching", "Leertrajecten"] },
];

const PRICING = [
  {
    name: "Starter", price: 29, period: "maand", desc: "Perfect om te starten",
    badge: null, popular: false, color: T.brandLight,
    features: ["1 module naar keuze", "Basis facturatie", "5 facturen/maand", "E-mail support", "1 gebruiker"],
    cta: "Start gratis proefperiode"
  },
  {
    name: "ZZP Compleet", price: 89, period: "maand", desc: "Alles wat je nodig hebt",
    badge: "POPULAIR", popular: true, color: T.brand,
    features: ["Alle 6 modules", "Onbeperkt facturen", "AI-powered features", "Bankkoppeling (PSD2)", "Prioriteit support", "1 gebruiker", "14 dagen gratis proberen"],
    cta: "Start gratis proefperiode"
  },
  {
    name: "MKB Pro", price: 179, period: "maand", desc: "Voor groeiende bedrijven",
    badge: null, popular: false, color: T.darkMid,
    features: ["Alles van ZZP Compleet", "Tot 5 gebruikers", "API-toegang", "Geavanceerde rapportages", "Dedicated accountmanager", "White-label opties", "Custom integraties"],
    cta: "Neem contact op"
  },
];

const TESTIMONIALS = [
  { name: "Lisa van Dijk", role: "Webdesigner, ZZP", avatar: "L", color: "#2E86C1", text: "Ik besteedde 8 uur per week aan administratie. Nu kost het me 30 minuten. De AI bonnen scanner is magisch — foto maken, klaar. Mijn boekhouder is ook blij.", rating: 5 },
  { name: "Erik Janssen", role: "IT Consultant, ZZP", avatar: "E", color: "#27AE60", text: "Eindelijk één plek voor alles. Contracten, facturen, BTW — het klinkt saai maar het bespaart me €3.000 per jaar aan boekhoudkosten. En de Wet DBA scanner geeft rust.", rating: 5 },
  { name: "Fatima El Amrani", role: "Marketing Bureau, MKB", avatar: "F", color: "#8E44AD", text: "De AI content generator bespaart ons team uren per week. LinkedIn posts, email campagnes, website teksten — de kwaliteit is verrassend goed. En de CRM is precies wat we nodig hadden.", rating: 5 },
  { name: "Tom de Boer", role: "Architect, ZZP", avatar: "T", color: "#E67E22", text: "Als creatief ondernemer had ik geen zin in administratie. OndernemersHub maakt het zo makkelijk dat ik het nu zelfs leuk vind. De rapporten geven me echt inzicht in mijn bedrijf.", rating: 4 },
];

const STATS = [
  { value: "5.000+", label: "Ondernemers" },
  { value: "€2.4M", label: "Facturen verstuurd" },
  { value: "12.000+", label: "Contracten gegenereerd" },
  { value: "8 uur", label: "Bespaard per week" },
];

const FAQ = [
  { q: "Is er een gratis proefperiode?", a: "Ja! Je kunt OndernemersHub 14 dagen gratis en vrijblijvend uitproberen. Geen creditcard nodig. Na de proefperiode kies je het plan dat bij je past." },
  { q: "Kan ik modules los afnemen?", a: "Ja, met het Starter plan kies je 1 module voor €29/maand. Maar de meeste ondernemers kiezen ZZP Compleet (€89/maand) omdat alle modules samenwerken — je CRM koppelt automatisch aan je facturatie, je contracten aan je klanten, etc." },
  { q: "Hoe werkt de bankkoppeling?", a: "Via PSD2 (Europese regelgeving) koppelen we veilig met ING, Rabobank, ABN AMRO en Bunq. Transacties worden automatisch ingelezen en door AI gematcht met je facturen. Je bank ziet OndernemersHub als een geautoriseerde partij." },
  { q: "Is mijn data veilig?", a: "Absoluut. We gebruiken bankgraad-encryptie (AES-256), servers staan in Nederlandse datacenters, dagelijkse backups, en we zijn AVG/GDPR compliant. Je data is en blijft van jou." },
  { q: "Kan mijn boekhouder meekijken?", a: "Ja! Met de Accountant Toegang feature geef je je boekhouder read-only toegang tot je administratie. Veel boekhouders geven korting als je OndernemersHub gebruikt omdat het hun werk makkelijker maakt." },
  { q: "Vervangt dit mijn boekhouder?", a: "Voor veel ZZP'ers wel. OndernemersHub automatiseert je volledige boekhouding inclusief BTW-aangifte. Voor complexere situaties (BV, personeel, internationaal) adviseren we om een boekhouder te houden — maar dan bespaart OndernemersHub jullie allebei veel tijd." },
];

const INTEGRATIONS = [
  { name: "ING", icon: "🏦" }, { name: "Rabobank", icon: "🏦" }, { name: "ABN AMRO", icon: "🏦" },
  { name: "Bunq", icon: "🏦" }, { name: "Mollie", icon: "💳" }, { name: "Google Workspace", icon: "📧" },
  { name: "LinkedIn", icon: "💼" }, { name: "Instagram", icon: "📷" }, { name: "Belastingdienst", icon: "🏛️" },
  { name: "KVK", icon: "📋" }, { name: "Slack", icon: "💬" }, { name: "Google Analytics", icon: "📈" },
];

// ═══════════════════════════════════════════════════════════════════
// COMPONENTS
// ═══════════════════════════════════════════════════════════════════
function AnimatedCounter({ target, suffix = "", prefix = "" }) {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    if (!visible) return;
    const num = parseFloat(target.replace(/[^0-9.]/g, ""));
    const dur = 1500; const steps = 40; const inc = num / steps;
    let cur = 0; const iv = setInterval(() => {
      cur += inc; if (cur >= num) { cur = num; clearInterval(iv); }
      setCount(cur);
    }, dur / steps);
    return () => clearInterval(iv);
  }, [visible, target]);
  const display = target.includes("+") ? `${prefix}${Math.round(count).toLocaleString("nl-NL")}+` :
    target.includes("M") ? `${prefix}${count.toFixed(1)}M` :
    `${prefix}${Math.round(count).toLocaleString("nl-NL")}${suffix}`;
  return <span ref={ref}>{display}</span>;
}

// ═══════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════
export default function App() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeModule, setActiveModule] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);
  const [billingToggle, setBillingToggle] = useState("jaar"); // maand or jaar

  return (
    <div style={{ fontFamily: `'DM Sans',system-ui,-apple-system,sans-serif`, color: T.text, background: T.bg, overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700;9..40,800&family=Instrument+Serif:ital@0;1&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}::selection{background:${T.brand};color:white}
        html{scroll-behavior:smooth}
        @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
        @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
        @keyframes pulse{0%,100%{opacity:.7}50%{opacity:1}}
        @keyframes slideDown{from{opacity:0;max-height:0}to{opacity:1;max-height:300px}}
        .fadeUp{animation:fadeUp .6s ease forwards;opacity:0}
        .fadeUp2{animation:fadeUp .6s .15s ease forwards;opacity:0}
        .fadeUp3{animation:fadeUp .6s .3s ease forwards;opacity:0}
        .float{animation:float 6s ease-in-out infinite}
        .btn{display:inline-flex;align-items:center;gap:8px;padding:13px 28px;border-radius:12px;font-weight:700;font-size:15px;cursor:pointer;transition:all .25s;border:none;text-decoration:none}
        .btn:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(27,79,114,.2)}
        .btn-primary{background:linear-gradient(135deg,${T.brand},${T.brandLight});color:white}
        .btn-outline{background:transparent;border:2px solid ${T.brand};color:${T.brand}}
        .btn-outline:hover{background:${T.brand};color:white}
        .btn-white{background:white;color:${T.brand};box-shadow:0 2px 12px rgba(0,0,0,.08)}
        .card-hover{transition:all .3s}
        .card-hover:hover{transform:translateY(-4px);box-shadow:0 12px 32px rgba(0,0,0,.08)}
        .section{padding:80px 24px;max-width:1140px;margin:0 auto}
        @media(max-width:768px){.section{padding:48px 16px}.hide-mob{display:none!important}}
      `}</style>

      {/* ── NAVBAR ──────────────────────────────── */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(250,251,253,.92)", backdropFilter: "blur(16px)", borderBottom: `1px solid ${T.border}` }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg,${T.brand},${T.brandLight})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "white", fontWeight: 800, fontSize: 17, fontFamily: "'Instrument Serif',Georgia,serif" }}>O</span>
            </div>
            <span style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: 20, color: T.brand, letterSpacing: -.3 }}>OndernemersHub</span>
          </div>
          <div className="hide-mob" style={{ display: "flex", alignItems: "center", gap: 28 }}>
            {["Modules", "Pricing", "Reviews", "FAQ"].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: 14, color: T.textMid, textDecoration: "none", fontWeight: 500, transition: "color .2s" }}
                onMouseOver={e => e.target.style.color = T.brand} onMouseOut={e => e.target.style.color = T.textMid}>{l}</a>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn btn-outline" style={{ padding: "8px 18px", fontSize: 13 }}>Inloggen</button>
            <button className="btn btn-primary" style={{ padding: "8px 18px", fontSize: 13 }}>Gratis proberen →</button>
          </div>
        </div>
      </nav>

      {/* ── HERO ────────────────────────────────── */}
      <section style={{ background: `linear-gradient(170deg, ${T.dark} 0%, ${T.darkMid} 50%, ${T.brand} 100%)`, color: "white", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -100, right: -100, width: 500, height: 500, borderRadius: "50%", background: "rgba(46,134,193,.1)" }} />
        <div style={{ position: "absolute", bottom: -80, left: -80, width: 400, height: 400, borderRadius: "50%", background: "rgba(39,174,96,.06)" }} />
        <div className="section" style={{ textAlign: "center", padding: "100px 24px 80px", position: "relative" }}>
          <div className="fadeUp" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 20, background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.15)", marginBottom: 24 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: T.greenLight, animation: "pulse 2s infinite" }} />
            <span style={{ fontSize: 13, fontWeight: 500, opacity: .9 }}>Nieuw: AI-powered boekhouding voor ZZP'ers</span>
          </div>
          <h1 className="fadeUp" style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: "clamp(36px, 5vw, 62px)", lineHeight: 1.1, fontWeight: 400, maxWidth: 800, margin: "0 auto 20px", letterSpacing: -.5 }}>
            Ondernemen wordt<br /><span style={{ fontStyle: "italic", background: "linear-gradient(90deg,#F1C40F,#E67E22,#E74C3C)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>moeiteloos</span>
          </h1>
          <p className="fadeUp2" style={{ fontSize: "clamp(16px, 2vw, 19px)", opacity: .8, maxWidth: 560, margin: "0 auto 36px", lineHeight: 1.65 }}>
            Administratie, juridisch, marketing, verzekeringen, ICT en coaching — alles in één platform. Gebouwd voor Nederlandse ZZP'ers en MKB'ers.
          </p>
          <div className="fadeUp3" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn btn-primary" style={{ fontSize: 16, padding: "15px 32px" }}>Start 14 dagen gratis →</button>
            <button className="btn" style={{ background: "rgba(255,255,255,.1)", color: "white", border: "1px solid rgba(255,255,255,.2)" }}>▶ Bekijk demo (2 min)</button>
          </div>
          <p className="fadeUp3" style={{ fontSize: 13, opacity: .5, marginTop: 16 }}>Geen creditcard nodig • Direct aan de slag • Altijd opzegbaar</p>

          {/* App preview */}
          <div className="fadeUp3" style={{ marginTop: 48, borderRadius: 16, overflow: "hidden", border: "1px solid rgba(255,255,255,.1)", boxShadow: "0 24px 80px rgba(0,0,0,.3)", maxWidth: 900, margin: "48px auto 0" }}>
            <div style={{ background: "rgba(255,255,255,.08)", padding: "8px 14px", display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF5F57" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FFBD2E" }} />
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28CA41" }} />
              <span style={{ marginLeft: 12, fontSize: 11, opacity: .5 }}>app.ondernemershub.nl</span>
            </div>
            <div style={{ background: `linear-gradient(135deg,${T.bg},white)`, padding: "24px 28px", minHeight: 260 }}>
              <div style={{ display: "flex", gap: 16 }}>
                {/* Mini sidebar */}
                <div style={{ width: 48, display: "flex", flexDirection: "column", gap: 8 }}>
                  {MODULES.map((m, i) => (
                    <div key={i} style={{ width: 36, height: 36, borderRadius: 8, background: i === 0 ? `${T.brand}15` : T.border + "66", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>{m.icon}</div>
                  ))}
                </div>
                {/* Content */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 14 }}>
                    {[
                      { l: "Omzet YTD", v: "€48.200", c: T.brand },
                      { l: "Openstaand", v: "€5.300", c: T.orange },
                      { l: "Klanten", v: "12", c: T.green },
                      { l: "Actiepunten", v: "3", c: T.red },
                    ].map((k, i) => (
                      <div key={i} style={{ background: "white", borderRadius: 8, padding: "10px 12px", border: `1px solid ${T.border}`, borderTop: `3px solid ${k.c}` }}>
                        <div style={{ fontSize: 9, color: T.textLight }}>{k.l}</div>
                        <div style={{ fontSize: 16, fontWeight: 700, color: T.text }}>{k.v}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 10 }}>
                    <div style={{ background: "white", borderRadius: 8, padding: 12, border: `1px solid ${T.border}`, height: 120 }}>
                      <div style={{ fontSize: 10, fontWeight: 600, color: T.textLight, marginBottom: 8 }}>Omzet & Winst</div>
                      <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 80 }}>
                        {[35, 42, 55, 48, 62, 70].map((h, i) => (
                          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
                            <div style={{ height: h, background: T.brand, borderRadius: 3, opacity: .8 }} />
                            <div style={{ height: h * .5, background: T.green, borderRadius: 3, opacity: .6 }} />
                          </div>
                        ))}
                      </div>
                    </div>
                    <div style={{ background: "white", borderRadius: 8, padding: 12, border: `1px solid ${T.border}` }}>
                      <div style={{ fontSize: 10, fontWeight: 600, color: T.textLight, marginBottom: 6 }}>Actiepunten</div>
                      {["BTW Q1 indienen", "Contract review", "Cyber verzekering"].map((a, i) => (
                        <div key={i} style={{ fontSize: 9, padding: "4px 0", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: 4 }}>
                          <span style={{ width: 5, height: 5, borderRadius: "50%", background: i === 0 ? T.red : i === 1 ? T.orange : T.red }} />{a}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ───────────────────────────── */}
      <section style={{ background: "white", borderBottom: `1px solid ${T.border}` }}>
        <div className="section" style={{ padding: "40px 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24, textAlign: "center" }}>
            {STATS.map((s, i) => (
              <div key={i}>
                <div style={{ fontSize: 32, fontWeight: 800, color: T.brand, marginBottom: 4 }}>
                  <AnimatedCounter target={s.value} prefix={s.value.includes("€") ? "€" : ""} />
                </div>
                <div style={{ fontSize: 14, color: T.textLight }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROBLEM/SOLUTION ────────────────────── */}
      <section style={{ background: "white" }}>
        <div className="section" style={{ textAlign: "center" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: T.brandLight, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Het probleem</div>
          <h2 style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: 36, color: T.text, maxWidth: 700, margin: "0 auto 16px" }}>
            Ondernemen is leuk. <span style={{ fontStyle: "italic", color: T.red }}>Administratie niet.</span>
          </h2>
          <p style={{ fontSize: 16, color: T.textMid, maxWidth: 600, margin: "0 auto 40px", lineHeight: 1.7 }}>
            De gemiddelde ZZP'er besteedt 8 uur per week aan administratie, contracten, verzekeringen en andere rompslomp. Dat zijn 400 uur per jaar die je niet besteedt aan je vak.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 32, maxWidth: 800, margin: "0 auto", alignItems: "start" }}>
            {/* Before */}
            <div style={{ textAlign: "left" }}>
              <div style={{ fontWeight: 700, color: T.red, fontSize: 14, marginBottom: 14 }}>❌ Zonder OndernemersHub</div>
              {["Excel spreadsheets voor facturatie", "Boekhouder €200-400/maand", "5 losse tools die niet samenwerken", "Contracten in Word, geen templates", "Geen idee of je Wet DBA conform bent", "Verzekeringen ooit afgesloten, nooit bekeken"].map((t, i) => (
                <div key={i} style={{ display: "flex", gap: 8, marginBottom: 10, fontSize: 14, color: T.textMid }}>
                  <span style={{ color: T.red, flexShrink: 0 }}>✕</span>{t}
                </div>
              ))}
            </div>
            <div style={{ width: 1, background: T.border, alignSelf: "stretch" }} />
            {/* After */}
            <div style={{ textAlign: "left" }}>
              <div style={{ fontWeight: 700, color: T.green, fontSize: 14, marginBottom: 14 }}>✅ Met OndernemersHub</div>
              {["Professionele facturen in 30 seconden", "AI doet je boekhouding automatisch", "1 platform, alles geïntegreerd", "15+ juridische templates, auto-filled", "Real-time DBA compliance checker", "Premievergelijker met AI-advies"].map((t, i) => (
                <div key={i} style={{ display: "flex", gap: 8, marginBottom: 10, fontSize: 14, color: T.textMid }}>
                  <span style={{ color: T.green, flexShrink: 0 }}>✓</span>{t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── MODULES ─────────────────────────────── */}
      <section id="modules" style={{ background: T.bg }}>
        <div className="section">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: T.brandLight, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>6 modules</div>
            <h2 style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: 36, color: T.text }}>Alles wat je nodig hebt. <span style={{ fontStyle: "italic" }}>Niks meer.</span></h2>
          </div>

          {/* Module tabs */}
          <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 32, flexWrap: "wrap" }}>
            {MODULES.map((m, i) => (
              <button key={i} onClick={() => setActiveModule(i)} style={{
                padding: "10px 20px", borderRadius: 10, border: `1.5px solid ${activeModule === i ? m.color : T.border}`,
                background: activeModule === i ? `${m.color}10` : "white", color: activeModule === i ? m.color : T.textMid,
                fontSize: 13, fontWeight: activeModule === i ? 700 : 500, cursor: "pointer", transition: "all .2s",
                display: "flex", alignItems: "center", gap: 6
              }}>
                <span style={{ fontSize: 16 }}>{m.icon}</span>{m.name}
              </button>
            ))}
          </div>

          {/* Active module detail */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "center", maxWidth: 900, margin: "0 auto" }}>
            <div>
              <div style={{ fontSize: 40, marginBottom: 12 }}>{MODULES[activeModule].icon}</div>
              <h3 style={{ fontSize: 26, fontWeight: 700, color: T.text, marginBottom: 8 }}>{MODULES[activeModule].name}</h3>
              <p style={{ fontSize: 15, color: T.textMid, lineHeight: 1.7, marginBottom: 20 }}>{MODULES[activeModule].desc}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {MODULES[activeModule].features.map((f, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 22, height: 22, borderRadius: 6, background: `${MODULES[activeModule].color}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ color: MODULES[activeModule].color, fontSize: 12 }}>✓</span>
                    </div>
                    <span style={{ fontSize: 14, color: T.text }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Module preview */}
            <div style={{ background: "white", borderRadius: 16, border: `1px solid ${T.border}`, padding: 24, boxShadow: "0 8px 32px rgba(0,0,0,.04)" }}>
              <div style={{ borderRadius: 10, background: `linear-gradient(135deg, ${MODULES[activeModule].color}08, ${MODULES[activeModule].color}15)`, padding: 20, minHeight: 260, display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", gap: 8 }}>
                  {[1, 2, 3].map(j => (
                    <div key={j} style={{ flex: 1, background: "white", borderRadius: 8, padding: "10px 12px", border: `1px solid ${T.border}`, borderTop: `3px solid ${MODULES[activeModule].color}${j === 1 ? "" : "88"}` }}>
                      <div style={{ width: 40, height: 6, borderRadius: 3, background: T.border, marginBottom: 6 }} />
                      <div style={{ width: 50, height: 14, borderRadius: 3, background: `${MODULES[activeModule].color}20` }} />
                    </div>
                  ))}
                </div>
                <div style={{ background: "white", borderRadius: 8, padding: 14, border: `1px solid ${T.border}`, flex: 1 }}>
                  {[1, 2, 3, 4].map(j => (
                    <div key={j} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", borderBottom: j < 4 ? `1px solid ${T.border}` : "none" }}>
                      <div style={{ width: 24, height: 24, borderRadius: 6, background: `${MODULES[activeModule].color}15` }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ width: `${60 + j * 8}%`, height: 6, borderRadius: 3, background: T.border }} />
                        <div style={{ width: `${30 + j * 5}%`, height: 4, borderRadius: 2, background: `${T.border}88`, marginTop: 4 }} />
                      </div>
                      <div style={{ width: 50, height: 20, borderRadius: 5, background: `${MODULES[activeModule].color}15` }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── INTEGRATIONS ────────────────────────── */}
      <section style={{ background: "white" }}>
        <div className="section" style={{ textAlign: "center", padding: "60px 24px" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: T.brandLight, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Integraties</div>
          <h2 style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: 30, color: T.text, marginBottom: 32 }}>Werkt naadloos met je bestaande tools</h2>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", maxWidth: 600, margin: "0 auto" }}>
            {INTEGRATIONS.map((ig, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 10, background: T.bg, border: `1px solid ${T.border}`, fontSize: 13, color: T.textMid, fontWeight: 500 }}>
                <span style={{ fontSize: 16 }}>{ig.icon}</span>{ig.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ─────────────────────────────── */}
      <section id="pricing" style={{ background: T.bg }}>
        <div className="section">
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: T.brandLight, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Pricing</div>
            <h2 style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: 36, color: T.text, marginBottom: 8 }}>Simpel. Transparant. <span style={{ fontStyle: "italic" }}>Eerlijk.</span></h2>
            <p style={{ fontSize: 15, color: T.textMid, marginBottom: 20 }}>Geen verborgen kosten. Altijd opzegbaar.</p>
            {/* Toggle */}
            <div style={{ display: "inline-flex", background: "white", borderRadius: 10, border: `1px solid ${T.border}`, padding: 3 }}>
              {["maand", "jaar"].map(b => (
                <button key={b} onClick={() => setBillingToggle(b)} style={{
                  padding: "8px 20px", borderRadius: 8, border: "none",
                  background: billingToggle === b ? T.brand : "transparent",
                  color: billingToggle === b ? "white" : T.textMid,
                  fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all .2s"
                }}>Per {b}{b === "jaar" ? " (2 maanden gratis)" : ""}</button>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, maxWidth: 960, margin: "0 auto" }}>
            {PRICING.map((p, i) => {
              const price = billingToggle === "jaar" ? Math.round(p.price * 10 / 12) : p.price;
              return (
                <div key={i} className="card-hover" style={{
                  background: "white", borderRadius: 16, border: `${p.popular ? 2 : 1}px solid ${p.popular ? T.brand : T.border}`,
                  padding: 28, position: "relative", overflow: "hidden"
                }}>
                  {p.badge && <div style={{ position: "absolute", top: 0, left: 0, right: 0, padding: "5px 0", background: `linear-gradient(135deg,${T.brand},${T.brandLight})`, color: "white", textAlign: "center", fontSize: 11, fontWeight: 800, letterSpacing: .5 }}>{p.badge}</div>}
                  <div style={{ marginTop: p.badge ? 20 : 0 }}>
                    <div style={{ fontWeight: 700, color: T.text, fontSize: 18, marginBottom: 2 }}>{p.name}</div>
                    <div style={{ fontSize: 13, color: T.textLight, marginBottom: 16 }}>{p.desc}</div>
                    <div style={{ marginBottom: 20 }}>
                      <span style={{ fontSize: 40, fontWeight: 800, color: p.color }}>€{price}</span>
                      <span style={{ fontSize: 14, color: T.textLight }}> /maand</span>
                      {billingToggle === "jaar" && <div style={{ fontSize: 12, color: T.green, fontWeight: 600, marginTop: 2 }}>Bespaar €{(p.price - price) * 12}/jaar</div>}
                    </div>
                    <button className={`btn ${p.popular ? "btn-primary" : "btn-outline"}`} style={{ width: "100%", justifyContent: "center", padding: "12px", fontSize: 14, marginBottom: 20 }}>
                      {p.cta}
                    </button>
                    {p.features.map((f, j) => (
                      <div key={j} style={{ display: "flex", gap: 8, marginBottom: 8, fontSize: 13, color: T.textMid }}>
                        <span style={{ color: T.green, fontWeight: 700 }}>✓</span>{f}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ────────────────────────── */}
      <section id="reviews" style={{ background: "white" }}>
        <div className="section">
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: T.brandLight, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Reviews</div>
            <h2 style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: 36, color: T.text }}>Wat ondernemers zeggen</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 20, maxWidth: 900, margin: "0 auto" }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="card-hover" style={{ background: T.bg, borderRadius: 16, padding: 24, border: `1px solid ${T.border}` }}>
                <div style={{ color: "#F1C40F", fontSize: 16, marginBottom: 12 }}>{"★".repeat(t.rating)}{"☆".repeat(5 - t.rating)}</div>
                <p style={{ fontSize: 14, color: T.textMid, lineHeight: 1.7, marginBottom: 16, fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg,${t.color},${t.color}BB)`, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 14 }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 600, color: T.text, fontSize: 13 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: T.textLight }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────── */}
      <section id="faq" style={{ background: T.bg }}>
        <div className="section" style={{ maxWidth: 720 }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: T.brandLight, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>FAQ</div>
            <h2 style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: 36, color: T.text }}>Veelgestelde vragen</h2>
          </div>
          {FAQ.map((f, i) => (
            <div key={i} style={{ background: "white", borderRadius: 12, border: `1px solid ${T.border}`, marginBottom: 8, overflow: "hidden" }}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{
                width: "100%", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between",
                background: "none", border: "none", cursor: "pointer", textAlign: "left"
              }}>
                <span style={{ fontWeight: 600, color: T.text, fontSize: 14 }}>{f.q}</span>
                <span style={{ fontSize: 18, color: T.textLight, transition: "transform .2s", transform: openFaq === i ? "rotate(45deg)" : "rotate(0)" }}>+</span>
              </button>
              {openFaq === i && <div style={{ padding: "0 20px 16px", fontSize: 14, color: T.textMid, lineHeight: 1.7, animation: "slideDown .3s ease" }}>{f.a}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ───────────────────────────── */}
      <section style={{ background: `linear-gradient(135deg, ${T.dark}, ${T.brand})`, color: "white" }}>
        <div className="section" style={{ textAlign: "center", padding: "80px 24px" }}>
          <h2 style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: "clamp(30px, 4vw, 44px)", marginBottom: 12 }}>
            Klaar om slimmer te ondernemen?
          </h2>
          <p style={{ fontSize: 17, opacity: .8, maxWidth: 500, margin: "0 auto 28px" }}>
            Sluit je aan bij 5.000+ ondernemers die hun bedrijf runnen vanuit één platform.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn btn-white" style={{ fontSize: 16, padding: "15px 32px" }}>Start 14 dagen gratis →</button>
          </div>
          <p style={{ fontSize: 13, opacity: .5, marginTop: 14 }}>Geen creditcard nodig • 2 minuten setup • Altijd opzegbaar</p>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────── */}
      <footer style={{ background: T.dark, color: "rgba(255,255,255,.6)", borderTop: "1px solid rgba(255,255,255,.06)" }}>
        <div className="section" style={{ padding: "48px 24px 32px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 32, marginBottom: 32 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: `linear-gradient(135deg,${T.brand},${T.brandLight})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color: "white", fontWeight: 800, fontSize: 14, fontFamily: "'Instrument Serif',Georgia,serif" }}>O</span>
                </div>
                <span style={{ fontFamily: "'Instrument Serif',Georgia,serif", fontSize: 16, color: "white" }}>OndernemersHub</span>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.7, maxWidth: 280 }}>Het alles-in-één platform voor Nederlandse ondernemers. Administratie, juridisch, marketing, verzekeringen, ICT en coaching.</p>
            </div>
            {[
              { title: "Product", links: ["Modules", "Pricing", "Integraties", "Roadmap", "Updates"] },
              { title: "Bedrijf", links: ["Over ons", "Vacatures", "Blog", "Partners", "Contact"] },
              { title: "Support", links: ["Help Center", "API Docs", "Status", "Privacy", "Voorwaarden"] },
            ].map((col, i) => (
              <div key={i}>
                <div style={{ fontWeight: 700, color: "white", fontSize: 13, marginBottom: 12 }}>{col.title}</div>
                {col.links.map((l, j) => <div key={j} style={{ fontSize: 13, marginBottom: 8, cursor: "pointer", transition: "color .2s" }}>{l}</div>)}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,.08)", paddingTop: 20, display: "flex", justifyContent: "space-between", fontSize: 12 }}>
            <span>© 2026 OndernemersHub B.V. — KVK 87654321 — Alle rechten voorbehouden</span>
            <span>🇳🇱 Made in the Netherlands</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
