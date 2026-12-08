import { Icon } from "./Icon.jsx";
import { useState } from "react";
import { LightHead, Section, Head, CheckMe, DARK, GRAY, PURPLE } from "./ui.jsx";
import { guides } from "./guides.js";
import { EnquiryForm, ContactDetails } from "./Quote.jsx";
import { QUOTE_TYPES } from "./site.js";

const faqs = [
  ["delivery", "How much is delivery?", "UK standard delivery is free on orders over £50, and next-day delivery is available. We'll confirm the delivery date when we confirm your order."],
  ["order", "How do I place an order?", "Add products to your basket and press \"Send order enquiry\". Your email app opens with the order ready to send; we confirm availability, price and payment with you before anything is charged."],
  ["returns", "Can I return something?", "Yes — you have 30 days from receipt to return a product in its original packaging. If an item is faulty, we cover the return postage."],
  ["warranty", "Is everything genuine and under warranty?", "Every product we sell is 100% genuine and comes with the full manufacturer's warranty. If something goes wrong, contact us and we'll help you with the claim."],
  ["pc", "Will my custom PC be ready to use?", "Yes. Every build is assembled with tidy cable management, set up with BIOS, drivers and the operating system, and tested before handover. We confirm lead times when we quote, based on parts availability."],
  ["business", "Do you install IT for businesses?", "Yes. We plan, supply and install servers, storage, networking and cabling, then test and document everything for your team. Request a quote and tell us what you need."],
  ["finance", "Do you offer business financing?", "Yes. Financing charges are typically 1%–3%, depending on the terms and requirements. See the Finance page for how it works, or choose \"Business financing\" when you request a quote."],
];

const CHECK = ["delivery", "returns", "warranty", "finance"];

const help = [
  ["truck", "Orders & delivery", "delivery"],
  ["refresh", "Returns", "returns"],
  ["shield", "Warranty & repairs", "warranty"],
  ["clipboard", "Guides & articles", "guides"],
  ["briefcase", "Business support", "business"],
  ["mail", "Contact us", "contact"],
];

export function SupportPage({ navigate }) {
  const go = id => {
    const el = document.getElementById(["contact", "guides"].includes(id) ? id : `faq-${id}`);
    if (el?.tagName === "DETAILS") el.open = true;
    el?.scrollIntoView({ behavior: "smooth", block: el.tagName === "DETAILS" ? "center" : "start" });
  };
  return (
    <>
      <LightHead crumbs="Support" navigate={navigate} title="How can we help?" sub="Answers about orders, delivery, returns and warranty — or get in touch with our team." />
      <Section pad="44px 24px 70px">
        <div className="help-grid">
          {help.map(([icon, t, id]) => (
            <button key={t} className="rel-card" onClick={() => go(id)} style={{ textAlign: "left", cursor: "pointer", fontFamily: "inherit" }}>
              <div className="ico-box"><Icon name={icon} size={24} color={PURPLE} /></div>
              <div style={{ fontWeight: 800, fontSize: 17, color: DARK }}>{t}</div>
            </button>
          ))}
        </div>
      </Section>

      <Section bg="#fff">
        <Head label="FAQs" title="Common questions" />
        <div style={{ maxWidth: 860 }}>
          {faqs.map(([id, q, a]) => (
            <details key={id} id={`faq-${id}`} className="faq"><summary><span>{q}{CHECK.includes(id) && <CheckMe />}</span></summary><p>{a}</p></details>
          ))}
        </div>
      </Section>

      <Section id="guides">
        <Head label="Guides" title="Guides & articles" lead="Buying advice from our team." />
        <div className="guide-grid">
          {guides.map(g => <Guide key={g.id} g={g} />)}
        </div>
      </Section>

      <Section id="contact" bg="#fff">
        <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 44, alignItems: "start" }}>
          <div>
            <Head label="Contact" title="Talk to our team" lead="Send us a message and we'll reply within one working day." />
            <ContactDetails />
          </div>
          <EnquiryForm initialType="support" types={QUOTE_TYPES.filter(t => ["support", "trade", "consultation"].includes(t[0]))} />
        </div>
        <p style={{ marginTop: 26, color: GRAY, fontSize: 14 }}>Planning a custom PC or business project? <a href="/quote" onClick={e => { e.preventDefault(); navigate("/quote"); }} style={{ color: PURPLE, fontWeight: 700 }}>Request a quote</a>.</p>
      </Section>
    </>
  );
}

const md = t => t.split(/\*\*(.*?)\*\*/g).map((x, i) => (i % 2 ? <strong key={i}>{x}</strong> : x));

function Guide({ g }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="guide">
      <img src={g.img} alt="" loading="lazy" />
      <div style={{ padding: 22 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: GRAY, marginBottom: 8 }}>{g.category} · {g.date} · {g.read}</div>
        <h3 style={{ fontWeight: 800, fontSize: 17, color: DARK, lineHeight: 1.35, marginBottom: 8 }}>{g.title}</h3>
        {!open && <p style={{ fontSize: 14.5, color: GRAY, lineHeight: 1.65 }}>{g.excerpt}</p>}
        {open && g.content.map((p, i) => <p key={i} style={{ fontSize: 14.5, color: "#374151", lineHeight: 1.75, marginBottom: 12 }}>{md(p)}</p>)}
        <button className="more" onClick={() => setOpen(o => !o)} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", padding: 0 }}>{open ? "Show less" : "Read article"}</button>
      </div>
    </article>
  );
}
