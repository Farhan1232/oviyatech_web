import { useState } from "react";
import { Icon } from "./Icon.jsx";
import { LightHead, Section, CheckMe, DARK, GRAY, PURPLE } from "./ui.jsx";
import { ADDRESS, EMAIL, QUOTE_TYPES } from "./site.js";

const label = t => (QUOTE_TYPES.find(x => x[0] === t) || [null, null, "Enquiry"])[2];

// One form for quotes, consultations and support. Sending opens the visitor's
// email app with the enquiry addressed to Oviya, ready to send.
export function EnquiryForm({ initialType = "consultation", initialMessage = "", types = QUOTE_TYPES }) {
  const [type, setType] = useState(initialType);
  const [f, setF] = useState({ name: "", email: "", phone: "", company: "", when: "", message: initialMessage });
  const [sent, setSent] = useState(false);
  const set = k => e => setF(v => ({ ...v, [k]: e.target.value }));
  const business = ["business", "finance", "trade"].includes(type);

  const submit = e => {
    e.preventDefault();
    const details = [
      `Enquiry type: ${label(type)}`,
      `Name: ${f.name}`,
      `Email: ${f.email}`,
      f.phone && `Phone: ${f.phone}`,
      business && f.company && `Company: ${f.company}`,
      !business && f.when && `Preferred date/time: ${f.when}`,
    ].filter(Boolean).join("\n");
    const body = `${details}\n\n${f.message}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`${label(type)} — ${f.name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  if (sent) return (
    <div className="form-card" style={{ textAlign: "center", padding: "48px 30px" }}>
      <div style={{ width: 70, height: 70, borderRadius: "50%", background: "linear-gradient(135deg,#10B981,#059669)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}><Icon name="check" size={34} color="#fff" /></div>
      <h3 style={{ fontWeight: 800, color: DARK, fontSize: 22, marginBottom: 10 }}>Almost done — press send</h3>
      <p style={{ color: GRAY, lineHeight: 1.7, maxWidth: 440, margin: "0 auto" }}>Your email app has opened with your message to <strong>{EMAIL}</strong>. Press send and we'll reply within one working day. If nothing opened, email us directly at <a href={`mailto:${EMAIL}`} style={{ color: PURPLE, fontWeight: 700 }}>{EMAIL}</a>.</p>
      <button className="btn-ghost-dark" onClick={() => setSent(false)} style={{ borderRadius: 999, padding: "11px 22px", fontSize: 14, marginTop: 22 }}>Edit my message</button>
    </div>
  );

  return (
    <form className="form-card" onSubmit={submit}>
      {types.length > 1 && <>
        <div className="f-lab" style={{ marginBottom: 10 }}>What can we help with?</div>
        <div className="type-row" style={{ marginBottom: 22 }}>
          {types.map(([k, icon, l]) => (
            <button type="button" key={k} className={`type-opt${type === k ? " on" : ""}`} onClick={() => setType(k)} aria-pressed={type === k}>
              <Icon name={icon} size={18} color={type === k ? PURPLE : "#9CA3AF"} />{l}
            </button>
          ))}
        </div>
      </>}
      <div style={{ display: "grid", gap: 14 }}>
        <div className="f-grid">
          <div><label className="f-lab" htmlFor="q-name">Full name *</label><input id="q-name" className="f-in" required value={f.name} onChange={set("name")} placeholder="Your name" autoComplete="name" /></div>
          <div><label className="f-lab" htmlFor="q-email">Email *</label><input id="q-email" className="f-in" required type="email" value={f.email} onChange={set("email")} placeholder="you@example.com" autoComplete="email" /></div>
        </div>
        <div className="f-grid">
          <div><label className="f-lab" htmlFor="q-phone">Phone</label><input id="q-phone" className="f-in" type="tel" value={f.phone} onChange={set("phone")} placeholder="+44 7700 000000" autoComplete="tel" /></div>
          {business
            ? <div><label className="f-lab" htmlFor="q-co">Company</label><input id="q-co" className="f-in" value={f.company} onChange={set("company")} placeholder="Company name" autoComplete="organization" /></div>
            : <div><label className="f-lab" htmlFor="q-when">Preferred date or time</label><input id="q-when" className="f-in" value={f.when} onChange={set("when")} placeholder="e.g. Tuesday afternoon" /></div>}
        </div>
        <div>
          <label className="f-lab" htmlFor="q-msg">Tell us what you need *</label>
          <textarea id="q-msg" className="f-in" required rows={6} value={f.message} onChange={set("message")} style={{ resize: "vertical" }}
            placeholder={type === "business" ? "e.g. We're a 25-person software company and need servers, storage and a network for testing our apps." : type === "finance" ? "e.g. We want to finance 10 workstations and a new office network, about £25,000, over 24 months." : type === "pc" ? "e.g. I play Fortnite and Cyberpunk at 1440p, budget about £1,500." : "How can we help?"} />
        </div>
        <button className="btn-grad" type="submit" style={{ borderRadius: 14, padding: 15, fontSize: 15.5, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <Icon name={type === "consultation" ? "calendar" : "mail"} size={17} color="#fff" />{type === "consultation" ? "Request my consultation" : type === "support" ? "Send message" : "Request a quote"}
        </button>
        <p style={{ fontSize: 12.5, color: GRAY, textAlign: "center" }}>We reply within one working day <CheckMe />. We only use your details to answer your enquiry.</p>
      </div>
    </form>
  );
}

export const ContactDetails = () => (
  <div style={{ display: "grid", gap: 20 }}>
    {[
      { icon: "mapPin", label: "Visit", val: ADDRESS },
      { icon: "mail", label: "Email", val: EMAIL, href: `mailto:${EMAIL}` },
      { icon: "clock", label: "Opening hours", val: "Mon–Fri 9am–7pm · Sat–Sun closed" },
    ].map(item => (
      <div key={item.label} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
        <div style={{ width: 46, height: 46, borderRadius: 14, background: "linear-gradient(135deg,rgba(249,115,22,.1),rgba(139,92,246,.14))", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Icon name={item.icon} size={20} color={PURPLE} /></div>
        <div>
          <div style={{ fontSize: 11, color: "#9ca3af", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px" }}>{item.label}</div>
          {item.href ? <a href={item.href} style={{ color: PURPLE, fontWeight: 700, fontSize: 15 }}>{item.val}</a> : <div style={{ color: "#374151", fontWeight: 600, fontSize: 15, marginTop: 2 }}>{item.val}</div>}
        </div>
      </div>
    ))}
  </div>
);

const NEXT = {
  pc: [["Tell us what you need", "Your answers from the PC planner are already in the message."], ["Review the proposed parts and price", "We send you a parts list and price to check, change or approve."], ["We build and test the PC", "We assemble, set up and test it, then it's ready for you."]],
  default: [["We read your request", "Someone from our team looks at exactly what you need."], ["We get in touch", "To ask any questions, confirm a price or arrange your consultation."], ["You get a clear answer", "The right products or parts, and a price, with no obligation."]],
};

export function QuotePage({ navigate, prefill }) {
  return (
    <>
      <LightHead crumbs="Request a Quote" navigate={navigate} title={prefill.type === "pc" ? "Request a PC Build Quote" : prefill.type === "trade" ? "Request a Price" : prefill.type === "finance" ? "Ask about business financing" : "Request a quote or book a consultation"} sub="Tell us a little about what you need. A real person from our London team will get back to you within one working day." />
      <Section pad="44px 24px 90px">
        <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 44, alignItems: "start" }}>
          <EnquiryForm key={prefill.nonce} initialType={prefill.type} initialMessage={prefill.message} />
          <div>
            <h3 style={{ fontWeight: 800, fontSize: 19, color: DARK, marginBottom: 20 }}>What happens next</h3>
            <div style={{ display: "grid", gap: 16, marginBottom: 36 }}>
              {(NEXT[prefill.type] || NEXT.default).map(([t, d], i) => (
                <div key={t} className="mini-step"><span className="mini-n">{i + 1}</span><div><div style={{ fontWeight: 800, color: DARK }}>{t}</div><div style={{ color: GRAY, fontSize: 14.5, lineHeight: 1.6, marginTop: 2 }}>{d}</div></div></div>
              ))}
            </div>
            <ContactDetails />
          </div>
        </div>
      </Section>
    </>
  );
}
