import { Icon } from "./Icon.jsx";
import { CheckMe } from "./ui.jsx";
import { serviceBySlug, builds, IMG } from "./serviceData.js";

const DARK = "#0F0A1E";
const GRAY = "#6B7280";
const PURPLE = "#8B5CF6";

export const pageCss = `
  .page-hero{position:relative;overflow:hidden;background:#07060E;color:#fff;}
  .page-hero-inner{position:relative;z-index:2;max-width:1280px;margin:0 auto;padding:140px 24px 90px;display:grid;grid-template-columns:1.1fr 1fr;gap:56px;align-items:center;}
  .crumbs{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:13px;color:rgba(255,255,255,.55);font-weight:600;margin-bottom:22px;}
  .crumbs a{color:rgba(255,255,255,.75);}
  .crumbs a:hover{color:#fff;}
  .page-h1{font-size:clamp(2.2rem,4.6vw,3.8rem);font-weight:800;letter-spacing:-0.04em;line-height:1.05;margin:18px 0 18px;}
  .page-frame{border-radius:26px;overflow:hidden;border:1px solid rgba(255,255,255,.12);box-shadow:0 40px 110px rgba(139,92,246,.3);aspect-ratio:4/3;}
  .page-frame img{width:100%;height:100%;object-fit:cover;display:block;}
  .two-col{display:grid;grid-template-columns:1.2fr 1fr;gap:56px;align-items:start;}
  .incl-card{background:#fff;border:1px solid #ECEAF2;border-radius:24px;padding:30px;box-shadow:0 10px 40px rgba(15,10,30,.05);}
  .incl-li{display:flex;gap:12px;align-items:flex-start;font-size:15px;color:#374151;line-height:1.55;font-weight:500;}
  .ok{width:24px;height:24px;border-radius:50%;background:rgba(16,185,129,.12);display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px;}
  .steps{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;}
  .step{background:#fff;border:1px solid #ECEAF2;border-radius:22px;padding:26px;position:relative;}
  .step-n{width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,#F97316,#EC4899,#8B5CF6);color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;margin-bottom:16px;}
  .rel-grid,.svc-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;}
  .rel-card{display:block;background:#fff;border:1px solid #ECEAF2;border-radius:22px;padding:26px;transition:transform .3s,box-shadow .3s,border-color .3s;}
  .rel-card:hover{transform:translateY(-5px);box-shadow:0 22px 55px rgba(139,92,246,.16);border-color:#D8CCFB;}
  .ico-box{width:50px;height:50px;border-radius:15px;background:linear-gradient(135deg,rgba(249,115,22,.12),rgba(139,92,246,.16));display:flex;align-items:center;justify-content:center;margin-bottom:16px;}
  .more{display:inline-flex;align-items:center;gap:6px;color:#7C3AED;font-weight:700;font-size:14px;margin-top:14px;}
  .tl{position:relative;display:grid;gap:22px;}
  .tl::before{content:"";position:absolute;left:23px;top:10px;bottom:10px;width:2px;background:linear-gradient(#F97316,#EC4899,#8B5CF6);opacity:.35;}
  .tl-item{display:grid;grid-template-columns:48px 1fr;gap:20px;align-items:start;}
  .tl-dot{width:48px;height:48px;border-radius:50%;background:#fff;border:2px solid #E9E3FB;display:flex;align-items:center;justify-content:center;position:relative;z-index:1;box-shadow:0 6px 20px rgba(139,92,246,.15);}
  .tl-card{background:#fff;border:1px solid #ECEAF2;border-radius:20px;padding:22px 24px;}
  .build-grid{display:grid;grid-template-columns:1fr 1fr;gap:22px;}
  .value-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;}
  @media(max-width:980px){.page-hero-inner{grid-template-columns:1fr;padding-top:120px;gap:40px;}.two-col{grid-template-columns:1fr;gap:32px;}.steps{grid-template-columns:1fr 1fr;}.rel-grid{grid-template-columns:1fr;}.svc-grid{grid-template-columns:1fr 1fr;}.value-grid{grid-template-columns:1fr 1fr;}}
  @media(max-width:600px){.svc-grid{grid-template-columns:1fr;}.steps{grid-template-columns:1fr;}.build-grid{grid-template-columns:1fr;}.value-grid{grid-template-columns:1fr;}}
`;

const Link = ({ to, hash, navigate, children, ...rest }) => (
  <a href={hash ? `${to}#${hash}` : to} onClick={e => { e.preventDefault(); navigate(to, hash); }} {...rest}>{children}</a>
);

const Section = ({ bg = "#FAFAF7", children, pad = "90px 24px" }) => (
  <section className="section-pad" style={{ background: bg, padding: pad }}>
    <div className="wrap">{children}</div>
  </section>
);

