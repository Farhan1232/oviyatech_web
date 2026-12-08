import { Icon } from "./Icon.jsx";
import { DRAFT } from "./site.js";

export const DARK = "#0F0A1E";
export const GRAY = "#6B7280";
export const PURPLE = "#8B5CF6";

export const Link = ({ to, hash, navigate, children, ...rest }) => (
  <a href={hash ? `${to}#${hash}` : to} onClick={e => { e.preventDefault(); navigate(to, hash); }} {...rest}>{children}</a>
);

export const Section = ({ bg = "#FAFAF7", children, pad = "90px 24px", id }) => (
  <section id={id} className="section-pad" style={{ background: bg, padding: pad }}>
    <div className="wrap">{children}</div>
  </section>
);

export const Head = ({ label, title, lead, center, light }) => (
  <div style={{ marginBottom: 36, textAlign: center ? "center" : "left" }}>
    {label && <span className="section-label">{label}</span>}
    <h2 className="h2" style={{ marginTop: 10, color: light ? "#fff" : undefined }}>{title}</h2>
    {lead && <p className="lead" style={{ ...(center ? { margin: "12px auto 0" } : {}), ...(light ? { color: "rgba(255,255,255,.7)" } : {}) }}>{lead}</p>}
  </div>
);

export const Check = ({ children, light }) => (
  <div className="incl-li" style={light ? { color: "rgba(255,255,255,.85)" } : undefined}>
    <span className="ok" style={light ? { background: "rgba(52,211,153,.18)" } : undefined}><Icon name="check" size={13} color={light ? "#34D399" : "#10B981"} /></span>{children}
  </div>
);

// Dark page header with a picture on the right (used by Custom PCs, Business IT).
export const PageHero = ({ crumbs, navigate, tag, title, sub, img, alt, children, contain }) => (
  <section className="page-hero">
    <div className="hero-grid" />
    <div className="hero-glow1" />
    <div className="hero-glow2" />
    <div className="page-hero-inner">
      <div style={{ animation: "slideUp .7s ease" }}>
        <div className="crumbs"><Link to="/" navigate={navigate}>Home</Link><span>/</span><span style={{ color: "#fff" }}>{crumbs}</span></div>
        {tag && <span className="pill"><span className="pill-tag">{tag[0]}</span>{tag[1]}</span>}
        <h1 className="page-h1">{title}</h1>
        <p className="hero-sub">{sub}</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 32 }}>{children}</div>
      </div>
      <div className="page-frame" style={contain ? { background: "#fff" } : undefined}>
        <img src={img} alt={alt} fetchPriority="high" style={contain ? { objectFit: "contain", padding: "4%" } : undefined} />
      </div>
    </div>
  </section>
);

// Light page header with no picture (Shop, Support, Request a Quote).
export const LightHead = ({ crumbs, navigate, title, sub, children }) => (
  <section className="light-head">
    <div className="wrap">
      <div className="crumbs crumbs-dark"><Link to="/" navigate={navigate}>Home</Link><span>/</span><span style={{ color: DARK }}>{crumbs}</span></div>
      <h1 className="light-h1">{title}</h1>
      {sub && <p className="lead" style={{ maxWidth: 720 }}>{sub}</p>}
      {children}
    </div>
  </section>
);

