import { useState } from "react";
import { Icon } from "./Icon.jsx";
import { Section, Head, BtnPrimary, BtnGhostLight, CheckMe, Check, DARK, GRAY, PURPLE } from "./ui.jsx";
import { IMG, USE_CLIENT_CONCEPT_IMAGES } from "./serviceData.js";
import { EMAIL } from "./site.js";

const SERVICES = [
  { icon: "network", t: "Office Networks & Wi-Fi", need: "Our staff need reliable internet and Wi-Fi.", fit: "Network cabinets, switches, firewalls, Wi-Fi access points and labelled cabling.", more: "structured-cabling" },
  { icon: "server", t: "Servers & Systems Integration", need: "We need our business software and servers to work together.", fit: "Rack-mounted servers, storage connections, virtual machines and remote management.", more: "systems-integration" },
  { icon: "database", t: "Storage & Backup", need: "We need shared files and a way to recover them.", fit: "Shared storage, access permissions, backups and a test to check that files can be restored." },
  { icon: "cpu", t: "Development & Testing Labs", need: "Our engineers need somewhere to build and test apps.", fit: "Servers for builds and tests, private software storage, test databases and separate test environments." },
  { icon: "layers", t: "Server Rooms & Data Centres", need: "We need several racks planned, installed and connected.", fit: "Rack layouts, servers, fibre connections, power distribution, cable labels and installation coordination.", more: "data-centre-builds" },
  { icon: "recycle", t: "Upgrades, Moves & Recycling", need: "We need to replace or move old equipment.", fit: "An equipment inventory, a staged move plan, checks after the move, and buyback or recycling where available.", more: "infrastructure-refresh-migration" },
];

const STEPS = [
  ["Understand the job", "We talk to you, visit the site if needed, and agree what the system has to do."],
  ["Design and quote", "We design the network, servers and storage, and send a clear quote."],
  ["Install and test", "We install, cable and configure everything, then test it against what we agreed."],
  ["Hand over the records", "You get the records your IT team needs to run it."],
];