const Head = ({ label, title, lead, center }) => (
  <div style={{ marginBottom: 36, textAlign: center ? "center" : "left" }}>
    {label && <span className="section-label">{label}</span>}
    <h2 className="h2" style={{ marginTop: 10 }}>{title}</h2>
    {lead && <p className="lead" style={center ? { margin: "12px auto 0" } : undefined}>{lead}</p>}
  </div>
);

const HeroShell = ({ children, img, alt }) => (
  <section className="page-hero">
    <div className="hero-grid" />
    <div className="hero-glow1" />
    <div className="hero-glow2" />
    <div className="page-hero-inner">
      <div style={{ animation: "slideUp .7s ease" }}>{children}</div>
      <div className="page-frame"><img src={img} alt={alt} fetchPriority="high" /></div>
    </div>
  </section>
);

export const BuildCard = ({ s, navigate }) => (
  <Link to={`/services/${s.slug}`} navigate={navigate} className="build-card" style={{ position: "relative", display: "block", borderRadius: 26, overflow: "hidden", minHeight: 340, color: "#fff" }}>
    <img src={s.img} alt={s.title} loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(7,6,14,.15) 0%,rgba(7,6,14,.55) 45%,rgba(7,6,14,.94) 100%)" }} />
    <div style={{ position: "relative", padding: 30, display: "flex", flexDirection: "column", justifyContent: "flex-end", minHeight: 340, height: "100%" }}>
      <div style={{ width: 50, height: 50, borderRadius: 15, background: "rgba(255,255,255,.14)", border: "1px solid rgba(255,255,255,.22)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
        <Icon name={s.icon} size={24} color="#fff" />
      </div>
      <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "2px", textTransform: "uppercase", color: "#FDBA74" }}>We build</div>
      <h3 style={{ fontWeight: 800, fontSize: "clamp(1.5rem,2.6vw,2rem)", letterSpacing: "-0.03em", margin: "6px 0 10px" }}>{s.title}</h3>
      <p style={{ color: "rgba(255,255,255,.75)", fontSize: 15.5, lineHeight: 1.6, maxWidth: 480 }}>{s.short}</p>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, marginTop: 18 }}>Explore <Icon name="arrowRight" size={16} color="#fff" /></span>
    </div>
  </Link>
);

export const ServiceCard = ({ s, navigate }) => (
  <Link to={`/services/${s.slug}`} navigate={navigate} className="rel-card">
    <div className="ico-box"><Icon name={s.icon} size={24} color={PURPLE} /></div>
    <h3 style={{ fontWeight: 800, fontSize: 17, color: DARK, letterSpacing: "-0.01em", marginBottom: 8 }}>{s.title}</h3>
    <p style={{ fontSize: 14.5, color: GRAY, lineHeight: 1.65 }}>{s.short}</p>
    <span className="more">Learn more <Icon name="arrowRight" size={14} color="currentColor" /></span>
  </Link>
);

const CtaBand = ({ title, text, button, onClick, navigate, hub = ["/business-it", "Business IT"] }) => (
  <Section bg="#fff" pad="0 24px 90px">
    <div className="cta-band">
      <div>
        <h2 style={{ fontWeight: 800, letterSpacing: "-0.035em", fontSize: "clamp(1.7rem,3vw,2.4rem)", lineHeight: 1.12, marginBottom: 14 }}>{title}</h2>
        <p style={{ color: "rgba(255,255,255,.7)", fontSize: 16, lineHeight: 1.7, maxWidth: 560 }}>{text}</p>
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "flex-end" }}>
        <button className="btn-grad" onClick={onClick} style={{ borderRadius: 999, padding: "15px 28px", fontSize: 15 }}>{button}</button>
        <Link to={hub[0]} navigate={navigate} style={{ border: "1px solid rgba(255,255,255,.28)", borderRadius: 999, padding: "14px 24px", fontWeight: 700, fontSize: 15, color: "#fff" }}>{hub[1]}</Link>
      </div>
    </div>
  </Section>
);

