import { useState, useEffect } from "react";
import { Icon } from "./Icon.jsx";
import { serviceBySlug } from "./serviceData.js";
import { ServicePage, AboutPage, pageCss } from "./Pages.jsx";
import { siteCss } from "./ui.jsx";
import { HomePage } from "./Home.jsx";
import { ShopPage, GraphicsCardsPage } from "./Shop.jsx";
import { CheckMe } from "./ui.jsx";
import { CustomPCsPage } from "./CustomPCs.jsx";
import { BusinessITPage } from "./BusinessIT.jsx";
import { SupportPage } from "./Support.jsx";
import { QuotePage } from "./Quote.jsx";
import { FinancePage } from "./Finance.jsx";
import { ADDRESS, EMAIL } from "./site.js";

const C = {
  purple: "#8B5CF6",
  purpleDark: "#6D28D9",
  pink: "#EC4899",
  orange: "#F97316",
  grad: "linear-gradient(135deg, #F97316 0%, #EC4899 50%, #8B5CF6 100%)",
  dark: "#0F0A1E",
  cream: "#FAFAF7",
  white: "#FFFFFF",
  text: "#1A1035",
  textGray: "#6B7280",
  border: "#EDE9E3",
};

const LOGO_FULL = "/image/logo-full.png";
const LOGO_MARK = "/image/logo-mark.png";

// The four places every visitor can go, as the brief asks: Shop, Custom PCs, Business IT, Support.
const NAV = [["/shop", "Shop"], ["/custom-pcs", "Custom PCs"], ["/business-it", "Business IT"], ["/finance", "Finance"], ["/support", "Support"]];
const PAGES = { "/": "home", "/shop": "shop", "/shop/graphics-cards": "gpus", "/custom-pcs": "pcs", "/business-it": "business", "/finance": "finance", "/support": "support", "/quote": "quote", "/about": "about" };
const TITLES = {
  home: "Oviya | Phones, Custom Gaming PCs & Business IT — London",
  shop: "Shop electronics: phones, laptops & more | Oviya",
  gpus: "Graphics cards: gaming, workstation & data centre | Oviya",
  pcs: "Custom Gaming PCs, built in London | Oviya",
  business: "Business IT — servers, storage & networks installed | Oviya",
  finance: "Business Financing — spread the cost of your IT | Oviya",
  support: "Support — delivery, returns & warranty | Oviya",
  quote: "Request a Quote or Book a Consultation | Oviya",
  about: "Our Story — System Builders | Oviya",
};
// Old single-page anchors (/#gpus etc.) now live on their own pages.
const LEGACY = { gpus: "/shop/graphics-cards", products: "/shop", brands: "/shop", services: "/business-it", platforms: "/business-it", financing: "/finance", finance: "/finance", contact: "/support", blog: "/support", about: "/about" };

const parseRoute = () => {
  const h = window.location.hash.slice(1);
  if (window.location.pathname === "/" && LEGACY[h]) window.history.replaceState({}, "", LEGACY[h]);
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (PAGES[path]) return { page: PAGES[path] };
  const m = path.match(/^\/services\/([\w-]+)$/);
  if (m && serviceBySlug[m[1]]) return { page: "service", slug: m[1] };
  return { page: "home" };
};

const CloseBtn = ({ onClick }) => (
  <button
    onClick={onClick}
    style={{
      position:"absolute",top:16,right:16,
      background:"#DC2626",border:"2px solid #FFFFFF",cursor:"pointer",
      borderRadius:"50%",width:44,height:44,
      display:"flex",alignItems:"center",justifyContent:"center",
      zIndex:9999,flexShrink:0,
      boxShadow:"0 4px 15px rgba(0,0,0,0.3)",
      fontSize:24,fontWeight:900,color:"#FFFFFF",transition:"all 0.2s",
    }}
    onMouseEnter={e=>{e.currentTarget.style.background="#B91C1C";e.currentTarget.style.transform="scale(1.1)";}}
    onMouseLeave={e=>{e.currentTarget.style.background="#DC2626";e.currentTarget.style.transform="scale(1)";}}
  >✕</button>
);

const ModalWrapper = ({ show, onClose, wide, product, blog, children }) => {
  if(!show) return null;
  return (
    <div className="dialog-backdrop" onClick={onClose}>
      <div
        className={`dialog-box${wide?" dlg-wide":""}${product?" dlg-product":""}${blog?" dlg-blog":""}`}
        style={{overflowY:"auto",maxHeight:"92vh",paddingTop:60,paddingBottom:30,paddingLeft:36,paddingRight:36,position:"relative"}}
        onClick={e=>e.stopPropagation()}
      >
        <CloseBtn onClick={onClose}/>
        {children}
      </div>
    </div>
  );
};