export const BtnPrimary = ({ children, onClick, style, icon }) => (
  <button className="btn-grad" onClick={onClick} style={{ borderRadius: 999, padding: "15px 28px", fontSize: 15, display: "inline-flex", alignItems: "center", gap: 8, ...style }}>
    {icon && <Icon name={icon} size={17} color="#fff" />}{children}
  </button>
);
export const BtnGhostLight = ({ children, onClick }) => (
  <button onClick={onClick} style={{ background: "rgba(255,255,255,.06)", color: "#fff", border: "1px solid rgba(255,255,255,.22)", borderRadius: 999, padding: "14px 26px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "inherit" }}>{children}</button>
);
export const BtnGhost = ({ children, onClick, style }) => (
  <button className="btn-ghost-dark" onClick={onClick} style={{ borderRadius: 999, padding: "14px 24px", fontSize: 15, ...style }}>{children}</button>
);

// Yellow draft tag for facts the client still has to confirm (see DRAFT in site.js).
export const CheckMe = ({ style }) => DRAFT ? <span className="checkme" title="Draft — to be confirmed by Oviya before going live" style={style}>Check with me</span> : null;

// One product tile, used for phones, graphics cards and everything else.
// Button rule: a confirmed price you can pay online -> Add to Basket; otherwise -> Request a Price.
export const ProductCard = ({ p, onOpen, onAdd, onPrice, onCompare }) => (
  <div className="gpu-card">
    <div className="gpu-img" onClick={() => onOpen(p)} style={{ cursor: "pointer", background: p.photo ? "#fff" : "#F3F2F7" }}>
      <img src={p.img} alt={p.name} loading="lazy" style={{ objectFit: p.photo ? "contain" : "cover" }} />
      {p.segment && <span className="seg-tag">{p.segment}</span>}
      {p.badge && <span className="badge-tag">{p.badge}</span>}
    </div>
    <div style={{ padding: "18px 18px 20px", display: "flex", flexDirection: "column", flex: 1 }}>
      <div style={{ fontSize: 12, fontWeight: 800, color: PURPLE, letterSpacing: ".5px", textTransform: "uppercase" }}>{p.brand}</div>
      <h3 style={{ fontWeight: 700, fontSize: 15.5, color: DARK, lineHeight: 1.4, margin: "6px 0 8px", letterSpacing: "-0.01em", flex: 1 }}>{p.name}</h3>
      {p.detail && <div style={{ marginBottom: 12 }}><span className="spec-chip key-detail">{p.detail}</span></div>}
      {p.price
        ? <div style={{ marginBottom: 12 }}><span style={{ fontWeight: 800, fontSize: 18, color: DARK }}>£{p.price.toLocaleString("en-GB")}</span> <span style={{ fontSize: 13, fontWeight: 700, color: p.stock === "In stock" ? "#059669" : "#B45309" }}>· {p.stock}</span></div>
        : <div style={{ fontSize: 13, color: GRAY, fontWeight: 600, marginBottom: 12 }}>Price &amp; stock confirmed on request</div>}
      <div className="btn-row" style={{ display: "flex", gap: 8 }}>
        {onCompare
          ? <button className="btn-view" style={{ flex: 1 }} onClick={() => onCompare(p)}><Icon name="layers" size={14} color="currentColor" /> Compare</button>
          : <button className="btn-view" style={{ flex: 1 }} onClick={() => onOpen(p)}><Icon name="eye" size={14} color="currentColor" /> Details</button>}
        {p.price
          ? <button className="btn-cart" style={{ flex: 1.3 }} onClick={() => onAdd(p)}><Icon name="shoppingCart" size={14} color="#fff" /> Add to Basket</button>
          : <button className="btn-cart" style={{ flex: 1.3 }} onClick={() => onPrice(p)}><Icon name="mail" size={14} color="#fff" /> Request a Price</button>}
      </div>
    </div>
  </div>
);

export const siteCss = `
  .checkme{display:inline-flex;align-items:center;gap:4px;vertical-align:middle;margin-left:8px;background:#FEF3C7;color:#92400E;border:1px dashed #F59E0B;font-size:11px;font-weight:800;letter-spacing:.3px;padding:2px 8px;border-radius:999px;white-space:nowrap;text-transform:none;font-family:Inter,sans-serif;line-height:1.5;}
  .key-detail{background:#F3EEFF!important;border-color:#E4D9FF!important;color:#5B21B6!important;font-weight:700!important;}
  .filters{display:grid;gap:12px;margin-top:26px;}
  .filter-row{display:grid;grid-template-columns:120px 1fr;gap:12px;align-items:start;}
  .filter-lab{font-size:12px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:#6B7280;padding-top:9px;}
  .use-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:30px;}
  .use-card{display:grid;grid-template-columns:auto 1fr auto;gap:14px;align-items:center;text-align:left;background:#fff;border:2px solid #ECEAF2;border-radius:20px;padding:20px;cursor:pointer;font-family:inherit;transition:all .2s;box-shadow:0 8px 28px rgba(15,10,30,.05);}
  .use-card:hover{border-color:#C4B5FD;}
  .use-card.on{border-color:#8B5CF6;box-shadow:0 0 0 4px rgba(139,92,246,.14),0 14px 40px rgba(76,29,149,.12);}
  .use-ico{width:52px;height:52px;border-radius:15px;background:#F3EEFF;display:flex;align-items:center;justify-content:center;}
  .use-card.on .use-ico{background:linear-gradient(135deg,#F97316,#EC4899,#8B5CF6);}
  .use-t{display:block;font-weight:800;font-size:17px;color:#0F0A1E;}
  .use-d{display:block;font-size:14px;color:#6B7280;line-height:1.45;margin-top:3px;}
  .use-tick{width:26px;height:26px;border-radius:50%;border:2px solid #E4E1EC;display:flex;align-items:center;justify-content:center;}
  .use-card.on .use-tick{background:#8B5CF6;border-color:#8B5CF6;}
  .flow{display:flex;flex-wrap:wrap;gap:10px 14px;margin-top:18px;justify-content:center;}
  .flow-i{display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:700;color:#374151;}
  .flow-i .mini-n{width:24px;height:24px;font-size:12px;border-radius:7px;}
  .part-why{display:block;color:rgba(255,255,255,.55);font-size:13px;line-height:1.5;margin-top:3px;}
  .biz-hero{background:linear-gradient(180deg,#F4F1FB 0%,#FAFAF7 100%);padding:120px 24px 60px;border-bottom:1px solid #EDE9E3;}
  .biz-fig{margin:6px 0 0;}
  .biz-fig img{width:100%;aspect-ratio:21/8;object-fit:cover;border-radius:28px;display:block;box-shadow:0 30px 80px rgba(15,10,30,.16);}
  .biz-fig figcaption{font-size:13px;color:#6B7280;font-style:italic;margin-top:10px;}
  .biz-intro{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;flex-wrap:wrap;margin-top:28px;}
  .biz-intro .light-h1{max-width:760px;}
  .svc-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;}
  .svc-card{display:flex;flex-direction:column;background:#fff;border:1px solid #ECEAF2;border-radius:22px;padding:26px;box-shadow:0 8px 28px rgba(15,10,30,.04);}
  .svc-need{margin:0 0 16px;padding:12px 16px;background:#FAF7FF;border-left:3px solid #8B5CF6;border-radius:10px;font-style:italic;color:#4C1D95;font-size:15px;line-height:1.5;}
  .fin-strip{display:flex;align-items:center;gap:18px;margin-top:22px;padding:20px 24px;background:#FAF7FF;border:1px solid #ECE4FF;border-radius:22px;color:#0F0A1E;transition:border-color .3s,box-shadow .3s;}
  .fin-strip:hover{border-color:#8B5CF6;box-shadow:0 14px 40px rgba(139,92,246,.12);}
  .fin-strip strong{display:block;font-size:17px;font-weight:800;margin-bottom:3px;}
  .fin-strip span span{color:#4B5563;font-size:14.5px;line-height:1.55;}
  @media(max-width:600px){.fin-strip{flex-wrap:wrap;padding:18px;}}
  .fin-facts{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;}
  .fin-fact{background:#FAF7FF;border:1px solid #ECE4FF;border-radius:22px;padding:28px;}
  .fin-big{font-size:2.6rem;font-weight:800;letter-spacing:-0.04em;line-height:1;margin-bottom:12px;min-height:40px;background:linear-gradient(135deg,#F97316,#EC4899,#8B5CF6);-webkit-background-clip:text;background-clip:text;color:transparent;}
  .fin-lab{font-weight:800;font-size:17px;color:#0F0A1E;margin-bottom:6px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
  .fin-fact p{color:#4B5563;font-size:14.5px;line-height:1.6;}
  .fin-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;}
  .fin-card{color:inherit;transition:transform .3s,box-shadow .3s,border-color .3s;}
  .fin-card:hover{transform:translateY(-5px);border-color:#8B5CF6;box-shadow:0 20px 50px rgba(139,92,246,.14);}
  .steps.fin-steps{grid-template-columns:repeat(3,1fr);}
  @media(max-width:980px){.fin-grid{grid-template-columns:1fr 1fr;}.steps.fin-steps{grid-template-columns:1fr;}}
  @media(max-width:600px){.fin-facts,.fin-grid{grid-template-columns:1fr;}}
  .svc-lab{font-size:11.5px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase;color:#9CA3AF;margin-bottom:6px;}
  .quote-split{display:grid;grid-template-columns:1fr 1.25fr;gap:48px;align-items:start;}
  .handover{display:flex;gap:18px;align-items:flex-start;margin-top:22px;background:#fff;border:1px solid #ECEAF2;border-radius:22px;padding:24px 26px;}
  .guide-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;align-items:start;}
  .guide{background:#fff;border:1px solid #ECEAF2;border-radius:20px;overflow:hidden;}
  .guide img{width:100%;height:180px;object-fit:cover;display:block;}
  @media(max-width:980px){.use-grid{grid-template-columns:1fr;}.svc-cards,.guide-grid{grid-template-columns:1fr 1fr;}.quote-split{grid-template-columns:1fr;gap:28px;}.biz-fig img{aspect-ratio:16/9;}}
  @media(max-width:600px){.filter-row{grid-template-columns:1fr;gap:6px;}.filter-lab{padding-top:0;}.svc-cards,.guide-grid{grid-template-columns:1fr;}.biz-hero{padding:104px 16px 44px;}.biz-fig img{border-radius:20px;aspect-ratio:4/3;}.handover{flex-direction:column;}}
  .light-head{background:linear-gradient(180deg,#F4F1FB 0%,#FAFAF7 100%);padding:128px 24px 46px;border-bottom:1px solid #EDE9E3;}
  .light-h1{font-size:clamp(2.1rem,4.4vw,3.4rem);font-weight:800;letter-spacing:-0.04em;line-height:1.06;color:#0F0A1E;margin:6px 0 6px;}
  .crumbs-dark{color:#9CA3AF!important;}
  .crumbs-dark a{color:#6B7280!important;}
  .crumbs-dark a:hover{color:#0F0A1E!important;}

  /* Home: three doors */
  .home-hero{position:relative;overflow:hidden;background:linear-gradient(180deg,#F3EEFF 0%,#FBF7F3 55%,#FAFAF7 100%);padding:112px 24px 64px;}
  .home-hero::before{content:"";position:absolute;width:620px;height:620px;right:-180px;top:-240px;border-radius:50%;background:radial-gradient(circle,rgba(139,92,246,.20),transparent 65%);}
  .home-hero::after{content:"";position:absolute;width:520px;height:520px;left:-200px;top:120px;border-radius:50%;background:radial-gradient(circle,rgba(249,115,22,.13),transparent 65%);}
  .home-h1{font-size:clamp(1.9rem,3.7vw,3.3rem);font-weight:800;letter-spacing:-0.04em;line-height:1.08;color:#0F0A1E;max-width:1100px;margin:0 auto 14px;text-align:center;text-wrap:balance;}
  .home-sub{font-size:clamp(1rem,1.5vw,1.2rem);color:#4B5563;line-height:1.6;max-width:680px;margin:0 auto;text-align:center;}
  .path-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:34px;position:relative;z-index:1;}
  .path-card{display:flex;flex-direction:column;background:#fff;border:1px solid #ECEAF2;border-radius:28px;overflow:hidden;color:#0F0A1E;box-shadow:0 14px 44px rgba(15,10,30,.07);transition:transform .3s,box-shadow .3s,border-color .3s;cursor:pointer;text-align:left;font-family:inherit;padding:0;}
  .path-card:hover{transform:translateY(-6px);box-shadow:0 28px 70px rgba(76,29,149,.18);border-color:#D8CCFB;}
  .path-img{aspect-ratio:16/9;overflow:hidden;background:#fff;position:relative;}
  .path-img img{width:100%;height:100%;display:block;transition:transform .6s;}
  .path-card:hover .path-img img{transform:scale(1.04);}
  .path-who{position:absolute;left:14px;bottom:14px;background:rgba(15,10,30,.78);color:#fff;font-size:12px;font-weight:700;padding:6px 12px;border-radius:999px;backdrop-filter:blur(6px);}
  .path-body{padding:20px 22px 22px;display:flex;flex-direction:column;flex:1;}
  .path-title{font-size:21px;font-weight:800;letter-spacing:-0.03em;display:flex;align-items:center;gap:10px;}
  .path-text{color:#4B5563;font-size:15.5px;line-height:1.55;margin:6px 0 16px;flex:1;}
  .path-cta{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:14px;padding:14px 18px;font-weight:800;font-size:15px;color:#fff;background:linear-gradient(135deg,#F97316,#EC4899,#8B5CF6);}
  .trust-row{display:flex;justify-content:center;gap:30px;flex-wrap:wrap;margin-top:34px;position:relative;z-index:1;}
  .trust-i{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600;color:#374151;}

  .band{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center;}
  .band-img{border-radius:28px;overflow:hidden;aspect-ratio:4/3;box-shadow:0 30px 80px rgba(15,10,30,.14);background:#fff;}
  .band-img img{width:100%;height:100%;object-fit:cover;display:block;}
  .mini-steps{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:26px 0 30px;}
  .mini-step{display:flex;gap:12px;align-items:flex-start;}
  .mini-n{width:30px;height:30px;border-radius:9px;background:#0F0A1E;color:#fff;font-weight:800;font-size:14px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
  .phone-trio{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;}
  .phone-tile{background:#fff;border:1px solid #ECEAF2;border-radius:22px;overflow:hidden;cursor:pointer;transition:transform .3s,box-shadow .3s;text-align:left;font-family:inherit;padding:0;}
  .phone-tile:hover{transform:translateY(-5px);box-shadow:0 22px 55px rgba(76,29,149,.14);}
  .phone-tile img{width:100%;aspect-ratio:4/3;object-fit:contain;display:block;background:#fff;}
  .setup-band{position:relative;border-radius:32px;overflow:hidden;min-height:440px;display:flex;align-items:flex-end;color:#fff;}
  .setup-band img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
  .setup-band::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(7,6,14,.92) 0%,rgba(7,6,14,.72) 45%,rgba(7,6,14,.15) 100%);}
  .setup-inner{position:relative;z-index:1;padding:56px;max-width:640px;}

  /* Shop */
  .shop-bar{display:flex;gap:8px;flex-wrap:wrap;margin-top:28px;}
  .cmp-wrap{background:#fff;border:1px solid #ECEAF2;border-radius:28px;padding:30px;box-shadow:0 14px 44px rgba(15,10,30,.06);}
  .cmp-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;}
  .cmp{width:100%;border-collapse:separate;border-spacing:0;min-width:720px;}
  .cmp th,.cmp td{padding:14px 16px;text-align:left;vertical-align:top;font-size:14.5px;line-height:1.5;border-bottom:1px solid #F0EEF5;}
  .cmp td{color:#374151;}
  .cmp th[scope=row]{color:#6B7280;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:.6px;width:170px;white-space:nowrap;}
  .cmp tr:last-child td,.cmp tr:last-child th{border-bottom:none;}
  .cmp-head{display:flex;flex-direction:column;gap:10px;}
  .cmp-head img{width:100%;max-width:240px;aspect-ratio:4/3;object-fit:contain;background:#fff;border-radius:14px;}
  .cmp-sel{width:100%;padding:10px 12px;border:1.5px solid #E4E1EC;border-radius:12px;font-family:inherit;font-weight:700;font-size:14px;color:#0F0A1E;background:#fff;cursor:pointer;}
  .cmp-sel:focus{outline:none;border-color:#8B5CF6;}
  .prod-grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;}

  /* Custom PC planner */
  .planner{display:grid;grid-template-columns:1.15fr 1fr;gap:28px;align-items:start;}
  .plan-card{background:#fff;border:1px solid #ECEAF2;border-radius:26px;padding:28px;box-shadow:0 10px 40px rgba(15,10,30,.05);}
  .plan-step{margin-bottom:26px;}
  .plan-step:last-child{margin-bottom:0;}
  .plan-q{font-weight:800;font-size:16.5px;color:#0F0A1E;margin-bottom:12px;display:flex;align-items:center;gap:10px;}
  .plan-n{width:28px;height:28px;border-radius:8px;background:linear-gradient(135deg,#F97316,#EC4899,#8B5CF6);color:#fff;font-size:13px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;}
  .opt-row{display:flex;gap:8px;flex-wrap:wrap;}
  .opt{border:1.5px solid #E7E4EE;background:#fff;font-family:inherit;font-weight:600;font-size:14px;color:#374151;padding:9px 14px;border-radius:12px;cursor:pointer;transition:all .15s;}
  .opt:hover{border-color:#8B5CF6;}
  .opt.on{background:#0F0A1E;border-color:#0F0A1E;color:#fff;}
  .budget{width:100%;accent-color:#EC4899;height:6px;cursor:pointer;}
  .build-out{position:sticky;top:92px;background:#0F0A1E;color:#fff;border-radius:26px;padding:28px;box-shadow:0 30px 80px rgba(76,29,149,.25);}
  .part{display:grid;grid-template-columns:118px 1fr;gap:12px;padding:11px 0;border-bottom:1px solid rgba(255,255,255,.09);font-size:14.5px;}
  .part:last-of-type{border-bottom:none;}
  .part-k{color:rgba(255,255,255,.5);font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:.8px;padding-top:2px;}
  .note{background:rgba(249,115,22,.14);border:1px solid rgba(249,115,22,.35);color:#FED7AA;border-radius:14px;padding:12px 14px;font-size:13.5px;line-height:1.55;margin-top:14px;}

  /* Business IT */
  .tile-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;}
  .tile{background:#fff;border:1px solid #ECEAF2;border-radius:22px;padding:26px;}

  /* Support */
  .help-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;}
  .faq{border:1px solid #ECEAF2;border-radius:18px;background:#fff;margin-bottom:12px;overflow:hidden;}
  .faq summary{cursor:pointer;list-style:none;padding:18px 22px;font-weight:700;font-size:16px;color:#0F0A1E;display:flex;justify-content:space-between;gap:16px;align-items:center;}
  .faq summary::-webkit-details-marker{display:none;}
  .faq summary::after{content:"+";font-size:22px;color:#8B5CF6;font-weight:600;line-height:1;}
  .faq[open] summary::after{content:"–";}
  .faq p{padding:0 22px 20px;color:#4B5563;font-size:15px;line-height:1.75;}

  /* Forms */
  .form-card{background:#fff;border-radius:24px;padding:34px;box-shadow:0 8px 40px rgba(0,0,0,.07);border:1px solid #EDE9E3;}
  .f-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
  .f-lab{display:block;font-weight:700;font-size:13px;color:#374151;margin-bottom:6px;}
  .f-in{width:100%;padding:13px 16px;border:1.5px solid #EDE9E3;border-radius:12px;font-size:15px;outline:none;font-family:inherit;transition:border-color .2s;background:#fff;color:#1A1035;}
  .f-in:focus{border-color:#8B5CF6;}
  .type-row{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;}
  .type-opt{border:1.5px solid #E7E4EE;border-radius:14px;padding:14px;cursor:pointer;background:#fff;font-family:inherit;text-align:left;display:flex;gap:10px;align-items:center;font-weight:700;font-size:14px;color:#1A1035;transition:all .15s;}
  .type-opt.on{border-color:#8B5CF6;background:#F5F1FF;box-shadow:0 0 0 3px rgba(139,92,246,.12);}

  /* Nav additions */
  .nav-basket{position:relative;display:inline-flex;align-items:center;gap:8px;background:#fff;border:1.5px solid #E4E1EC;border-radius:999px;padding:9px 16px;font-family:inherit;font-weight:700;font-size:14px;color:#1A1035;cursor:pointer;transition:border-color .2s;}
  .nav-basket:hover{border-color:#8B5CF6;}
  .basket-n{background:#EC4899;color:#fff;border-radius:999px;min-width:20px;height:20px;padding:0 6px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;}

  @media(max-width:1080px){.prod-grid4{grid-template-columns:repeat(3,1fr);}.planner{grid-template-columns:1fr;}.build-out{position:static;}}
  @media(max-width:980px){.path-grid{grid-template-columns:1fr;max-width:560px;margin-left:auto;margin-right:auto;}.band{grid-template-columns:1fr;gap:32px;}.band.flip .band-img{order:-1;}.tile-grid,.help-grid{grid-template-columns:1fr 1fr;}.setup-inner{padding:36px 28px;}}
  @media(max-width:760px){.prod-grid4{grid-template-columns:1fr 1fr;gap:12px;}.phone-trio{grid-template-columns:1fr;}.type-row{grid-template-columns:1fr 1fr;}.basket-label{display:none;}.nav-quote{display:inline-flex!important;padding:10px 14px!important;}.nav-quote .q-long{display:none;}.nav-quote .q-short{display:inline!important;}}
  @media(max-width:560px){.home-hero{padding:92px 14px 40px!important;}.home-h1{font-size:1.75rem;margin-bottom:10px;}.home-sub{font-size:15px;line-height:1.5;}.path-grid{gap:12px;margin-top:20px;}.path-card{display:grid;grid-template-columns:96px 1fr;border-radius:20px;}.path-img{aspect-ratio:auto;height:100%;min-height:96px;}.path-img img[style*="contain"]{padding:6px!important;}.path-body{padding:14px 14px 14px 4px;}.path-title{font-size:17px;gap:6px;}.path-title svg{display:none;}.path-text{font-size:13.5px;margin:4px 0 10px;}.path-cta{padding:10px 12px;font-size:14px;border-radius:11px;}.tile-grid,.help-grid,.f-grid,.mini-steps{grid-template-columns:1fr;}.form-card,.cmp-wrap,.plan-card{padding:22px 18px;}.home-hero{padding:112px 16px 56px;}.light-head{padding:112px 16px 36px;}.trust-row{gap:14px 22px;}.setup-band{min-height:0;}.prod-grid4{grid-template-columns:1fr 1fr;gap:10px;}.prod-grid4 .gpu-card>div:last-child{padding:12px 12px 14px!important;}.prod-grid4 h3{font-size:14px!important;}.prod-grid4 .card-sub,.prod-grid4 .spec-chip:not(.key-detail){display:none;}.prod-grid4 .btn-row{flex-direction:column;gap:6px!important;}.prod-grid4 .seg-tag{display:none;}.nav-quote .q-long{display:none;}.nav-quote .q-short{display:inline!important;}}
`;