export function ServicePage({ service: s, navigate, requestQuote }) {
  const book = () => requestQuote(`Hi Oviya, I'd like to discuss ${s.title}. Please get in touch.`);
  const hub = s.slug === "gaming-pc-builds" ? ["/custom-pcs", "Custom PCs"] : ["/business-it", "Business IT"];
  return (
    <>
      <HeroShell img={s.img} alt={s.title}>
        <div className="crumbs">
          <Link to="/" navigate={navigate}>Home</Link><span>/</span>
          <Link to={hub[0]} navigate={navigate}>{hub[1]}</Link><span>/</span>
          <span style={{ color: "#fff" }}>{s.title}</span>
        </div>
        <span className="pill"><span className="pill-tag">{builds.includes(s.slug) ? "We build" : "Service"}</span>Oviya · System builders</span>
        <h1 className="page-h1">{s.title}</h1>
        <p className="hero-sub">{s.tagline}</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 32 }}>
          <button className="btn-grad" onClick={book} style={{ borderRadius: 999, padding: "15px 28px", fontSize: 15, display: "flex", alignItems: "center", gap: 8 }}>
            <Icon name="calendar" size={17} color="#fff" /> Book a Consultation
          </button>
          <Link to={hub[0]} navigate={navigate} style={{ background: "rgba(255,255,255,.06)", color: "#fff", border: "1px solid rgba(255,255,255,.22)", borderRadius: 999, padding: "14px 26px", fontWeight: 700, fontSize: 15 }}>{hub[1]}</Link>
        </div>
      </HeroShell>

      <Section bg="#fff">
        <div className="two-col">
          <div>
            <span className="section-label">Overview</span>
            <h2 className="h2" style={{ margin: "10px 0 20px" }}>What we do</h2>
            {s.intro.map((t, i) => <p key={i} style={{ color: "#4B5563", fontSize: 17, lineHeight: 1.8, marginBottom: 16 }}>{t}</p>)}
            <div style={{ marginTop: 26 }}>
              <div style={{ fontWeight: 800, color: DARK, marginBottom: 12, fontSize: 15 }}>Ideal for</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {s.idealFor.map(x => <span key={x} className="spec-chip" style={{ fontSize: 13.5, padding: "7px 12px" }}>{x}</span>)}
              </div>
            </div>
          </div>
          <div className="incl-card">
            <div style={{ fontWeight: 800, fontSize: 19, color: DARK, marginBottom: 20, letterSpacing: "-0.02em" }}>What's included</div>
            <div style={{ display: "grid", gap: 14 }}>
              {s.included.map(x => (
                <div key={x} className="incl-li"><span className="ok"><Icon name="check" size={13} color="#10B981" /></span>{x}</div>
              ))}
            </div>
            <button className="btn-grad" onClick={book} style={{ width: "100%", borderRadius: 14, padding: "14px 0", fontSize: 15, marginTop: 26 }}>Get a Quote</button>
          </div>
        </div>
      </Section>

      <Section>
        <Head label="Our process" title="How we work" />
        <div className="steps">
          {s.steps.map(([t, d], i) => (
            <div key={t} className="step">
              <div className="step-n">{i + 1}</div>
              <div style={{ fontWeight: 800, fontSize: 17, color: DARK, marginBottom: 8 }}>{t}</div>
              <p style={{ fontSize: 14.5, color: GRAY, lineHeight: 1.65 }}>{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section bg="#fff">
        <Head label="Related" title="Related services" />
        <div className="rel-grid">
          {s.related.map(slug => <ServiceCard key={slug} s={serviceBySlug[slug]} navigate={navigate} />)}
        </div>
      </Section>

      <CtaBand navigate={navigate} hub={hub} title={`Ready to talk about ${s.title.toLowerCase()}?`} text="Tell us what you need and we'll come back with a clear plan, the right hardware and a quote." button="Book a Consultation" onClick={book} />
    </>
  );
}

const journey = [
  { icon: "award", when: "June 2019", title: "OviyaTech is founded", text: "OviyaTech Ltd is incorporated in London, England, with a simple goal: supply genuine, premium technology with honest, expert advice." },
  { icon: "shoppingCart", when: "Growing", title: "Premium tech for thousands of customers", text: "We build our reputation supplying laptops, smartphones, tablets, audio and TVs from brands like Apple, Samsung, Sony and Dell — always genuine, always with full manufacturer warranty — serving more than 10,000 customers." },
  { icon: "zap", when: "Specialising", title: "Graphics cards & high-performance hardware", text: "We focus on the hardware that powers gaming, creative work and AI: graphics cards from ASUS, GIGABYTE, PNY, MSI and Sapphire, NVIDIA RTX PRO workstation GPUs and data centre accelerators." },
  { icon: "server", when: "Today", title: "System builders", text: "Today OviyaTech designs and builds complete systems — custom gaming computers and workstations, GPU servers and full data centre environments — and manages the project from specification to handover." },
];

const values = [
  { icon: "shield", title: "Genuine hardware", text: "Every product is 100% genuine with full manufacturer warranty." },
  { icon: "user", title: "Expert advice", text: "We specify systems around your workload, not a sales target." },
  { icon: "layers", title: "End-to-end delivery", text: "From parts list to tested, documented handover — one team." },
  { icon: "recycle", title: "Responsible retirement", text: "Buyback, reuse and recycling when equipment is replaced." },
];

export function AboutPage({ navigate, requestQuote }) {
  return (
    <>
      <HeroShell img={IMG.gamingPc} alt="Custom-built high-performance PC">
        <div className="crumbs"><Link to="/" navigate={navigate}>Home</Link><span>/</span><span style={{ color: "#fff" }}>Our Story</span></div>
        <span className="pill"><span className="pill-tag">Since 2019</span>London, United Kingdom</span>
        <h1 className="page-h1">We are <span className="grad-text">system builders.</span></h1>
        <p className="hero-sub">From a London technology supplier to a team that builds complete systems — custom gaming computers, professional workstations and data centres. This is the OviyaTech story.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 32 }}>
          <Link to="/custom-pcs" navigate={navigate} className="btn-grad" style={{ borderRadius: 999, padding: "15px 26px", fontSize: 15 }}>Build a Gaming PC</Link>
          <Link to="/business-it" navigate={navigate} style={{ background: "rgba(255,255,255,.06)", color: "#fff", border: "1px solid rgba(255,255,255,.22)", borderRadius: 999, padding: "14px 24px", fontWeight: 700, fontSize: 15 }}>Business IT</Link>
        </div>
      </HeroShell>

      <Section bg="#fff">
        <div className="two-col" style={{ alignItems: "center" }}>
          <div>
            <span className="section-label">Who we are</span>
            <h2 className="h2" style={{ margin: "10px 0 20px" }}>Built in London, built around performance</h2>
            <p style={{ color: "#4B5563", fontSize: 17, lineHeight: 1.8, marginBottom: 16 }}>OviyaTech was founded in June 2019 and is based in London. We started by supplying premium technology and have grown into system builders — the team businesses and enthusiasts call when they need a machine, or an entire environment, built properly.</p>
            <p style={{ color: "#4B5563", fontSize: 17, lineHeight: 1.8, marginBottom: 16 }}>Whether it's a single gaming PC or racks of GPU servers, we bring the same approach: understand the workload, choose compatible, genuine hardware, build it carefully, test it, and hand it over documented and ready to use.</p>
          </div>
          <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[["2019", "Founded in London"], ["10K+", "Customers served"], ["15+", "Leading brands"], ["100%", "Genuine hardware"]].map(([n, l]) => (
              <div key={l} style={{ background: "#FAFAF7", border: "1px solid #ECEAF2", borderRadius: 22, padding: "28px 22px" }}>
                <div className="grad-text" style={{ fontSize: "2.4rem", fontWeight: 800, letterSpacing: "-0.04em" }}>{n}</div>
                <div style={{ color: GRAY, fontWeight: 600, fontSize: 14 }}>{l}{n !== "2019" && <CheckMe />}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <Head label="Our journey" title="How OviyaTech got here" />
        <div className="tl" style={{ maxWidth: 860 }}>
          {journey.map(j => (
            <div key={j.title} className="tl-item">
              <div className="tl-dot"><Icon name={j.icon} size={20} color={PURPLE} /></div>
              <div className="tl-card">
                <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "1.5px", textTransform: "uppercase", color: "#EC4899" }}>{j.when}{j.when === "Growing" && <CheckMe />}</div>
                <div style={{ fontWeight: 800, fontSize: 19, color: DARK, margin: "6px 0 8px", letterSpacing: "-0.02em" }}>{j.title}</div>
                <p style={{ color: GRAY, fontSize: 15, lineHeight: 1.7 }}>{j.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section bg="#fff">
        <Head label="What we build" title="Gaming computers or data centres" lead="Two very different builds, one approach: specify it right, build it carefully, test it and hand it over ready to use." />
        <div className="build-grid">
          {builds.map(slug => <BuildCard key={slug} s={serviceBySlug[slug]} navigate={navigate} />)}
        </div>
      </Section>

      <Section>
        <Head label="What we stand for" title={<>How we work <CheckMe /></>} />
        <div className="value-grid">
          {values.map(v => (
            <div key={v.title} className="step">
              <div className="ico-box"><Icon name={v.icon} size={22} color={PURPLE} /></div>
              <div style={{ fontWeight: 800, fontSize: 17, color: DARK, marginBottom: 6 }}>{v.title}</div>
              <p style={{ fontSize: 14.5, color: GRAY, lineHeight: 1.65 }}>{v.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand navigate={navigate} title="Let's build something together" text="Tell us about the gaming PC, workstation or data centre you have in mind — we'll come back with a plan and a quote." button="Start a Project" onClick={() => requestQuote("Hi OviyaTech, I'd like to start a project. Here's what I have in mind: ")} />
    </>
  );
}