export default function OviyaTech() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [toast, setToast] = useState("");
  const [route, setRoute] = useState(parseRoute);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showCookie, setShowCookie] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [prefill, setPrefill] = useState({ type: "consultation", message: "", nonce: 0 });

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  useEffect(() => { const fn = () => setRoute(parseRoute()); window.addEventListener("popstate", fn); return () => window.removeEventListener("popstate", fn); }, []);
  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (!h) return;
    setTimeout(() => document.getElementById(h)?.scrollIntoView(), 150);
  }, []);
  useEffect(() => {
    document.title = route.page === "service" ? `${serviceBySlug[route.slug].title} | Oviya` : TITLES[route.page];
  }, [route]);
  useEffect(() => { const fn = () => setScrolled(window.scrollY > 30); window.addEventListener("scroll", fn); return () => window.removeEventListener("scroll", fn); }, []);

  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 3000); };
  const addToCart = p => {
    setCart(prev => { const ex = prev.find(i => i.id === p.id); if (ex) return prev.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i); return [...prev, { ...p, qty: 1 }]; });
    showToast(`${p.name} added to your basket`);
  };
  const removeFromCart = id => setCart(prev => prev.filter(i => i.id !== id));
  const purchaseCart = () => {
    const items = cart.map(i => `${i.name} x${i.qty}`).join("\n");
    const subject = encodeURIComponent("Order enquiry — Oviya");
    const body = encodeURIComponent(`Hello Oviya,\n\nI would like to order:\n\n${items}\n\nPlease confirm availability, price and payment details.\n\nThank you.`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };
  const navigate = (path, hash) => {
    setMenuOpen(false);
    const changed = path !== window.location.pathname;
    if (changed || hash) window.history.pushState({}, "", hash ? `${path}#${hash}` : path);
    if (changed) setRoute(parseRoute());
    if (hash) setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" }), changed ? 80 : 0);
    else window.scrollTo({ top: 0, behavior: "instant" });
  };
  // Every "Request a quote" / "Book a consultation" button lands on one form, pre-filled.
  const requestPrice = p => requestQuote("trade", `Hi Oviya, please confirm the price and availability of the ${p.name}.`);
  const toBusinessQuote = () => navigate("/business-it", "quote");
  const requestQuote = (type = "consultation", message = "") => {
    setPrefill(p => ({ type, message, nonce: p.nonce + 1 }));
    setCartOpen(false); setSelectedProduct(null);
    navigate("/quote");
  };

  const renderStars = rating => Array.from({ length: 5 }, (_, i) => (
    <span key={i} style={{ color: i < Math.floor(rating) ? "#F59E0B" : "#E5E7EB", fontSize: 18 }}>★</span>
  ));

  const css = `
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
    html{scroll-behavior:smooth;}
    section[id]{scroll-margin-top:72px;}
    body{overflow-x:hidden; margin:0; padding:0; width:100%; -webkit-font-smoothing:antialiased; -moz-osx-font-smoothing:grayscale; text-rendering:optimizeLegibility;}
    #root, [data-reactroot]{width:100%; margin:0 auto;}
    @keyframes slideUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
    @keyframes toastIn{from{transform:translateX(-50%) translateY(40px);opacity:0}to{transform:translateX(-50%) translateY(0);opacity:1}}
    @keyframes dialogIn{from{opacity:0;transform:scale(.93)}to{opacity:1;transform:scale(1)}}
    .hero-float{animation:float 6s ease-in-out infinite;}
    .product-card{transition:transform .3s,box-shadow .3s;}
    .product-card:hover{transform:translateY(-7px);box-shadow:0 24px 60px rgba(139,92,246,.18)!important;}
    .btn-grad{background:linear-gradient(135deg,#F97316,#EC4899,#8B5CF6);border:none;cursor:pointer;color:#fff;font-family:inherit;font-weight:800;transition:all .3s;}
    .btn-grad:hover{transform:translateY(-2px);box-shadow:0 8px 28px rgba(236,72,153,.4);}
    .nav-a{transition:color .2s;cursor:pointer;text-decoration:none;}
    .nav-a:hover{color:#EC4899!important;}
    .brand-card{transition:all .25s;cursor:pointer;background:#fff;}
    .brand-card:hover{transform:translateY(-5px) scale(1.04);box-shadow:0 16px 40px rgba(0,0,0,.12)!important;border-color:#8B5CF6!important;}
    .cat-btn{transition:all .2s;}
    .cat-btn:hover{background:linear-gradient(135deg,#F97316,#EC4899,#8B5CF6)!important;color:#fff!important;border-color:transparent!important;}
    .blog-card{transition:transform .3s,box-shadow .3s;}
    .blog-card:hover{transform:translateY(-6px);box-shadow:0 20px 50px rgba(0,0,0,.1)!important;}
    .feature-pro{transition:all .3s;}
    .feature-pro:hover{transform:translateY(-5px);box-shadow:0 20px 50px rgba(0,0,0,.18)!important;}
    .footer-link{transition:color .2s;}
    .footer-link:hover{color:#fff!important;}
    .dialog-backdrop{position:fixed;inset:0;background:rgba(15,10,30,.7);z-index:8000;display:flex;align-items:center;justify-content:center;padding:16px;animation:fadeIn .25s ease;backdrop-filter:blur(6px);}
    .dialog-box{background:#fff;border-radius:24px;padding:36px;max-width:460px;width:100%;position:relative;animation:dialogIn .3s ease;box-shadow:0 30px 80px rgba(0,0,0,.3);}
    .dlg-wide{max-width:680px;}
    .dlg-product{max-width:900px;}
    .dlg-blog{max-width:760px;}
    .section-label{color:#EC4899;font-weight:800;font-size:12px;letter-spacing:2px;text-transform:uppercase;}
    ::-webkit-scrollbar{width:6px;}
    ::-webkit-scrollbar-track{background:#f0ede8;}
    ::-webkit-scrollbar-thumb{background:linear-gradient(#F97316,#8B5CF6);border-radius:10px;}
    .mobile-menu{display:none;}
    .mobile-menu.open{display:flex;flex-direction:column;position:fixed;top:72px;left:0;right:0;background:#fff;padding:24px;gap:18px;z-index:4999;box-shadow:0 12px 40px rgba(0,0,0,.12);border-top:1px solid #ECEAF2;}
    @keyframes starPulse{0%,100%{transform:scale(1) rotate(0deg)}50%{transform:scale(1.08) rotate(3deg)}}
    .sale-star{animation:starPulse 2s ease-in-out infinite;}

    /* ── BRAND LOGO RESPONSIVE FIX ── */
    /* The logo SVG wrapper fills the card and the SVG scales inside it */
    .brand-logo-wrap {
      width: 100%;
      /* Use a fixed aspect-ratio box so the SVG always has room */
      aspect-ratio: 2 / 1;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .brand-logo-wrap svg {
      width: 100%;
      height: 100%;
      display: block;
    }
    /* On very small screens shrink the brand name label too */
    .brand-name-label {
      font-weight: 700;
      font-size: 11px;
      color: #6B7280;
      text-align: center;
      letter-spacing: 0.5px;
      width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .btn-view{background:#f8f7ff;color:#4B5563;border:1.5px solid #EDE9E3;font-family:inherit;font-weight:700;font-size:12px;border-radius:10px;padding:10px 0;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;transition:all .2s;}
    .btn-view:hover{border-color:#8B5CF6;color:#8B5CF6;background:#f3f0ff;}
    .btn-cart{background:linear-gradient(135deg,#F97316,#EC4899,#8B5CF6);color:#fff;border:none;font-family:inherit;font-weight:700;font-size:12px;border-radius:10px;padding:10px 0;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;transition:all .2s;}
    .btn-cart:hover{transform:translateY(-1px);box-shadow:0 6px 20px rgba(236,72,153,.4);}

    .wrap{max-width:1280px;margin:0 auto;}
    .site-nav{position:fixed;top:0;left:0;right:0;z-index:5000;background:rgba(255,255,255,.97);backdrop-filter:saturate(180%) blur(18px);-webkit-backdrop-filter:saturate(180%) blur(18px);border-bottom:1px solid transparent;transition:all .3s;}
    .site-nav.scrolled{border-bottom-color:#ECEAF2;box-shadow:0 6px 30px rgba(15,10,30,.06);}
    .nav-inner{max-width:1280px;margin:0 auto;padding:0 24px;height:72px;display:flex;align-items:center;justify-content:space-between;gap:20px;}
    .nav-a{color:#2A2540;font-weight:600;font-size:15px;padding:8px 2px;position:relative;}
    .nav-a::after{content:"";position:absolute;left:0;right:0;bottom:2px;height:2px;border-radius:2px;background:linear-gradient(90deg,#F97316,#EC4899,#8B5CF6);transform:scaleX(0);transition:transform .25s;}
    .nav-a:hover::after,.nav-a.active::after{transform:scaleX(1);}
    .btn-ghost-dark{background:#fff;color:#1A1035;border:1.5px solid #E4E1EC;font-family:inherit;font-weight:700;cursor:pointer;transition:all .2s;}
    .btn-ghost-dark:hover{border-color:#8B5CF6;color:#6D28D9;}
    .hero{position:relative;overflow:hidden;background:#07060E;color:#fff;}
    .hero-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);background-size:56px 56px;mask-image:radial-gradient(ellipse 80% 70% at 50% 40%,#000 30%,transparent 100%);-webkit-mask-image:radial-gradient(ellipse 80% 70% at 50% 40%,#000 30%,transparent 100%);}
    .hero-glow1{position:absolute;width:720px;height:720px;right:-160px;top:-200px;border-radius:50%;background:radial-gradient(circle,rgba(139,92,246,.35),transparent 65%);}
    .hero-glow2{position:absolute;width:620px;height:620px;left:-220px;bottom:-260px;border-radius:50%;background:radial-gradient(circle,rgba(249,115,22,.22),transparent 65%);}
    .hero-inner{position:relative;z-index:2;max-width:1280px;margin:0 auto;padding:150px 24px 110px;display:grid;grid-template-columns:1.05fr 1fr;gap:64px;align-items:center;}
    .pill{display:inline-flex;align-items:center;gap:10px;padding:7px 14px 7px 8px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);font-size:13px;font-weight:600;color:rgba(255,255,255,.85);}
    .pill-tag{background:linear-gradient(135deg,#F97316,#EC4899,#8B5CF6);color:#fff;font-weight:800;font-size:11px;letter-spacing:.5px;padding:4px 10px;border-radius:999px;text-transform:uppercase;}
    .grad-text{background:linear-gradient(120deg,#FB923C 0%,#F472B6 45%,#A78BFA 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;}
    .hero-h1{font-size:clamp(2.4rem,5.2vw,4.3rem);font-weight:800;letter-spacing:-0.04em;line-height:1.04;margin:26px 0 22px;}
    .hero-sub{font-size:clamp(1rem,1.4vw,1.15rem);line-height:1.7;color:rgba(255,255,255,.66);max-width:560px;}
    .hero-stats{display:flex;gap:36px;margin-top:44px;padding-top:28px;border-top:1px solid rgba(255,255,255,.1);flex-wrap:wrap;}
    .hero-stat-n{font-size:28px;font-weight:800;letter-spacing:-0.03em;}
    .hero-stat-l{font-size:13px;color:rgba(255,255,255,.55);margin-top:2px;}
    .hero-visual{position:relative;}
    .hero-frame{position:relative;border-radius:28px;overflow:hidden;border:1px solid rgba(255,255,255,.12);box-shadow:0 40px 120px rgba(139,92,246,.35),0 0 0 8px rgba(255,255,255,.03);aspect-ratio:4/3;}
    .hero-frame img{width:100%;height:100%;object-fit:cover;display:block;}
    .float-card{position:absolute;background:rgba(18,15,32,.78);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:14px 18px;display:flex;align-items:center;gap:12px;box-shadow:0 20px 50px rgba(0,0,0,.45);animation:float 6s ease-in-out infinite;}
    .float-ico{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
    .marquee{overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);}
    .marquee-track{display:flex;gap:64px;width:max-content;animation:marquee 40s linear infinite;align-items:center;}
    .marquee:hover .marquee-track{animation-play-state:paused;}
    @keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
    .mq-logo{display:flex;align-items:center;justify-content:center;height:48px;flex-shrink:0;transition:transform .25s;}
    .mq-logo:hover{transform:scale(1.08);}
    .sec-head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap;margin-bottom:34px;}
    .h2{font-weight:800;letter-spacing:-0.035em;font-size:clamp(1.9rem,3.4vw,2.8rem);line-height:1.1;color:#0F0A1E;}
    .lead{color:#6B7280;font-size:16px;line-height:1.7;max-width:640px;margin-top:12px;}
    .seg{display:inline-flex;background:#fff;border:1px solid #E7E4EE;border-radius:14px;padding:5px;gap:4px;flex-wrap:wrap;}
    .seg button{border:none;background:none;font-family:inherit;font-weight:700;font-size:14px;color:#4B5563;padding:9px 16px;border-radius:10px;cursor:pointer;transition:all .2s;}
    .seg button.on{background:#0F0A1E;color:#fff;box-shadow:0 4px 14px rgba(15,10,30,.25);}
    .chip{border:1px solid #E7E4EE;background:#fff;font-family:inherit;font-weight:600;font-size:13px;color:#374151;padding:7px 14px;border-radius:999px;cursor:pointer;transition:all .2s;}
    .chip:hover{border-color:#8B5CF6;color:#6D28D9;}
    .chip.on{background:linear-gradient(135deg,#F97316,#EC4899,#8B5CF6);border-color:transparent;color:#fff;}
    .gpu-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;}
    .gpu-card{background:#fff;border:1px solid #ECEAF2;border-radius:22px;overflow:hidden;display:flex;flex-direction:column;transition:transform .3s,box-shadow .3s,border-color .3s;}
    .gpu-card:hover{transform:translateY(-6px);box-shadow:0 26px 60px rgba(76,29,149,.16);border-color:#D8CCFB;}
    .gpu-img{aspect-ratio:4/3;background:#fff;border-bottom:1px solid #F0EEF5;position:relative;overflow:hidden;}
    .gpu-img img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s;}
    .gpu-card:hover .gpu-img img{transform:scale(1.05);}
    .seg-tag{position:absolute;top:12px;left:12px;font-size:11px;font-weight:700;color:#fff;background:rgba(15,10,30,.72);border:1px solid rgba(255,255,255,.15);backdrop-filter:blur(8px);padding:4px 10px;border-radius:999px;}
    .badge-tag{position:absolute;top:12px;right:12px;font-size:11px;font-weight:800;color:#fff;background:linear-gradient(135deg,#F97316,#EC4899,#8B5CF6);padding:4px 10px;border-radius:999px;}
    .spec-chip{font-size:12px;font-weight:600;color:#4B5563;background:#F6F5FA;border:1px solid #EEEBF5;padding:4px 9px;border-radius:8px;}
    .cta-band{border-radius:30px;padding:56px;background:radial-gradient(ellipse at top right,rgba(139,92,246,.45),transparent 55%),radial-gradient(ellipse at bottom left,rgba(249,115,22,.3),transparent 55%),#0F0A1E;color:#fff;display:grid;grid-template-columns:1.4fr 1fr;gap:40px;align-items:center;position:relative;overflow:hidden;}
    .cta-list{display:grid;gap:12px;}
    .cta-li{display:flex;gap:10px;align-items:center;font-weight:600;color:rgba(255,255,255,.85);font-size:15px;}
    .service-card{transition:transform .3s,box-shadow .3s,border-color .3s;}
    .service-card:hover{transform:translateY(-6px);box-shadow:0 22px 55px rgba(139,92,246,.16)!important;border-color:#8B5CF6!important;}
    .platform-link{transition:gap .2s,color .2s;}
    .platform-link:hover{gap:10px!important;color:#EC4899!important;}
    @media(max-width:1024px){.services-grid{grid-template-columns:repeat(2,1fr)!important;}.platforms-grid{grid-template-columns:1fr!important;}}
    @media(max-width:600px){.services-grid{grid-template-columns:1fr!important;}}
    @media(max-width:1180px){.gpu-grid{grid-template-columns:repeat(3,1fr);}}
    @media(max-width:980px){.hero-inner{grid-template-columns:1fr;padding-top:120px;gap:48px;}.cta-band{grid-template-columns:1fr;padding:40px 28px;}.gpu-grid{grid-template-columns:repeat(2,1fr);}}
    .mobile-only{display:none;}
    @media(max-width:560px){.gpu-grid{grid-template-columns:1fr;}.gpu-grid:not(.expanded) .gpu-more{display:none;}.mobile-only{display:flex;}.hero-stats{display:grid!important;grid-template-columns:1fr 1fr;}.float-card{display:none;}.hero-stats{gap:24px;}.seg button{padding:8px 11px;font-size:13px;}}
    @media(max-width:1280px){.prod-grid{grid-template-columns:repeat(4,1fr)!important;}}
    @media(max-width:1024px){.prod-grid{grid-template-columns:repeat(3,1fr)!important;}.footer-grid{grid-template-columns:1fr 1fr!important;}}
    @media(max-width:768px){
      .dsk-nav{display:none!important;} .hmb{display:flex!important;} .nav-quote{display:none!important;}
      .prod-grid{grid-template-columns:repeat(2,1fr)!important;}
      .feat-grid{grid-template-columns:repeat(2,1fr)!important;}
      .contact-grid{grid-template-columns:1fr!important;}
      .footer-grid{grid-template-columns:1fr 1fr!important;}
      .blogs-grid{grid-template-columns:repeat(2,1fr)!important;}
      .about-flex{flex-direction:column!important;}
      .hero-dots{justify-content:center!important;}
      .promo-btns{flex-direction:column!important;align-items:center!important;}
      /* On mobile show fewer brands per row inside the nav */
      .brands-grid-inner{grid-template-columns:repeat(3,1fr)!important;}
      .stats-grid{grid-template-columns:repeat(2,1fr)!important;}
      .section-pad{padding:60px 16px!important;}
      .brand-name-label{font-size:10px;}
    }
    @media(max-width:540px){
      .prod-grid{grid-template-columns:repeat(2,1fr)!important;gap:12px!important;}
      .feat-grid{grid-template-columns:1fr 1fr!important;gap:12px!important;}
      .footer-grid{grid-template-columns:1fr!important;}
      .blogs-grid{grid-template-columns:1fr!important;}
      /* 2 columns on small phones so logos have more width */
      .brands-grid-inner{grid-template-columns:repeat(2,1fr)!important;}
      .brand-name-label{font-size:9px;}
    }
    @media(max-width:380px){
      .prod-grid{grid-template-columns:1fr!important;}
      .feat-grid{grid-template-columns:1fr!important;}
      .brands-grid-inner{grid-template-columns:repeat(2,1fr)!important;}
    }
  `;


  const pageProps = { navigate, requestQuote, requestPrice, openProduct: setSelectedProduct, addToCart };
  const isActive = path => window.location.pathname === path || (path === "/shop" && route.page === "gpus") || (path === "/business-it" && route.page === "service");

  return (
    <div style={{ fontFamily: "'Inter',sans-serif", background: C.cream, color: C.text, overflowX: "hidden", width: "100%", margin: "0 auto", minWidth: 0 }}>
      <style>{css + pageCss + siteCss}</style>

      {toast && <div style={{ position: "fixed", bottom: 100, left: "50%", transform: "translateX(-50%)", background: C.dark, color: "#fff", padding: "13px 26px", borderRadius: 50, fontWeight: 800, zIndex: 9999, animation: "toastIn .3s ease", whiteSpace: "nowrap", boxShadow: "0 8px 28px rgba(0,0,0,.25)", fontSize: 14 }}>{toast}</div>}

      {/* Product Detail Modal */}
      <ModalWrapper show={!!selectedProduct} onClose={()=>setSelectedProduct(null)} product>
        {selectedProduct && (
          <div>
            <div className="prod-detail-inner" style={{display:"flex",gap:28}}>
              <div style={{flex:"0 0 290px",maxWidth:290}}>
                <img src={selectedProduct.img} alt={selectedProduct.name} style={{width:"100%",borderRadius:18,objectFit:"cover",height:selectedProduct.specs?"auto":270,aspectRatio:selectedProduct.specs?"4/3":undefined,background:"#fff",border:selectedProduct.specs?"1px solid #EEE":undefined}}/>
                <div style={{display:"flex",gap:8,marginTop:10}}>
                  {[0,1,2].map(i=>(
                    <div key={i} style={{flex:1,height:68,borderRadius:10,overflow:"hidden",border:`2px solid ${i===0?C.purple:C.border}`,cursor:"pointer"}}>
                      <img src={selectedProduct.img} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                  {selectedProduct.badge === "Sale" ? (
                    <div style={{width:44,height:44,position:"relative",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      <svg width="44" height="44" viewBox="0 0 52 52" style={{position:"absolute",top:0,left:0}}>
                        <polygon points="26,1 31,10 41,7 40,18 50,22 44,30 50,38 40,38 38,49 28,44 20,50 18,39 7,40 9,29 0,24 8,17 4,7 15,9" fill="#EF4444"/>
                      </svg>
                      <span style={{position:"relative",zIndex:1,color:"#fff",fontWeight:900,fontSize:9}}>Sale!</span>
                    </div>
                  ) : (
                    <span style={{background:"linear-gradient(135deg,#F97316,#EC4899,#8B5CF6)",color:"#fff",padding:"3px 12px",borderRadius:50,fontSize:11,fontWeight:800}}>{selectedProduct.badge}</span>
                  )}
                  <span style={{fontSize:12,color:C.purple,fontWeight:800}}>{selectedProduct.brand}</span>
                </div>
                <h2 style={{fontFamily:"'Inter',sans-serif",fontWeight:800,letterSpacing:"-0.03em",fontSize:"1.45rem",color:C.dark,marginBottom:8,lineHeight:1.3}}>{selectedProduct.name}</h2>
                {selectedProduct.rating && <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
                  <div style={{display:"flex"}}>{renderStars(selectedProduct.rating)}</div>
                  <span style={{fontSize:13,fontWeight:700,color:"#374151"}}>{selectedProduct.rating}</span>
                  <span style={{fontSize:13,color:C.textGray}}>({selectedProduct.reviews} reviews)</span>
                </div>}
                <p style={{fontSize:14,color:"#4B5563",lineHeight:1.8,marginBottom:18}}>{selectedProduct.desc}</p>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9,marginBottom:22}}>
                  {(selectedProduct.specs || [
                    selectedProduct.storage!=="—"&&{label:"Storage",val:selectedProduct.storage},
                    selectedProduct.ram!=="—"&&{label:"RAM",val:selectedProduct.ram},
                    {label:"Colour",val:selectedProduct.color},
                    {label:"Warranty",val:selectedProduct.warranty},
                  ]).filter(Boolean).map((spec,i)=>(
                    <div key={i} style={{background:C.cream,borderRadius:11,padding:"10px 13px",border:`1px solid ${C.border}`}}>
                      <div style={{fontSize:10,fontWeight:700,color:C.textGray,textTransform:"uppercase",letterSpacing:"1px"}}>{spec.label}</div>
                      <div style={{fontSize:13,fontWeight:700,color:C.dark,marginTop:2}}>{spec.val}</div>
                    </div>
                  ))}
                </div>
                <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                  {selectedProduct.price ? (
                    <button className="btn-grad" onClick={()=>{addToCart(selectedProduct);setSelectedProduct(null);}} style={{flex:1,minWidth:150,borderRadius:11,padding:"13px 0",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
                      <Icon name="shoppingCart" size={16} color="#fff"/> Add to Basket — £{selectedProduct.price.toLocaleString("en-GB")}
                    </button>
                  ) : (
                    <button className="btn-grad" onClick={()=>requestPrice(selectedProduct)} style={{flex:1,minWidth:150,borderRadius:11,padding:"13px 0",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
                      <Icon name="mail" size={16} color="#fff"/> Request a Price
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </ModalWrapper>

      {/* Cart Modal */}
      <ModalWrapper show={cartOpen} onClose={()=>setCartOpen(false)} wide>
        <h2 style={{fontFamily:"'Inter',sans-serif",fontWeight:800,letterSpacing:"-0.03em",fontSize:"1.4rem",color:C.dark,marginBottom:24,display:"flex",alignItems:"center",gap:10}}>
          <Icon name="shoppingCart" size={22} color={C.purple}/> Your basket
          {cartCount>0&&<span style={{background:C.pink,color:"#fff",borderRadius:50,padding:"2px 10px",fontSize:13}}>{cartCount}</span>}
        </h2>
        {cart.length===0 ? (
          <div style={{textAlign:"center",padding:"40px 0",color:C.textGray}}>
            <Icon name="shoppingCart" size={48} color="#E5E7EB"/>
            <p style={{marginTop:16,fontSize:16}}>Your basket is empty</p>
          </div>
        ) : (
          <>
            <div style={{display:"flex",flexDirection:"column",gap:12,marginBottom:22}}>
              {cart.map(item=>(
                <div key={item.id} style={{display:"flex",alignItems:"center",gap:14,padding:14,background:C.cream,borderRadius:14,border:`1px solid ${C.border}`}}>
                  <img src={item.img} alt={item.name} style={{width:58,height:58,borderRadius:10,objectFit:"cover"}}/>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:800,fontSize:14,color:C.dark}}>{item.name}</div>
                    <div style={{fontSize:12,color:C.textGray,marginTop:2}}>{item.brand}</div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <span style={{fontWeight:700,fontSize:14,background:C.white,padding:"4px 12px",borderRadius:8,border:`1px solid ${C.border}`}}>×{item.qty}</span>
                    <button onClick={()=>removeFromCart(item.id)} style={{background:"none",border:"none",cursor:"pointer",display:"flex"}}>
                      <Icon name="trash" size={16} color="#EF4444"/>
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div style={{borderTop:`1px solid ${C.border}`,paddingTop:18}}>
              <p style={{fontSize:13,color:C.textGray,marginBottom:16,lineHeight:1.65}}>
                Pressing <strong>"Send order enquiry"</strong> opens your email app with your order ready to send to <strong>info@oviyatech.com</strong>. We will confirm availability, price and payment with you. </p>
              <button className="btn-grad" onClick={purchaseCart} style={{width:"100%",borderRadius:12,padding:14,fontSize:15,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
                <Icon name="mail" size={18} color="#fff"/> Send order enquiry
              </button>
            </div>
          </>
        )}
      </ModalWrapper>

      {/* Privacy */}
      <ModalWrapper show={showPrivacy} onClose={()=>setShowPrivacy(false)} wide>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:6}}>
          <div style={{width:42,height:42,borderRadius:12,background:"linear-gradient(135deg,rgba(249,115,22,.12),rgba(139,92,246,.15))",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            <Icon name="lock" size={20} color={C.purple}/>
          </div>
          <h2 style={{fontFamily:"'Inter',sans-serif",fontWeight:800,letterSpacing:"-0.03em",fontSize:"1.35rem",color:C.dark}}>Privacy Policy</h2>
        </div>
        <p style={{fontSize:12,color:C.textGray,marginBottom:18}}>OviyaTech Ltd — Last updated 1 March 2025</p>
        <div style={{fontSize:13.5,color:"#374151",lineHeight:1.8,maxHeight:340,overflowY:"auto",paddingRight:6}}>
          <p style={{marginBottom:12}}><strong>1. Who We Are.</strong> OviyaTech Ltd, {ADDRESS}, incorporated 26 June 2019.</p>
          <p style={{marginBottom:12}}><strong>2. Data We Collect.</strong> Name, email, phone, and message content only when you contact us. We do not collect payment details.</p>
          <p style={{marginBottom:12}}><strong>3. How We Use Your Data.</strong> Solely to respond to enquiries and process orders. We will never sell your data.</p>
          <p style={{marginBottom:12}}><strong>4. Cookies.</strong> Essential cookies only to improve browsing experience.</p>
          <p style={{marginBottom:12}}><strong>5. Data Security.</strong> 256-bit SSL encryption on all data transmission.</p>
          <p style={{marginBottom:12}}><strong>6. Your Rights.</strong> Under UK GDPR you have rights to access, rectify, erase, and port your data. Contact info@oviyatech.com.</p>
          <p style={{marginBottom:12}}><strong>7. Retention.</strong> Contact data held no longer than 12 months unless required by law.</p>
          <p><strong>8. Contact.</strong> info@oviyatech.com | +44 7777 664194.</p>
        </div>
        <button className="btn-grad" onClick={()=>setShowPrivacy(false)} style={{marginTop:22,padding:"13px 30px",borderRadius:50,fontSize:15,display:"flex",alignItems:"center",gap:8}}>
          <Icon name="check" size={16} color="#fff"/> Accept & Continue
        </button>
      </ModalWrapper>

      {/* Terms */}
      <ModalWrapper show={showTerms} onClose={()=>setShowTerms(false)} wide>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:6}}>
          <div style={{width:42,height:42,borderRadius:12,background:"linear-gradient(135deg,rgba(249,115,22,.12),rgba(139,92,246,.15))",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            <Icon name="info" size={20} color={C.purple}/>
          </div>
          <h2 style={{fontFamily:"'Inter',sans-serif",fontWeight:800,letterSpacing:"-0.03em",fontSize:"1.35rem",color:C.dark}}>Terms & Conditions <CheckMe /></h2>
        </div>
        <p style={{fontSize:12,color:C.textGray,marginBottom:18}}>OviyaTech Ltd — Effective 26 June 2019</p>
        <div style={{fontSize:13.5,color:"#374151",lineHeight:1.8,maxHeight:360,overflowY:"auto",paddingRight:6}}>
          <p style={{marginBottom:12}}><strong>1. General.</strong> By using OviyaTech you agree to these Terms in full.</p>
          <p style={{marginBottom:12}}><strong>2. Products.</strong> Subject to availability. Images for illustration only.</p>
          <p style={{marginBottom:12}}><strong>3. Pricing.</strong> Quoted in GBP, subject to change without notice.</p>
          <p style={{marginBottom:12}}><strong>4. Orders.</strong> Confirmed only upon successful payment. SSL encryption throughout.</p>
          <p style={{marginBottom:12}}><strong>5. Delivery.</strong> Free UK standard on qualifying orders. Express options may incur charges.</p>
          <p style={{marginBottom:12}}><strong>6. Returns.</strong> 30 days from receipt in original packaging. We cover return postage for faulty goods.</p>
          <p style={{marginBottom:12}}><strong>7. Warranty.</strong> All products carry the manufacturer's warranty.</p>
          <p style={{marginBottom:12}}><strong>8. Liability.</strong> Total liability shall not exceed the value of the relevant order.</p>
          <p><strong>9. Governing Law.</strong> England and Wales.</p>
        </div>
        <button className="btn-grad" onClick={()=>setShowTerms(false)} style={{marginTop:22,padding:"13px 30px",borderRadius:50,fontSize:15}}>Close</button>
      </ModalWrapper>

      {/* Cookie banner */}
      {showCookie && (
        <div style={{position:"fixed",bottom:0,left:0,right:0,background:C.dark,color:"#fff",padding:"14px 20px",display:"flex",alignItems:"center",justifyContent:"space-between",zIndex:7000,flexWrap:"wrap",gap:12}}>
          <div style={{display:"flex",alignItems:"center",gap:10,flex:1,minWidth:200}}>
            <Icon name="info" size={18} color={C.purple}/>
            <span style={{fontSize:13}}>We use essential cookies. <button onClick={()=>setShowPrivacy(true)} style={{color:C.pink,background:"none",border:"none",cursor:"pointer",fontWeight:700,fontSize:13,fontFamily:"inherit"}}>Privacy Policy</button></span>
          </div>
          <button className="btn-grad" onClick={()=>setShowCookie(false)} style={{padding:"9px 20px",borderRadius:50,fontSize:13}}>Accept & Close</button>
        </div>
      )}

      {/* ═══ NAVBAR ═══ */}
      <nav className={`site-nav${scrolled ? " scrolled" : ""}`}>
        <div className="nav-inner">
          <a href="/" onClick={e => { e.preventDefault(); navigate("/"); }} style={{ display: "flex", alignItems: "center" }} aria-label="Oviya home">
            <img src={LOGO_FULL} alt="OviyaTech" style={{ height: 40, width: "auto", display: "block" }} />
          </a>
          <ul className="dsk-nav" style={{ display: "flex", gap: 30, alignItems: "center", listStyle: "none" }}>
            {NAV.map(([path, label]) => (
              <li key={path}><a className={`nav-a${isActive(path) ? " active" : ""}`} href={path} onClick={e => { e.preventDefault(); navigate(path); }}>{label}</a></li>
            ))}
          </ul>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button className="nav-basket" onClick={() => setCartOpen(true)} aria-label={`Basket, ${cartCount} items`}>
              <Icon name="shoppingCart" size={18} color={C.text} /><span className="basket-label">Basket</span>
              {cartCount > 0 && <span className="basket-n">{cartCount}</span>}
            </button>
            <button className="btn-grad nav-quote" onClick={toBusinessQuote} style={{ borderRadius: 999, padding: "11px 20px", fontSize: 14 }}><span className="q-long">Request a Quote</span><span className="q-short" style={{ display: "none" }}>Get a quote</span></button>
            <button className="hmb" aria-label="Menu" style={{ display: "none", background: "none", border: "none", cursor: "pointer" }} onClick={() => setMenuOpen(!menuOpen)}>
              <Icon name={menuOpen ? "x" : "menu"} size={26} color={C.text} />
            </button>
          </div>
        </div>
        <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
          {NAV.map(([path, label]) => (
            <a key={path} href={path} style={{ color: C.text, fontWeight: 700, fontSize: 18, textDecoration: "none" }} onClick={e => { e.preventDefault(); navigate(path); }}>{label}</a>
          ))}
          <button className="btn-grad" onClick={toBusinessQuote} style={{ borderRadius: 12, padding: "13px 0", fontSize: 15 }}>Request a Quote</button>
        </div>
      </nav>

      <main>
        {route.page === "home" && <HomePage {...pageProps} />}
        {route.page === "shop" && <ShopPage {...pageProps} />}
        {route.page === "gpus" && <GraphicsCardsPage {...pageProps} />}
        {route.page === "pcs" && <CustomPCsPage {...pageProps} />}
        {route.page === "business" && <BusinessITPage {...pageProps} />}
        {route.page === "finance" && <FinancePage {...pageProps} />}
        {route.page === "support" && <SupportPage {...pageProps} />}
        {route.page === "quote" && <QuotePage {...pageProps} prefill={prefill} />}
        {route.page === "about" && <AboutPage navigate={navigate} requestQuote={msg => requestQuote("consultation", msg)} />}
        {route.page === "service" && <ServicePage key={route.slug} service={serviceBySlug[route.slug]} navigate={navigate} requestQuote={msg => requestQuote(route.slug === "gaming-pc-builds" ? "pc" : "business", msg)} />}
      </main>

      {/* ═══ FOOTER ═══ */}
      <footer style={{ background: C.dark, color: "#fff", padding: "56px 20px 32px", width: "100%" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr 1fr", gap: 36, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}><img src={LOGO_MARK} alt="" style={{ height: 44, width: "auto" }} /><span style={{ fontWeight: 800, fontSize: 22, letterSpacing: "0.06em" }}>OVIYATECH</span></div>
              <p style={{ color: "rgba(255,255,255,.5)", lineHeight: 1.8, fontSize: 14, marginBottom: 18 }}>London tech store and system builders — the latest phones and graphics cards, custom gaming PCs, and IT installed for businesses.</p>
              <p style={{ color: "rgba(255,255,255,.4)", fontSize: 13, lineHeight: 1.8 }}>{ADDRESS}</p>
              <a href={`mailto:${EMAIL}`} style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,.6)", marginTop: 8, fontSize: 13.5 }}><Icon name="mail" size={14} color={C.purple} /> {EMAIL}</a>
            </div>
            {[
              ["Shop", [["All products", "/shop"], ["Compare phones", "/shop", "compare"], ["Graphics cards", "/shop/graphics-cards"], ["Basket", null]]],
              ["Custom PCs", [["Plan my PC", "/custom-pcs", "planner"], ["Gaming PC builds", "/services/gaming-pc-builds"], ["Book a consultation", "quote"]]],
              ["Business IT", [["Business IT", "/business-it"], ["Request a Business Quote", "/business-it", "quote"], ["Business financing", "/finance"], ["Data centre builds", "/services/data-centre-builds"], ["Systems integration", "/services/systems-integration"], ["Structured cabling", "/services/structured-cabling"], ["IT buybacks & recycling", "/services/it-buybacks-recycling"]]],
              ["Company", [["Our story", "/about"], ["Support", "/support"], ["Guides & articles", "/support", "guides"], ["Contact us", "/support", "contact"]]],
            ].map(([head, links]) => (
              <div key={head}>
                <h4 style={{ fontWeight: 800, fontSize: 15, marginBottom: 16 }}>{head}</h4>
                {links.map(([l, to, hash]) => (
                  <a key={l} href={to && to !== "quote" ? to : "#"} onClick={e => { e.preventDefault(); if (to === "quote") requestQuote("consultation"); else if (!to) setCartOpen(true); else navigate(to, hash); }} className="footer-link" style={{ display: "block", color: "rgba(255,255,255,.45)", textDecoration: "none", marginBottom: 10, fontSize: 13.5 }}>{l}</a>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,.08)", paddingTop: 26, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14 }}>
            <p style={{ color: "rgba(255,255,255,.3)", fontSize: 13 }}>© {new Date().getFullYear()} OviyaTech Ltd. All rights reserved. Incorporated 26 June 2019.</p>
            <div style={{ display: "flex", gap: 18 }}>
              <button onClick={() => setShowPrivacy(true)} style={{ color: "rgba(255,255,255,.4)", background: "none", border: "none", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>Privacy Policy</button>
              <button onClick={() => setShowTerms(true)} style={{ color: "rgba(255,255,255,.4)", background: "none", border: "none", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>Terms & Conditions</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}