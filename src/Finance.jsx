import { Icon } from "./Icon.jsx";
import { LightHead, Section, Head, BtnPrimary, BtnGhostLight, BtnGhost, CheckMe, Check, DARK, GRAY, PURPLE } from "./ui.jsx";

// Financing details still to be confirmed by Oviya carry a <CheckMe/> tag.
const WHAT = [
  { icon: "briefcase", t: "Business IT projects", d: "Servers, storage, networks, Wi-Fi and cabling for your office or server room — installed and tested.", to: "/business-it" },
  { icon: "layers", t: "Server rooms & data centres", d: "Racks, compute, GPU servers, fibre and power for larger builds, expansions and refreshes.", to: "/services/data-centre-builds" },
  { icon: "cpu", t: "Workstations & custom PCs", d: "Matching workstations for a studio or office, or a high-end custom build for your team.", to: "/custom-pcs" },
  { icon: "package", t: "Bulk & trade orders", d: "Laptops, phones, monitors and graphics cards bought in volume for your business.", to: "/shop" },
];

const STEPS = [
  ["Tell us what you need", "Send us the equipment or project you want to finance, roughly how much it costs, and how long you'd like to spread the payments."],
  ["Get your finance quote", "We confirm the equipment price and the financing terms with you, so you see the full cost before you commit."],
  ["Get your equipment", "Once the terms are agreed, we supply, install and set up the equipment as quoted."],
];

const FAQS = [
  ["How much does financing cost?", "Financing charges are typically 1%–3%, depending on the terms and requirements. We'll show you the exact cost in your finance quote."],
  ["Who can apply?", "Financing is for businesses buying technology for work, such as limited companies, partnerships and sole traders."],
  ["What can I finance?", "Hardware and the installation work that goes with it: servers, storage, networking, workstations, custom PCs and bulk orders."],
  ["How long can I spread the payments?", "We agree the length of the term with you when we quote, based on the value of the order and your requirements."],
  ["Is there an obligation if I ask?", "No. Asking for a finance quote is free and you don't have to go ahead."],
];

export function FinancePage({ navigate, requestQuote }) {
  const ask = () => requestQuote("finance");
  return (
    <>
      <LightHead
        crumbs="Finance"
        navigate={navigate}
        title="Business financing: spread the cost of your technology"
        sub="Get the servers, networks, workstations and equipment your business needs now, and pay for them over time instead of all at once."
      >
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 26 }}>
          <BtnPrimary icon="award" onClick={ask}>Ask about financing</BtnPrimary>
          <BtnGhost onClick={() => navigate("/business-it", "quote")}>Request a Business Quote</BtnGhost>
        </div>
      </LightHead>

      <Section bg="#fff" pad="60px 24px">
        <div className="fin-facts">
          <div className="fin-fact">
            <div className="fin-big">1%–3%</div>
            <div className="fin-lab">Typical financing charge <CheckMe /></div>
            <p>Depends on the terms and your requirements.</p>
          </div>
          <div className="fin-fact">
            <div className="fin-big"><Icon name="clipboard" size={34} color={PURPLE} /></div>
            <div className="fin-lab">One quote</div>
            <p>Equipment, installation and finance costs together, before you commit.</p>
          </div>
          <div className="fin-fact">
            <div className="fin-big"><Icon name="check" size={34} color={PURPLE} /></div>
            <div className="fin-lab">No obligation</div>
            <p>Asking for a finance quote is free.</p>
          </div>
        </div>
      </Section>

      <Section>
        <Head label="What you can finance" title={<>Technology for your business <CheckMe /></>} lead="Financing can cover the equipment and the work to install it." />
        <div className="fin-grid">
          {WHAT.map(w => (
            <a key={w.t} href={w.to} className="svc-card fin-card" onClick={e => { e.preventDefault(); navigate(w.to); }}>
              <div className="ico-box" style={{ margin: "0 0 14px" }}><Icon name={w.icon} size={24} color={PURPLE} /></div>
              <h3 style={{ fontWeight: 800, fontSize: 18, color: DARK, letterSpacing: "-0.02em", marginBottom: 8 }}>{w.t}</h3>
              <p style={{ fontSize: 14.5, color: "#4B5563", lineHeight: 1.65, flex: 1 }}>{w.d}</p>
              <span className="more">Learn more <Icon name="arrowRight" size={14} color="currentColor" /></span>
            </a>
          ))}
        </div>
      </Section>

      <Section bg="#fff">
        <Head label="How it works" title="Three steps to financing" />
        <div className="steps fin-steps">
          {STEPS.map(([t, d], i) => (
            <div key={t} className="step"><div className="step-n">{i + 1}</div><div style={{ fontWeight: 800, fontSize: 17, color: DARK, marginBottom: 8 }}>{t}</div><p style={{ fontSize: 14.5, color: GRAY, lineHeight: 1.65 }}>{d}</p></div>
          ))}
        </div>
      </Section>

      <Section>
        <Head label="FAQs" title={<>Financing questions <CheckMe /></>} />
        <div style={{ maxWidth: 860 }}>
          {FAQS.map(([q, a]) => (
            <details key={q} className="faq"><summary><span>{q}</span></summary><p>{a}</p></details>
          ))}
        </div>
      </Section>

      <Section bg="#fff" pad="0 24px 90px">
        <div className="cta-band">
          <div>
            <span className="section-label" style={{ color: "#FDBA74" }}>Business finance</span>
            <h2 style={{ fontWeight: 800, letterSpacing: "-0.035em", fontSize: "clamp(1.7rem,3vw,2.4rem)", lineHeight: 1.12, margin: "12px 0 14px" }}>Ready to spread the cost?</h2>
            <p style={{ color: "rgba(255,255,255,.72)", fontSize: 16, lineHeight: 1.7, maxWidth: 560 }}>Tell us what you'd like to buy and we'll come back with the price and the financing terms.</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 26 }}>
              <BtnPrimary onClick={ask}>Ask about financing</BtnPrimary>
              <BtnGhostLight onClick={() => navigate("/support", "contact")}>Talk to our team</BtnGhostLight>
            </div>
          </div>
          <div className="cta-list">
            {["Typical charge 1%–3%", "Equipment and installation", "Clear terms before you commit", "No obligation to proceed"].map(t => <Check key={t} light>{t}</Check>)}
          </div>
        </div>
      </Section>
    </>
  );
}