function BusinessQuoteForm({ initialNeed = "" }) {
  const [f, setF] = useState({ name: "", company: "", email: "", postcode: "", need: initialNeed, phone: "", date: "" });
  const [photos, setPhotos] = useState([]);
  const [sent, setSent] = useState(false);
  const set = k => e => setF(v => ({ ...v, [k]: e.target.value }));
  const submit = e => {
    e.preventDefault();
    const body = [
      "Business quote request",
      `Name: ${f.name}`, `Company: ${f.company}`, `Work email: ${f.email}`, `Site postcode: ${f.postcode}`,
      f.phone ? `Phone: ${f.phone}` : null,
      f.date ? `Target date: ${f.date}` : null,
      photos.length ? `Equipment photos: ${photos.length} attached (${photos.join(", ")})` : null,
      "", "What we need:", f.need,
    ].filter(x => x !== null).join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Business quote — ${f.company}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  if (sent) return (
    <div className="form-card" style={{ textAlign: "center", padding: "44px 28px" }}>
      <div style={{ width: 70, height: 70, borderRadius: "50%", background: "linear-gradient(135deg,#10B981,#059669)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}><Icon name="check" size={34} color="#fff" /></div>
      <h3 style={{ fontWeight: 800, color: DARK, fontSize: 22, marginBottom: 10 }}>Almost done: press send</h3>
      <p style={{ color: GRAY, lineHeight: 1.7, maxWidth: 460, margin: "0 auto" }}>Your email app has opened with your request to <strong>{EMAIL}</strong>.{photos.length > 0 && <> Please attach your {photos.length} photo{photos.length > 1 ? "s" : ""} to the email before you send it.</>} If nothing opened, email us at <a href={`mailto:${EMAIL}`} style={{ color: PURPLE, fontWeight: 700 }}>{EMAIL}</a>.</p>
      <button className="btn-ghost-dark" onClick={() => setSent(false)} style={{ borderRadius: 999, padding: "11px 22px", fontSize: 14, marginTop: 22 }}>Edit my request</button>
    </div>
  );
  return (
    <form className="form-card" onSubmit={submit}>
      <div style={{ display: "grid", gap: 14 }}>
        <div className="f-grid">
          <div><label className="f-lab" htmlFor="b-name">Your name *</label><input id="b-name" className="f-in" required value={f.name} onChange={set("name")} autoComplete="name" /></div>
          <div><label className="f-lab" htmlFor="b-co">Company *</label><input id="b-co" className="f-in" required value={f.company} onChange={set("company")} autoComplete="organization" /></div>
        </div>
        <div className="f-grid">
          <div><label className="f-lab" htmlFor="b-email">Work email *</label><input id="b-email" className="f-in" required type="email" value={f.email} onChange={set("email")} placeholder="you@company.com" autoComplete="email" /></div>
          <div><label className="f-lab" htmlFor="b-pc">Site postcode *</label><input id="b-pc" className="f-in" required value={f.postcode} onChange={set("postcode")} placeholder="e.g. SE10 0PW" autoComplete="postal-code" /></div>
        </div>
        <div>
          <label className="f-lab" htmlFor="b-need">What do you need? *</label>
          <textarea id="b-need" className="f-in" required rows={5} value={f.need} onChange={set("need")} style={{ resize: "vertical" }} placeholder="e.g. We're a 30-person software company. We need servers, storage and a network for testing our apps, installed in a small server room." />
        </div>
        <div style={{ fontSize: 13, fontWeight: 800, color: GRAY, textTransform: "uppercase", letterSpacing: "1px", marginTop: 4 }}>Optional</div>
        <div className="f-grid">
          <div><label className="f-lab" htmlFor="b-phone">Phone number</label><input id="b-phone" className="f-in" type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" /></div>
          <div><label className="f-lab" htmlFor="b-date">Target date</label><input id="b-date" className="f-in" type="date" value={f.date} onChange={set("date")} /></div>
        </div>
        <div>
          <label className="f-lab" htmlFor="b-photos">Equipment photos</label>
          <input id="b-photos" className="f-in" type="file" accept="image/*" multiple onChange={e => setPhotos([...e.target.files].map(x => x.name))} style={{ padding: 11 }} />
          <div style={{ fontSize: 12.5, color: GRAY, marginTop: 6 }}>Photos of your current cabinet, server room or equipment help us quote accurately.</div>
        </div>
        <button className="btn-grad" type="submit" style={{ borderRadius: 14, padding: 16, fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 4 }}>
          <Icon name="mail" size={17} color="#fff" /> Request a Business Quote
        </button>
      </div>
    </form>
  );
}

export function BusinessITPage({ navigate, requestQuote }) {
  const toQuote = () => document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
  return (
    <>
      <section className="biz-hero">
        <div className="wrap">
          <div className="crumbs crumbs-dark"><a href="/" onClick={e => { e.preventDefault(); navigate("/"); }}>Home</a><span>/</span><span style={{ color: DARK }}>Business IT &amp; Data Centres</span></div>
          <figure className="biz-fig">
            <img src={IMG.servers} alt={USE_CLIENT_CONCEPT_IMAGES ? "Concept image of a multi-rack development lab" : "Rows of server racks in a data centre"} fetchPriority="high" />
            {USE_CLIENT_CONCEPT_IMAGES && <figcaption>Concept image of a multi-rack development lab.</figcaption>}
          </figure>
          <div className="biz-intro">
            <div>
              <h1 className="light-h1">IT systems designed and installed for your business</h1>
              <p className="lead" style={{ maxWidth: 720, fontSize: 18 }}>Oviya can help you set up a new office, upgrade an existing server room or build a dedicated lab for developing and testing software.</p>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <BtnPrimary onClick={toQuote}>Request a Business Quote</BtnPrimary>
            </div>
          </div>
        </div>
      </section>

      <Section bg="#fff" pad="70px 24px">
        <Head label="What we do" title={<>What can we set up for you? <CheckMe /></>} lead="Find the card that sounds like you." />
        <div className="svc-cards">
          {SERVICES.map(s => (
            <div key={s.t} className="svc-card">
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <div className="ico-box" style={{ margin: 0 }}><Icon name={s.icon} size={24} color={PURPLE} /></div>
                <h3 style={{ fontWeight: 800, fontSize: 18, color: DARK, letterSpacing: "-0.02em" }}>{s.t}</h3>
              </div>
              <blockquote className="svc-need">“{s.need}”</blockquote>
              <div className="svc-lab">What Oviya can put in</div>
              <p style={{ fontSize: 14.5, color: "#374151", lineHeight: 1.65, flex: 1 }}>{s.fit}</p>
              {s.more && <a href={`/services/${s.more}`} className="more" onClick={e => { e.preventDefault(); navigate(`/services/${s.more}`); }}>More detail <Icon name="arrowRight" size={14} color="currentColor" /></a>}
            </div>
          ))}
        </div>
      </Section>

      <Section id="quote" pad="80px 24px">
        <div className="quote-split">
          <div>
            <span className="section-label">Request a Business Quote</span>
            <h2 className="h2" style={{ margin: "10px 0 14px" }}>Tell us about your project</h2>
            <p style={{ color: "#4B5563", fontSize: 16.5, lineHeight: 1.75, marginBottom: 22 }}>A few details are enough to start. We'll come back to you to talk through the job and, if needed, arrange a site visit.</p>
            <div style={{ display: "grid", gap: 12 }}>
              <Check>No obligation: you get a clear design and quote first</Check>
              <Check>One team from the first visit to handover</Check>
              <Check>Records your IT team can use</Check>
            </div>
          </div>
          <BusinessQuoteForm />
        </div>

        <div style={{ marginTop: 70 }}>
          <Head label="How a project works" title="From first call to handover" />
          <div className="steps steps-arrows">
            {STEPS.map(([t, d], i) => (
              <div key={t} className="step"><div className="step-n">{i + 1}</div><div style={{ fontWeight: 800, fontSize: 17, color: DARK, marginBottom: 8 }}>{t}</div><p style={{ fontSize: 14.5, color: GRAY, lineHeight: 1.65 }}>{d}</p></div>
            ))}
          </div>
          <div className="handover">
            <div className="ico-box" style={{ margin: 0, flexShrink: 0 }}><Icon name="clipboard" size={24} color={PURPLE} /></div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 17, color: DARK, marginBottom: 6 }}>What's in the handover records</div>
              <p style={{ color: "#4B5563", fontSize: 15.5, lineHeight: 1.7 }}>The handover can include a diagram of how everything connects and a list of the installed equipment, so your IT team knows what's there, where it is and how it fits together.</p>
            </div>
          </div>
        </div>
      </Section>

      <Section bg="#fff" pad="0 24px 90px">
        <div className="cta-band">
          <div>
            <span className="section-label" style={{ color: "#FDBA74" }}>Business finance</span>
            <h2 style={{ fontWeight: 800, letterSpacing: "-0.035em", fontSize: "clamp(1.7rem,3vw,2.4rem)", lineHeight: 1.12, margin: "12px 0 14px" }}>Spread the cost of your IT</h2>
            <p style={{ color: "rgba(255,255,255,.72)", fontSize: 16, lineHeight: 1.7, maxWidth: 560 }}>Flexible financing helps businesses buy the technology they need today. Financing charges are typically 1%–3%, depending on the terms and requirements. <CheckMe /></p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 26 }}>
              <BtnPrimary onClick={() => requestQuote("finance")}>Ask about financing</BtnPrimary>
              <BtnGhostLight onClick={() => navigate("/finance")}>See how financing works</BtnGhostLight>
            </div>
          </div>
          <div className="cta-list">
            {["Trade and volume pricing", "Business financing", "Installation and integration", "Buyback of replaced equipment"].map(t => <Check key={t} light>{t}</Check>)}
          </div>
        </div>
      </Section>
    </>
  );
}
