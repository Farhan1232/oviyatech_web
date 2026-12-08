import { Icon } from "./Icon.jsx";
import { Section, BtnPrimary, CheckMe, PURPLE } from "./ui.jsx";
import { BrandMarquee } from "./logos.jsx";
import { IMG } from "./serviceData.js";

// The first screen is only these three choices, so each visitor knows where to click within five seconds.
const paths = [
  {
    to: "/shop", icon: "smartphone", title: "Shop Electronics",
    text: "Browse electronics from Apple, Samsung, Google and more.",
    cta: "Shop Electronics", img: "/phones/iphone-18-pro.webp", fit: "contain", alt: "iPhone 18 Pro",
  },
  {
    to: "/custom-pcs", icon: "gamepad", title: "Custom PCs & Workstations",
    text: "Get a PC built around your games, creative software and budget.",
    cta: "Plan My PC", img: IMG.gamingPc, fit: "contain", alt: "A finished custom gaming PC",
  },
  {
    to: "/business-it", icon: "briefcase", title: "Business IT & Data Centres",
    text: "Get networks, servers and storage designed and installed for your business.",
    cta: "Explore Business IT", img: IMG.servers, fit: "cover", alt: "Clean rows of server racks",
  },
];

export function HomePage({ navigate, requestQuote }) {
  return (
    <>
      <section className="home-hero">
        <div className="wrap" style={{ position: "relative", zIndex: 1 }}>
          <h1 className="home-h1">Shop electronics. <span className="grad-text">Build your next PC.</span> Set up your business IT.</h1>
          <p className="home-sub">Find phones, laptops and graphics cards, get a custom computer built for you, or ask Oviya to plan and install your business systems.</p>

          <div className="path-grid">
            {paths.map(p => (
              <a key={p.to} href={p.to} className="path-card" onClick={e => { e.preventDefault(); navigate(p.to); }}>
                <div className="path-img">
                  <img src={p.img} alt={p.alt} style={{ objectFit: p.fit, padding: p.fit === "contain" ? "3% 6%" : 0 }} fetchPriority="high" />
                </div>
                <div className="path-body">
                  <div className="path-title"><Icon name={p.icon} size={22} color={PURPLE} />{p.title}</div>
                  <p className="path-text">{p.text}</p>
                  <span className="path-cta">{p.cta} <Icon name="arrowRight" size={17} color="#fff" /></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Book a consultation — about building the perfect setup, not about any one chip brand */}
      <Section pad="70px 24px 80px" bg="#fff">
        <div className="setup-band">
          <img src={IMG.setup} alt="A finished desk setup with a custom PC and monitors" loading="lazy" />
          <div className="setup-inner">
            <span className="section-label" style={{ color: "#FDBA74" }}>Book a consultation</span>
            <h2 style={{ fontWeight: 800, letterSpacing: "-0.035em", fontSize: "clamp(1.8rem,3.4vw,2.7rem)", lineHeight: 1.1, margin: "12px 0 14px" }}>Let's build your perfect setup.</h2>
            <p style={{ color: "rgba(255,255,255,.78)", fontSize: 16.5, lineHeight: 1.7, marginBottom: 26 }}>Tell us how you play, create or work. We'll talk it through with you and come back with a setup that fits your space and your budget.</p>
            <BtnPrimary icon="calendar" onClick={() => requestQuote("consultation")}>Book a consultation</BtnPrimary>
          </div>
        </div>
        <a href="/finance" className="fin-strip" onClick={e => { e.preventDefault(); navigate("/finance"); }}>
          <span className="ico-box" style={{ margin: 0, flexShrink: 0 }}><Icon name="award" size={24} color={PURPLE} /></span>
          <span style={{ flex: 1 }}>
            <strong>Business financing available</strong>
            <span>Spread the cost of servers, networks and workstations. Typical charge 1%–3%. <CheckMe /></span>
          </span>
          <span className="more" style={{ marginTop: 0 }}>See financing <Icon name="arrowRight" size={14} color="currentColor" /></span>
        </a>
      </Section>

      <BrandMarquee title={<>Brands we work with <CheckMe /></>} />
    </>
  );
}
