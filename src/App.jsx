import { useState, useEffect, useRef } from "react";
import { gpus, gpuSegments, gpuBrands } from "./gpus.js";
import { Icon } from "./Icon.jsx";
import { serviceBySlug, enterpriseServices, builds } from "./serviceData.js";
import { ServicePage, AboutPage, BuildCard, ServiceCard, pageCss } from "./Pages.jsx";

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
const HERO_IMG = "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=1600&q=85";
const ABOUT_IMG = "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=1200&q=85";
const NAV = [["services","Services"],["gpus","GPUs"],["products","Shop"],["/about","Our Story"],["financing","Financing"],["blog","Blog"],["contact","Contact"]];
const parseRoute = () => {
  const path = window.location.pathname.replace(/\/+$/,"") || "/";
  if (path === "/about") return { page:"about" };
  const m = path.match(/^\/services\/([\w-]+)$/);
  if (m && serviceBySlug[m[1]]) return { page:"service", slug:m[1] };
  return { page:"home" };
};

// FIXED: All brand logos use width="100%" height="100%" with proper viewBox
// so they scale responsively inside their container
// Official brand logos (vector where available), stored in /public/brands.
// [file, width / height ratio]
const OFFICIAL_LOGOS = {
  NVIDIA:["nvidia.svg",5.18], AMD:["amd.svg",4.19], Intel:["intel.svg",2.58], Asus:["asus.svg",4.84],
  Gigabyte:["gigabyte.svg",7.65], MSI:["msi.svg",0.82], Sapphire:["sapphire.png",7.95], Apple:["apple.svg",0.81],
  Samsung:["samsung.svg",6.54], Sony:["sony.svg",5.68], Dell:["dell.svg",1], HP:["hp.svg",1], Lenovo:["lenovo.svg",3],
  Microsoft:["microsoft.svg",4.7], LG:["lg.svg",2.27], Google:["google.png",3.02],
};
// Optical sizing: wide wordmarks get less height, square marks more, so they read as one row.
const logoHeight = r => Math.round(Math.max(17, Math.min(38, 46 / Math.sqrt(r))));
const OfficialLogo = ({ brand, scale = 1 }) => {
  const [file, r] = OFFICIAL_LOGOS[brand];
  const h = logoHeight(r) * scale;
  return <img src={`/brands/${file}`} alt={brand} height={h} width={Math.round(h * r)} style={{height:h,width:"auto",display:"block"}} loading="lazy" draggable="false"/>;
};

const BrandLogo = ({ brand }) => {
  if (OFFICIAL_LOGOS[brand]) return <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center" }}><OfficialLogo brand={brand} scale={1.15}/></div>;
  const logos = {
    AMD: (
      <svg width="100%" height="100%" viewBox="0 0 170 60" preserveAspectRatio="xMidYMid meet">
        <text x="72" y="48" textAnchor="middle" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="46" fill="#000">AMD</text>
        <path d="M140 12h18v18l-6-6h-12z M140 18l6 6v12h12l-6-6h-6v-6z" fill="#ED1C24" transform="translate(0,4)"/>
      </svg>
    ),
    NVIDIA: (
      <svg width="100%" height="100%" viewBox="0 0 220 60" preserveAspectRatio="xMidYMid meet">
        <rect x="2" y="10" width="44" height="40" rx="4" fill="#76B900"/>
        <path d="M14 30c4-8 14-11 22-8-6 0-12 3-15 8 3 5 9 8 15 8-8 3-18 0-22-8z" fill="#fff"/>
        <text x="132" y="46" textAnchor="middle" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="36" fill="#000">NVIDIA</text>
      </svg>
    ),
    Intel: (
      <svg width="100%" height="100%" viewBox="0 0 150 60" preserveAspectRatio="xMidYMid meet">
        <text x="75" y="48" textAnchor="middle" fontFamily="Arial" fontWeight="bold" fontSize="50" fill="#0068B5">intel</text>
      </svg>
    ),
    Gigabyte: (
      <svg width="100%" height="100%" viewBox="0 0 260 60" preserveAspectRatio="xMidYMid meet">
        <text x="130" y="44" textAnchor="middle" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="38" letterSpacing="1" fill="#000">GIGABYTE</text>
      </svg>
    ),
    PNY: (
      <svg width="100%" height="100%" viewBox="0 0 140 60" preserveAspectRatio="xMidYMid meet">
        <text x="70" y="47" textAnchor="middle" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="46" fontStyle="italic" fill="#000">PNY</text>
      </svg>
    ),
    MSI: (
      <svg width="100%" height="100%" viewBox="0 0 140 60" preserveAspectRatio="xMidYMid meet">
        <text x="70" y="47" textAnchor="middle" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="46" fontStyle="italic" fill="#E60012">msi</text>
      </svg>
    ),
    Sapphire: (
      <svg width="100%" height="100%" viewBox="0 0 260 60" preserveAspectRatio="xMidYMid meet">
        <text x="130" y="44" textAnchor="middle" fontFamily="Arial" fontWeight="bold" fontSize="38" letterSpacing="3" fill="#0055A5">SAPPHIRE</text>
      </svg>
    ),
    Apple: (
  <svg
    width="100%"
    height="100%"
    viewBox="0 0 100 100"
    preserveAspectRatio="xMidYMid meet"
  >
    <defs>
      <linearGradient id="appleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#a6a6a6" />
        <stop offset="50%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#6e6e73" />
      </linearGradient>

      <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000" floodOpacity="0.3"/>
      </filter>
    </defs>

    <path
      d="M65.8 28.9c-4.8 3.7-8.9 5.1-13.5 5.1-4.4 0-8.5-2.1-12.8-2.1-4.8 0-9.9 2.8-13.2 7.6-4.8 7.1-4 20.4 3.4 32.1 2.6 4.1 6 8.7 10.5 8.7 4 0 5.5-2.6 10.3-2.6 4.9 0 6.3 2.6 10.5 2.6 4.5 0 7.6-4.3 10.2-8.4 2.6-4.1 3.7-8.1 3.8-8.3-0.1-0.1-7.3-2.9-7.4-11.5-0.1-7.3 5.9-10.7 6.2-10.9-3.4-5-8.8-5.9-8-5.9v0.5zM53.5 18c2.2-2.6 3.8-6.3 3.4-10-3.3 0.1-7.3 2.2-9.7 4.9-2.1 2.4-4 6.2-3.5 9.8 3.6 0.3 7.3-1.8 9.8-4.7z"
      fill="url(#appleGradient)"
      filter="url(#shadow)"
    />
  </svg>
    ),
    Samsung: (
      <svg width="100%" height="100%" viewBox="0 0 220 55" preserveAspectRatio="xMidYMid meet">
        <text x="110" y="44" textAnchor="middle" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="44" fill="#1428A0">SAMSUNG</text>
      </svg>
    ),
    Sony: (
      <svg width="100%" height="100%" viewBox="0 0 145 55" preserveAspectRatio="xMidYMid meet">
        <text x="72" y="46" textAnchor="middle" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="44" fill="#000">SONY</text>
      </svg>
    ),
    LG: (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
        <circle cx="50" cy="50" r="48" fill="#A50034"/>
        <text x="50" y="65" textAnchor="middle" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="42" fill="white">LG</text>
      </svg>
    ),
    Dell: (
      <svg width="100%" height="100%" viewBox="0 0 130 60" preserveAspectRatio="xMidYMid meet">
        <text x="65" y="52" textAnchor="middle" fontFamily="Arial" fontWeight="bold" fontSize="54" fill="#007DB8">dell</text>
      </svg>
    ),
    HP: (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
        <rect width="100" height="100" rx="14" fill="#0096D6"/>
        <text x="50" y="68" textAnchor="middle" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="50" fill="white">hp</text>
      </svg>
    ),
    Lenovo: (
      <svg width="100%" height="100%" viewBox="0 0 200 55" preserveAspectRatio="xMidYMid meet">
        <text x="100" y="44" textAnchor="middle" fontFamily="Arial" fontWeight="bold" fontSize="40" fill="#E2231A">Lenovo</text>
      </svg>
    ),
    Asus: (
      <svg width="100%" height="100%" viewBox="0 0 160 60" preserveAspectRatio="xMidYMid meet">
        <text x="80" y="50" textAnchor="middle" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="46" fill="#00AEEF">ASUS</text>
      </svg>
    ),
    Microsoft: (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
        <rect x="2" y="2" width="46" height="46" fill="#F25022"/>
        <rect x="52" y="2" width="46" height="46" fill="#7FBA00"/>
        <rect x="2" y="52" width="46" height="46" fill="#00A4EF"/>
        <rect x="52" y="52" width="46" height="46" fill="#FFB900"/>
      </svg>
    ),
    Google: (
      <svg width="100%" height="100%" viewBox="0 0 200 60" preserveAspectRatio="xMidYMid meet">
        <text x="100" y="50" textAnchor="middle" fontFamily="Arial" fontWeight="bold" fontSize="46">
          <tspan fill="#4285F4">G</tspan><tspan fill="#EA4335">o</tspan><tspan fill="#FBBC05">o</tspan><tspan fill="#4285F4">g</tspan><tspan fill="#34A853">l</tspan><tspan fill="#EA4335">e</tspan>
        </text>
      </svg>
    ),
    Huawei: (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
        <circle cx="50" cy="50" r="48" fill="#CF0A2C"/>
        <text x="50" y="56" textAnchor="middle" fontFamily="Arial" fontWeight="bold" fontSize="12" fill="white">HUAWEI</text>
      </svg>
    ),
    Xiaomi: (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
        <rect width="100" height="100" rx="18" fill="#FF6900"/>
        <text x="50" y="68" textAnchor="middle" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="30" fill="white">mi</text>
      </svg>
    ),
    OnePlus: (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
        <rect width="100" height="100" rx="18" fill="#F5010C"/>
        <text x="50" y="66" textAnchor="middle" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="24" fill="white">1+</text>
      </svg>
    ),
    Bose: (
      <svg width="100%" height="100%" viewBox="0 0 145 55" preserveAspectRatio="xMidYMid meet">
        <text x="72" y="46" textAnchor="middle" fontFamily="Arial" fontWeight="bold" fontSize="44" fill="#000">Bose</text>
      </svg>
    ),
    JBL: (
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
        <rect width="100" height="100" rx="18" fill="#F5A800"/>
        <text x="50" y="66" textAnchor="middle" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="36" fill="black">JBL</text>
      </svg>
    ),
    Canon: (
      <svg width="100%" height="100%" viewBox="0 0 155 55" preserveAspectRatio="xMidYMid meet">
        <text x="77" y="46" textAnchor="middle" fontFamily="Arial" fontWeight="bold" fontSize="44" fill="#CC0000">Canon</text>
      </svg>
    ),
  };

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      {logos[brand] || <span style={{ fontWeight: 900, fontSize: 14, color: "#374151", textAlign: "center" }}>{brand}</span>}
    </div>
  );
};

const brands = ["NVIDIA","AMD","Intel","Asus","Gigabyte","MSI","Sapphire","Apple","Samsung","Sony","Dell","HP","Lenovo","Microsoft","LG","Google"];

const products = [
  { id:1,  name:'MacBook Pro 16" M3',        brand:"Apple",     category:"Laptops",     img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1000&q=85", badge:"Sale",       rating:4.9, reviews:312, storage:"512GB SSD", ram:"18GB RAM",  color:"Space Black",      warranty:"1 Year Apple",     desc:"The most powerful MacBook ever built. M3 Pro chip, up to 22 hours battery life, Liquid Retina XDR display. Best-in-class performance for creative professionals." },
  { id:2,  name:"Samsung Galaxy S24 Ultra",   brand:"Samsung",   category:"Smartphones", img:"https://images.unsplash.com/photo-1709744722656-9b850470293f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8U2Ftc3VuZyUyMEdhbGF4eSUyMFMyNCUyMFVsdHJhfGVufDB8fDB8fHww", badge:"Sale",       rating:4.8, reviews:245, storage:"256GB",    ram:"12GB RAM",  color:"Titanium Black",   warranty:"2 Years Samsung",  desc:"Galaxy AI transforms your workflow. 200MP pro-grade camera, S Pen precision, Snapdragon 8 Gen 3. The ultimate Galaxy experience." },
  { id:3,  name:"Sony WH-1000XM5",            brand:"Sony",      category:"Audio",       img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&q=85", badge:"Top Rated",  rating:4.9, reviews:528, storage:"—",         ram:"—",          color:"Midnight Black",   warranty:"1 Year Sony",      desc:"Industry-leading noise cancellation with 8 microphones. 30-hour battery, crystal clear calls. Multipoint connection for two devices." },
  { id:4,  name:'iPad Pro 12.9" M2',          brand:"Apple",     category:"Tablets",     img:"https://images.unsplash.com/photo-1561154464-82e9adf32764?w=1000&q=85", badge:"Sale",       rating:4.8, reviews:189, storage:"256GB",    ram:"8GB RAM",   color:"Silver",           warranty:"1 Year Apple",     desc:"The ultimate iPad with M2 chip, Liquid Retina XDR display. Apple Pencil and Magic Keyboard support. ProRes video, Wi-Fi 6E." },
  { id:5,  name:"Dell XPS 15 9530",           brand:"Dell",      category:"Laptops",     img:"https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=1000&q=85", badge:"Sale",       rating:4.7, reviews:143, storage:"1TB SSD",  ram:"32GB RAM",  color:"Platinum Silver",  warranty:"1 Year Dell",      desc:"Intel Core i9, NVIDIA GeForce RTX 4060, stunning 3.5K OLED display. The complete performance powerhouse for professionals." },
  { id:6,  name:'LG OLED 65" C3 4K TV',      brand:"LG",        category:"TVs",         img:"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=1000&q=85", badge:"Sale",       rating:4.9, reviews:402, storage:"—",         ram:"—",          color:"Black",            warranty:"2 Years LG",       desc:"Perfect blacks with OLED evo. α9 AI Processor Gen6, Dolby Vision IQ, Dolby Atmos. Smart TV with webOS 23." },
  { id:7,  name:"Canon EOS R5 Mark II",       brand:"Canon",     category:"Cameras",     img:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1000&q=85", badge:"Pro",        rating:4.9, reviews:98,  storage:"Dual Card", ram:"—",          color:"Black",            warranty:"2 Years Canon",    desc:"45MP full-frame CMOS, 8K RAW video, 8.5-stop IBIS. Dual Pixel CMOS AF II with eye-tracking. The professional's choice." },
  { id:8,  name:"Bose QuietComfort 45",       brand:"Bose",      category:"Audio",       img:"https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=1000&q=85", badge:"Sale",       rating:4.7, reviews:376, storage:"—",         ram:"—",          color:"White Smoke",      warranty:"1 Year Bose",      desc:"World-class Bose noise cancellation. TriPort acoustic architecture. 22-hour battery, Quiet and Aware modes." },
  { id:9,  name:"Google Pixel 8 Pro",         brand:"Google",    category:"Smartphones", img:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=1000&q=85", badge:"Sale",       rating:4.8, reviews:287, storage:"256GB",    ram:"12GB RAM",  color:"Obsidian",         warranty:"3 Years Google",   desc:"Google Tensor G3 chip. Magic Eraser, Best Take, Photo Unblur. 7 years of Android updates. The purest Android experience." },
  { id:10, name:"iPhone 15 Pro Max",          brand:"Apple",     category:"Smartphones", img:"https://images.unsplash.com/photo-1709178295038-acbeec786fcf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aXBob25lJTIwMTUlMjBwcm8lMjBtYXh8ZW58MHx8MHx8fDA%3D", badge:"Premium",    rating:4.9, reviews:631, storage:"512GB",    ram:"8GB RAM",   color:"Natural Titanium", warranty:"1 Year Apple",     desc:"Titanium design, A17 Pro chip, 48MP camera with 5x optical zoom. Action Button, USB 3. ProRes video. The most advanced iPhone." },
  { id:11, name:"Samsung Galaxy S24+",        brand:"Samsung",   category:"Smartphones", img:"https://images.unsplash.com/photo-1706372124839-f35d821ccd24?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U2Ftc3VuZyUyMEdhbGF4eSUyMFMyNCUyQnxlbnwwfHwwfHx8MA%3D%3D", badge:"Sale",       rating:4.8, reviews:198, storage:"256GB",    ram:"12GB RAM",  color:"Cobalt Violet",    warranty:"2 Years Samsung",  desc:"Galaxy AI built in. 50MP triple camera, 4,900mAh battery with 45W fast charging. Seven years of OS updates." },
  { id:12, name:"Sony Xperia 1 VI",           brand:"Sony",      category:"Smartphones", img:"https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=1000&q=85", badge:"New",        rating:4.7, reviews:87,  storage:"256GB",    ram:"12GB RAM",  color:"Black",            warranty:"2 Years Sony",     desc:"Zeiss optics, 52–170mm zoom, 4K 120fps video. 6.5-inch 4K HDR OLED. Snapdragon 8 Gen 3. The creator's smartphone." },
  { id:13, name:"OnePlus 12 5G",              brand:"OnePlus",   category:"Smartphones", img:"https://images.unsplash.com/photo-1567581935884-3349723552ca?w=1000&q=85", badge:"Sale",       rating:4.7, reviews:165, storage:"256GB",    ram:"12GB RAM",  color:"Silky Black",      warranty:"2 Years OnePlus",  desc:"Snapdragon 8 Gen 3, Hasselblad 50MP triple cameras. 100W SUPERVOOC — 0 to 100% in 26 minutes. 5400mAh battery." },
  { id:14, name:"Huawei MatePad Pro 13.2",    brand:"Huawei",    category:"Tablets",     img:"https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=1000&q=85", badge:"Sale",       rating:4.6, reviews:112, storage:"256GB",    ram:"8GB RAM",   color:"Space Grey",       warranty:"2 Years Huawei",   desc:"13.2-inch OLED display, Kirin 9000S chip, M-Pencil support. Stunning productivity tablet with slim 5.1mm body." },
  { id:15, name:"Asus ROG Phone 8 Pro",       brand:"Asus",      category:"Smartphones", img:"https://images.unsplash.com/photo-1592890288564-76628a30a657?w=1000&q=85", badge:"Sale",       rating:4.8, reviews:203, storage:"512GB",    ram:"16GB RAM",  color:"Phantom Black",    warranty:"2 Years Asus",     desc:"Snapdragon 8 Gen 3, 165Hz AMOLED display, 65W fast charging. Tri-cooling system for marathon gaming sessions." },
  { id:16, name:"Xiaomi 14 Ultra",            brand:"Xiaomi",    category:"Smartphones", img:"https://images.unsplash.com/photo-1580910051074-3eb694886505?w=1000&q=85", badge:"Sale",       rating:4.7, reviews:178, storage:"512GB",    ram:"16GB RAM",  color:"Titanium White",   warranty:"2 Years Xiaomi",   desc:"Leica Summilux quad camera, 1-inch Sony sensor, Snapdragon 8 Gen 3. 90W wired + 80W wireless charging. Photography powerhouse." },
  { id:17, name:"Microsoft Surface Pro 10",   brand:"Microsoft", category:"Tablets",     img:"https://images.unsplash.com/photo-1612831455359-970e23a1e4e9?w=1000&q=85", badge:"Sale",       rating:4.6, reviews:145, storage:"512GB",    ram:"16GB RAM",  color:"Platinum",         warranty:"1 Year Microsoft", desc:"Intel Core Ultra 7, 13-inch PixelSense Flow display. Surface Slim Pen 2 included. The most versatile laptop/tablet hybrid." },
  { id:18, name:"Microsoft Surface Laptop 6", brand:"Microsoft", category:"Laptops",     img:"https://images.unsplash.com/photo-1526570207772-784d36084510?w=1000&q=85", badge:"New",        rating:4.7, reviews:134, storage:"512GB",    ram:"16GB RAM",  color:"Sage",             warranty:"1 Year Microsoft", desc:"Intel Core Ultra 7, 13.5-inch PixelSense touchscreen. Copilot AI key. 18-hour battery. Ultra-slim premium design." },
  { id:19, name:"LG UltraFine 32 4K Monitor",brand:"LG",       category:"TVs",         img:"https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=1000&q=85", badge:"Sale",       rating:4.8, reviews:267, storage:"—",         ram:"—",          color:"Black",            warranty:"2 Years LG",       desc:"4K IPS panel, 99% DCI-P3 colour space. USB-C 96W charging, built-in speakers. Ideal for creative professionals and designers." },
  { id:20, name:"Asus ZenBook 14 OLED",       brand:"Asus",      category:"Laptops",     img:"https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=1000&q=85", badge:"Sale",       rating:4.7, reviews:189, storage:"1TB SSD",  ram:"16GB RAM",  color:"Ponder Blue",      warranty:"2 Years Asus",     desc:"AMD Ryzen 7 7745H, stunning 14-inch OLED display, 120Hz refresh. 2.8mm slim, 1.2kg ultralight. ASUS Dial for creative control." },
  { id:21, name:"Xiaomi Smart TV X65",        brand:"Xiaomi",    category:"TVs",         img:"https://images.unsplash.com/photo-1461151304267-38535e780c79?w=1000&q=85", badge:"Sale",       rating:4.5, reviews:223, storage:"—",         ram:"—",          color:"Black",            warranty:"1 Year Xiaomi",    desc:"65-inch 4K UHD, Dolby Vision & Atmos, built-in Google TV. Hands-free Google Assistant. Vivid picture at a brilliant UK price." },
  { id:22, name:"Huawei Watch GT 4",          brand:"Huawei",    category:"Audio",       img:"https://images.unsplash.com/photo-1705495140141-d955bab1ebf0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fEh1YXdlaSUyMFdhdGNoJTIwR1QlMjA0fGVufDB8fDB8fHww", badge:"Sale",       rating:4.6, reviews:156, storage:"—",         ram:"—",          color:"Brown Leather",    warranty:"1 Year Huawei",    desc:"14-day battery life, ECG & blood oxygen monitoring, 100+ workout modes. Elegant design, real leather strap. Fitness meets fashion." },
  { id:23, name:"HP Spectre x360 14",         brand:"HP",        category:"Laptops",     img:"https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=1000&q=85", badge:"Sale",       rating:4.6, reviews:121, storage:"1TB SSD",  ram:"16GB RAM",  color:"Nightfall Black",  warranty:"1 Year HP",        desc:"2-in-1 with Intel Core Ultra 7, OLED 2.8K display, HP Sure View privacy. Pen included. Aluminium body that transforms from laptop to tablet." },
  { id:24, name:"Lenovo ThinkPad X1 Carbon",  brand:"Lenovo",    category:"Laptops",     img:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1000&q=85", badge:"Business",   rating:4.7, reviews:209, storage:"512GB",    ram:"16GB RAM",  color:"Deep Black",       warranty:"3 Years Lenovo",   desc:"Intel Core Ultra 7, MIL-SPEC durability, 15-hour battery. Legendary ThinkPad keyboard. 1.12kg ultra-light for professionals." },
  { id:25, name:"AirPods Pro (2nd Gen)",     brand:"Apple",     category:"Audio",       img:"https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=1200&q=90", badge:"New",        rating:4.9, reviews:487, storage:"—",         ram:"—",          color:"White",            warranty:"1 Year Apple",     desc:"Apple H2 chip delivers up to 2× more Active Noise Cancellation. Adaptive Audio, Transparency mode and Personalised Spatial Audio with dynamic head tracking. Up to 6 hours listening per charge and 30 hours with the USB-C MagSafe charging case." },
];


const platforms = [
  { brand:"AMD",    install:"We supply, install and integrate AMD EPYC servers and Instinct accelerators.", tasks:["Server & accelerator installation","BIOS, firmware & driver setup","Virtualisation & cluster integration"], desc:"EPYC server processors for enterprise compute and virtualisation, and Instinct accelerators for AI and high-performance computing.", link:"https://www.amd.com/en/solutions/data-center.html", linkLabel:"AMD Data Centre Solutions" },
  { brand:"NVIDIA", install:"We install and integrate NVIDIA GPU servers for AI and accelerated computing.", tasks:["GPU server racking & cabling","High-speed networking & storage","Driver, CUDA & platform setup"], desc:"Data centre GPUs for AI training, inference and accelerated computing. For multi-server deployments, we also consider how networking and storage will keep the GPUs supplied with data.", link:"https://www.nvidia.com/en-gb/data-center/", linkLabel:"NVIDIA Data Centre" },
  { brand:"Intel",  install:"We deploy, upgrade and integrate Intel Xeon server platforms.", tasks:["Xeon server deployment","Refreshes & migrations","Memory, I/O & workload sizing"], desc:"Xeon-based server platforms for enterprise applications, virtualisation and infrastructure refreshes. We assess processor, memory and I/O requirements against the workload and existing equipment.", link:"https://www.intel.com/content/www/us/en/products/details/processors/xeon.html", linkLabel:"Intel Xeon Processors" },
];

const categories = ["All","Laptops","Smartphones","Tablets","Audio","TVs","Cameras"];

const features = [
  { icon:"truck", title:"Free UK Delivery", desc:"On all orders over £50", sub:"Next day available", color:"#3B82F6", bg:"rgba(59,130,246,0.1)" },
  { icon:"shield", title:"Secure Payments", desc:"256-bit SSL encrypted", sub:"All major cards accepted", color:"#10B981", bg:"rgba(16,185,129,0.1)" },
  { icon:"refresh", title:"30-Day Returns", desc:"Hassle-free returns", sub:"No questions asked", color:"#F59E0B", bg:"rgba(245,158,11,0.1)" },
  { icon:"award", title:"Official Retailer", desc:"100% genuine products", sub:"Full manufacturer warranty", color:"#EC4899", bg:"rgba(236,72,153,0.1)" },
];


const blogPosts = [
  {
    id:1, title:"Top 5 Laptops for Students in 2025", category:"Laptops", date:"5 Mar 2025", read:"6 min read",
    img:"https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=1100&q=85",
    excerpt:"Starting university? We round up the best portable, powerful laptops that won't break the bank but will last all day.",
    author:"OviyaTech Team",
    content:[
      "Starting university or college is exciting — but choosing the right laptop can feel overwhelming. We've tested the latest models and narrowed it down to the five best options for students in 2025.",
      "**1. MacBook Air M3 (£1,099)** — The M3 chip delivers desktop-class performance in a remarkably light chassis. With up to 18 hours of battery life, you'll rarely need to carry a charger. The fanless design means it's whisper-quiet during lectures. For students in creative or programming courses, this is the gold standard.",
      "**2. Dell XPS 13 9340 (£999)** — Intel Core Ultra inside a chassis that weighs just 1.17kg. The 13.4-inch InfinityEdge display is sharp and colour-accurate. The keyboard is among the best on a Windows laptop. Battery life stretches beyond 12 hours in real-world use.",
      "**3. Lenovo IdeaPad Flex 5 (£649)** — Unbeatable value. A 2-in-1 touchscreen design that doubles as a tablet. The AMD Ryzen 7 processor handles multitasking without a sweat. At this price point, nothing comes close.",
      "**4. HP Pavilion 15 (£549)** — A solid all-rounder with a 15.6-inch display for those who need screen real estate. Intel Core i5, 16GB RAM, and a 512GB SSD come standard. Great for essay writing, spreadsheets, and video calls.",
      "**5. Asus ZenBook 14 OLED (£799)** — That OLED display is genuinely stunning — colours pop and blacks are deep. Thin, lightweight, and powerful. The AMD Ryzen 7 7745H makes light work of anything a student will throw at it.",
      "**Our Verdict:** For most students, the MacBook Air M3 is worth every penny if budget allows. For value, the Lenovo IdeaPad Flex 5 is hard to beat. Contact OviyaTech for the best current prices on all models.",
    ]
  },
  {
    id:2, title:"iPhone vs Samsung: Which Should You Buy?", category:"Smartphones", date:"20 Feb 2025", read:"8 min read",
    img:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=1100&q=85",
    excerpt:"The eternal debate. We put the latest flagship phones head-to-head across performance, camera, battery, and value.",
    author:"Tech Desk",
    content:[
      "Every year the question resurfaces: iPhone or Samsung? We've spent weeks with both the iPhone 15 Pro Max and Samsung Galaxy S24 Ultra to give you a definitive answer.",
      "**Performance** — The A17 Pro chip in the iPhone 15 Pro Max remains the fastest mobile processor on the planet. It edges out the Snapdragon 8 Gen 3 in the S24 Ultra in raw benchmarks. However, both phones are more than fast enough for any real-world task.",
      "**Camera** — This is genuinely close. The S24 Ultra's 200MP sensor captures extraordinary detail in good light and its 10x optical zoom is class-leading. The iPhone's 48MP system wins on video: ProRes recording and computational photography produce the most cinematic results of any smartphone.",
      "**Battery & Charging** — Samsung wins clearly here. The 5,000mAh battery easily lasts two full days. More importantly, 45W wired charging gets you to full in under an hour. Apple's charging remains slower — though MagSafe wireless is convenient.",
      "**Ecosystem** — This is where many people make their decision. If you already own a Mac, iPad, or Apple Watch, the iPhone integrates seamlessly. Samsung's ecosystem with Galaxy Watch and Windows PC connectivity is similarly mature.",
      "**Verdict:** There is no wrong answer. Choose iPhone if you're in the Apple ecosystem or prioritise video. Choose Samsung if you want the best zoom camera, longer battery, or the S Pen.",
    ]
  },
  {
    id:3, title:"Best Noise-Cancelling Headphones Tested", category:"Audio", date:"10 Jan 2025", read:"5 min read",
    img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1100&q=85",
    excerpt:"From Sony to Bose, we put 7 leading over-ear headphones through rigorous real-world testing.",
    author:"Audio Editor",
    content:[
      "Noise-cancelling headphones have become essential kit for commuters, remote workers, and frequent flyers alike. We spent a month testing seven of the top models to find the best.",
      "**Sony WH-1000XM5 — Winner Overall** — Sony's flagship remains the benchmark for noise cancellation. Eight microphones and two dedicated processors work together to eliminate virtually all ambient noise. The 30-hour battery, comfortable over-ear fit, and exceptional call quality make this our top pick. Available at OviyaTech for £349.",
      "**Bose QuietComfort 45 — Best Comfort** — Bose pioneered noise cancellation, and the QC45 still delivers outstanding performance. The clamping force is lighter than Sony's, making it the most comfortable choice for all-day wear. 22-hour battery. If you wear headphones for 8+ hours a day, choose Bose.",
      "**Apple AirPods Max — Best for Apple Users** — £549 is a significant premium, but if you're in the Apple ecosystem, the integration is unmatched. Instant switching between devices, Spatial Audio, and Transparency mode are genuinely brilliant.",
      "**Our Recommendation:** For most people, the Sony WH-1000XM5 represents the best combination of ANC performance, sound quality, battery life, and price. We stock all models at OviyaTech — contact us for the best prices.",
    ]
  },
];


const ADDRESS = "Unit 5, 165 Tunnel Avenue, London, England, SE10 0PW";

export default function OviyaTech() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [toast, setToast] = useState("");
  const [gpuSeg, setGpuSeg] = useState("All");
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [showAllGpus, setShowAllGpus] = useState(false);
  const [route, setRoute] = useState(parseRoute);
  const [gpuBrand, setGpuBrand] = useState("All");
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showCookie, setShowCookie] = useState(true);
  const [contactForm, setContactForm] = useState({ name:"", email:"", phone:"", message:"" });
  const [financingForm, setFinancingForm] = useState({ name:"", business:"", email:"", phone:"", amount:"", message:"" });
  const [financingStatus, setFinancingStatus] = useState("");
  const [financingSending, setFinancingSending] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const contactRef = useRef(null);
  const financingRef = useRef(null);
  const productsRef = useRef(null);
  const servicesRef = useRef(null);

  const cartCount = cart.reduce((s,i)=>s+i.qty,0);

  useEffect(()=>{ const fn=()=>setRoute(parseRoute()); window.addEventListener("popstate",fn); return ()=>window.removeEventListener("popstate",fn); },[]);
  useEffect(()=>{ const h=window.location.hash.slice(1); if(h) setTimeout(()=>document.getElementById(h)?.scrollIntoView(),150); },[]);
  useEffect(()=>{
    const base="OviyaTech";
    document.title = route.page==="service" ? `${serviceBySlug[route.slug].title} | ${base}`
      : route.page==="about" ? `Our Story — System Builders | ${base}`
      : `${base} | System Builders — Gaming PCs, GPUs & Data Centres, London`;
  },[route]);
  useEffect(()=>{ const fn=()=>setScrolled(window.scrollY>60); window.addEventListener("scroll",fn); return ()=>window.removeEventListener("scroll",fn); },[]);

  const showToast = msg => { setToast(msg); setTimeout(()=>setToast(""),3000); };
  const addToCart = p => {
    setCart(prev=>{ const ex=prev.find(i=>i.id===p.id); if(ex)return prev.map(i=>i.id===p.id?{...i,qty:i.qty+1}:i); return [...prev,{...p,qty:1}]; });
    showToast(`${p.name} added to cart!`);
  };
  const removeFromCart = id => setCart(prev=>prev.filter(i=>i.id!==id));
  const purchaseCart = () => {
    const items = cart.map(i=>`${i.name} x${i.qty}`).join(", ");
    const subject = encodeURIComponent("OviyaTech Order Enquiry");
    const body = encodeURIComponent(`Hello OviyaTech,\n\nI would like to purchase:\n\n${items}\n\nPlease confirm availability and payment details.\n\nThank you.`);
    window.open(`mailto:info@oviyatech.com?subject=${subject}&body=${body}`,"_blank");
  };
  const filteredProducts = activeCategory==="All" ? products : products.filter(p=>p.category===activeCategory);
  const filteredGpus = gpus.filter(x=>(gpuSeg==="All"||x.segment===gpuSeg)&&(gpuBrand==="All"||x.brand===gpuBrand));
  const navigate = (path, hash) => {
    setMenuOpen(false);
    const changed = path !== window.location.pathname;
    if (changed || hash) window.history.pushState({}, "", hash ? `${path}#${hash}` : path);
    if (changed) setRoute(parseRoute());
    if (hash) setTimeout(()=>document.getElementById(hash)?.scrollIntoView({behavior:"smooth"}), changed?80:0);
    else window.scrollTo({top:0,behavior:"instant"});
  };
  const goSection = id => id.startsWith("/") ? navigate(id) : navigate("/", id);
  const requestQuote = text => {
    setContactForm(f=>({...f,message:text||"Hi OviyaTech, I'd like a trade quote. Please get in touch."}));
    contactRef.current?.scrollIntoView({behavior:"smooth"});
  };
  const bookInstall = brand => {
    setContactForm(f=>({...f,message:`Hi OviyaTech, I'd like to book help installing and integrating ${brand ? brand+" systems" : "data centre / IT infrastructure"}. Please get in touch to discuss.`}));
    contactRef.current?.scrollIntoView({behavior:"smooth"});
  };
  const handleContact = async e => { e.preventDefault(); setSending(true); await new Promise(r=>setTimeout(r,1500)); setSending(false); setFormStatus("success"); setContactForm({name:"",email:"",phone:"",message:""}); setTimeout(()=>setFormStatus(""),6000); };
  const handleFinancing = async e => { e?.preventDefault(); setFinancingSending(true); await new Promise(r=>setTimeout(r,1500)); setFinancingSending(false); setFinancingStatus("success"); setFinancingForm({ name:"", business:"", email:"", phone:"", amount:"", message:"" }); setTimeout(()=>setFinancingStatus(""),7000); };

  const renderStars = rating => Array.from({length:5},(_,i)=>(
    <span key={i} style={{color:i<Math.floor(rating)?"#F59E0B":"#E5E7EB",fontSize:18}}>★</span>
  ));

  const formatBlog = content => content.map((para,i)=>{
    const html = para.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>');
    return <p key={i} dangerouslySetInnerHTML={{__html:html}} style={{marginBottom:14,lineHeight:1.85,color:"#374151",fontSize:15}}/>;
  });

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

  const inputStyle = {width:"100%",padding:"13px 16px",border:`1.5px solid ${C.border}`,borderRadius:12,fontSize:15,outline:"none",fontFamily:"inherit",transition:"border-color .2s"};

  return (
    <div style={{fontFamily:"'Inter',sans-serif",background:C.cream,color:C.text,overflowX:"hidden",width:"100%",margin:"0 auto",minWidth:0}}>
      <style>{css+pageCss}</style>

      {/* Toast */}
      {toast && <div style={{position:"fixed",bottom:100,left:"50%",transform:"translateX(-50%)",background:C.dark,color:"#fff",padding:"13px 26px",borderRadius:50,fontWeight:800,zIndex:9999,animation:"toastIn .3s ease",whiteSpace:"nowrap",boxShadow:"0 8px 28px rgba(0,0,0,.25)",fontSize:14}}>{toast}</div>}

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
                  <button className="btn-grad" onClick={()=>{addToCart(selectedProduct);setSelectedProduct(null);}} style={{flex:1,minWidth:150,borderRadius:11,padding:"13px 0",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
                    <Icon name="shoppingCart" size={16} color="#fff"/> Add to Cart
                  </button>
                  <a href="mailto:info@oviyatech.com" style={{flex:1,minWidth:150,display:"flex",alignItems:"center",justifyContent:"center",gap:8,padding:"13px 0",borderRadius:11,background:"linear-gradient(135deg,#F97316,#EC4899,#8B5CF6)",color:"#fff",fontWeight:800,fontSize:14,textDecoration:"none"}}>
                    <Icon name="mail" size={16} color="#fff"/> Enquire
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </ModalWrapper>

      {/* Cart Modal */}
      <ModalWrapper show={cartOpen} onClose={()=>setCartOpen(false)} wide>
        <h2 style={{fontFamily:"'Inter',sans-serif",fontWeight:800,letterSpacing:"-0.03em",fontSize:"1.4rem",color:C.dark,marginBottom:24,display:"flex",alignItems:"center",gap:10}}>
          <Icon name="shoppingCart" size={22} color={C.purple}/> Your Cart
          {cartCount>0&&<span style={{background:C.pink,color:"#fff",borderRadius:50,padding:"2px 10px",fontSize:13}}>{cartCount}</span>}
        </h2>
        {cart.length===0 ? (
          <div style={{textAlign:"center",padding:"40px 0",color:C.textGray}}>
            <Icon name="shoppingCart" size={48} color="#E5E7EB"/>
            <p style={{marginTop:16,fontSize:16}}>Your cart is empty</p>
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
                Clicking <strong>"Purchase Now"</strong> will open your email app with a ready-made enquiry to <strong>info@oviyatech.com</strong>. Our team will confirm details and payment.
              </p>
              <button className="btn-grad" onClick={purchaseCart} style={{width:"100%",borderRadius:12,padding:14,fontSize:15,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
                <Icon name="mail" size={18} color="#fff"/> Purchase Now — Send Enquiry
              </button>
            </div>
          </>
        )}
      </ModalWrapper>

      {/* Blog Detail Modal */}
      <ModalWrapper show={!!selectedBlog} onClose={()=>setSelectedBlog(null)} blog>
        {selectedBlog && (
          <div>
            <img src={selectedBlog.img} alt={selectedBlog.title} style={{width:"100%",height:210,objectFit:"cover",borderRadius:16,marginBottom:20}}/>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12,flexWrap:"wrap"}}>
              <span style={{background:"linear-gradient(135deg,#F97316,#EC4899,#8B5CF6)",color:"#fff",padding:"4px 13px",borderRadius:50,fontSize:11,fontWeight:800}}>{selectedBlog.category}</span>
              <span style={{fontSize:12,color:C.textGray,display:"flex",alignItems:"center",gap:4}}><Icon name="calendar" size={12} color={C.textGray}/>{selectedBlog.date}</span>
              <span style={{fontSize:12,color:C.textGray,display:"flex",alignItems:"center",gap:4}}><Icon name="clock" size={12} color={C.textGray}/>{selectedBlog.read}</span>
            </div>
            <h2 style={{fontFamily:"'Inter',sans-serif",fontWeight:800,letterSpacing:"-0.03em",fontSize:"1.35rem",color:C.dark,marginBottom:14,lineHeight:1.35}}>{selectedBlog.title}</h2>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:20,paddingBottom:16,borderBottom:`1px solid ${C.border}`}}>
              <div style={{width:32,height:32,borderRadius:"50%",background:"linear-gradient(135deg,#F97316,#EC4899,#8B5CF6)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <Icon name="user" size={14} color="#fff"/>
              </div>
              <span style={{fontSize:13,fontWeight:700,color:C.dark}}>{selectedBlog.author}</span>
            </div>
            <div>{formatBlog(selectedBlog.content)}</div>
            <div style={{marginTop:22,paddingTop:16,borderTop:`1px solid ${C.border}`,display:"flex",gap:10}}>
              <a href="mailto:info@oviyatech.com" className="btn-grad" style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:8,padding:"12px 0",borderRadius:12,fontWeight:800,fontSize:14,textDecoration:"none"}}>
                <Icon name="mail" size={16} color="#fff"/> Email Us
              </a>
            </div>
          </div>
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
          <h2 style={{fontFamily:"'Inter',sans-serif",fontWeight:800,letterSpacing:"-0.03em",fontSize:"1.35rem",color:C.dark}}>Terms & Conditions</h2>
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
      <nav className={`site-nav${scrolled?" scrolled":""}`}>
        <div className="nav-inner">
          <a href="/" onClick={e=>{e.preventDefault();navigate("/");}} style={{display:"flex",alignItems:"center"}}>
            <img src={LOGO_FULL} alt="OviyaTech" style={{height:40,width:"auto",display:"block"}}/>
          </a>
          <ul className="dsk-nav" style={{display:"flex",gap:26,alignItems:"center",listStyle:"none"}}>
            {NAV.map(([id,label])=>(
              <li key={id}><a className={`nav-a${(id==="/about"&&route.page==="about")||(id==="services"&&route.page==="service")?" active":""}`} href={id.startsWith("/")?id:`/#${id}`} onClick={e=>{e.preventDefault();goSection(id);}}>{label}</a></li>
            ))}
          </ul>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <button className="btn-ghost-dark nav-quote" onClick={()=>requestQuote()} style={{borderRadius:999,padding:"10px 18px",fontSize:14}}>Get a Quote</button>
            <button className="btn-grad" onClick={()=>setCartOpen(true)} style={{borderRadius:999,padding:"10px 18px",fontSize:14,display:"flex",alignItems:"center",gap:8}}>
              <Icon name="shoppingCart" size={17} color="#fff"/>
              Cart {cartCount>0&&<span style={{background:"#fff",color:C.purpleDark,borderRadius:"50%",width:20,height:20,display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900}}>{cartCount}</span>}
            </button>
            <button className="hmb" aria-label="Menu" style={{display:"none",background:"none",border:"none",cursor:"pointer"}} onClick={()=>setMenuOpen(!menuOpen)}>
              <Icon name={menuOpen?"x":"menu"} size={26} color={C.text}/>
            </button>
          </div>
        </div>
        <div className={`mobile-menu${menuOpen?" open":""}`}>
          {NAV.map(([id,label])=>(
            <a key={id} href={id.startsWith("/")?id:`/#${id}`} style={{color:C.text,fontWeight:700,fontSize:18,textDecoration:"none"}} onClick={e=>{e.preventDefault();goSection(id);}}>{label}</a>
          ))}
          <button className="btn-grad" onClick={()=>{setMenuOpen(false);requestQuote();}} style={{borderRadius:12,padding:"13px 0",fontSize:15}}>Get a Quote</button>
        </div>
      </nav>

      {route.page==="service" && <ServicePage key={route.slug} service={serviceBySlug[route.slug]} navigate={navigate} requestQuote={requestQuote}/>}
      {route.page==="about" && <AboutPage navigate={navigate} requestQuote={requestQuote}/>}

      {route.page==="home" && <>
      {/* ═══ HERO ═══ */}
      <section id="home" className="hero">
        <div className="hero-grid"/>
        <div className="hero-glow1"/>
        <div className="hero-glow2"/>
        <div className="hero-inner">
          <div style={{animation:"slideUp .8s ease"}}>
            <span className="pill"><span className="pill-tag">System builders</span>Gaming PCs · Workstations · Data centres</span>
            <h1 className="hero-h1">We build the systems <span className="grad-text">that power you.</span></h1>
            <p className="hero-sub">OviyaTech designs, builds and integrates high-performance systems — custom gaming computers and workstations, GPU servers and complete data centre environments — using the latest graphics cards from ASUS, GIGABYTE, PNY, MSI and Sapphire.</p>
            <div style={{display:"flex",gap:14,flexWrap:"wrap",marginTop:36}}>
              <a href="/services/gaming-pc-builds" className="btn-grad" onClick={e=>{e.preventDefault();navigate("/services/gaming-pc-builds");}} style={{borderRadius:999,padding:"16px 30px",fontSize:16,display:"flex",alignItems:"center",gap:10}}>Build a Gaming PC <Icon name="arrowRight" size={18} color="#fff"/></a>
              <a href="/services/data-centre-builds" onClick={e=>{e.preventDefault();navigate("/services/data-centre-builds");}} style={{background:"rgba(255,255,255,.06)",color:"#fff",border:"1px solid rgba(255,255,255,.22)",borderRadius:999,padding:"15px 28px",fontWeight:700,fontSize:16}}>Plan a Data Centre</a>
            </div>
            <a href="/#gpus" onClick={e=>{e.preventDefault();goSection("gpus");}} style={{display:"inline-flex",alignItems:"center",gap:6,marginTop:18,color:"rgba(255,255,255,.7)",fontWeight:600,fontSize:15}}>or shop graphics cards <Icon name="arrowRight" size={14} color="currentColor"/></a>
            <div className="hero-stats">
              {[{n:"5+",l:"Years trading"},{n:"10K+",l:"Customers served"},{n:"15+",l:"Leading brands"},{n:"100%",l:"Genuine stock"}].map(x=>(
                <div key={x.l}><div className="hero-stat-n">{x.n}</div><div className="hero-stat-l">{x.l}</div></div>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-frame"><img src={HERO_IMG} alt="High-performance graphics cards" fetchPriority="high"/></div>
            <div className="float-card" style={{top:-22,left:-28}}>
              <div className="float-ico" style={{background:"rgba(118,185,0,.18)"}}><Icon name="zap" size={20} color="#76B900"/></div>
              <div><div style={{fontWeight:800,fontSize:14}}>Custom gaming PCs</div><div style={{fontSize:12,color:"rgba(255,255,255,.6)"}}>Specified, built &amp; tested</div></div>
            </div>
            <div className="float-card" style={{bottom:-24,right:-20,animationDelay:"1.5s"}}>
              <div className="float-ico" style={{background:"rgba(139,92,246,.22)"}}><Icon name="server" size={20} color="#A78BFA"/></div>
              <div><div style={{fontWeight:800,fontSize:14}}>Data centre builds</div><div style={{fontSize:12,color:"rgba(255,255,255,.6)"}}>From scope to handover</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SERVICES (TOP) ═══ */}
      <section id="services" ref={servicesRef} className="section-pad" style={{background:C.white,padding:"100px 24px"}}>
        <div className="wrap">
          <div style={{marginBottom:40}}>
            <span className="section-label">What we do</span>
            <h2 className="h2" style={{marginTop:10,maxWidth:820}}>System builders — from gaming computers to data centres</h2>
            <p className="lead" style={{maxWidth:860}}>OviyaTech helps businesses plan, deploy, upgrade and retire data centre and enterprise IT infrastructure, and builds custom gaming computers and workstations. We manage the project, coordinate suppliers and installation teams, bring compute, storage and networking together, and document the environment for operational handover.</p>
          </div>
          <div className="build-grid" style={{marginBottom:56}}>
            {builds.map(slug=><BuildCard key={slug} s={serviceBySlug[slug]} navigate={navigate}/>)}
          </div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",gap:20,flexWrap:"wrap",marginBottom:24}}>
            <div>
              <h3 style={{fontWeight:800,fontSize:"clamp(1.4rem,2.4vw,1.8rem)",letterSpacing:"-0.03em",color:C.dark}}>Enterprise services</h3>
              <p style={{color:C.textGray,fontSize:15,marginTop:6}}>Click any service for the full details.</p>
            </div>
            <a href="/about" onClick={e=>{e.preventDefault();navigate("/about");}} className="more" style={{marginTop:0}}>Read our story <Icon name="arrowRight" size={14} color="currentColor"/></a>
          </div>
          <div className="svc-grid">
            {enterpriseServices.map(sv=><ServiceCard key={sv.slug} s={sv} navigate={navigate}/>)}
          </div>
        </div>
      </section>

      {/* ═══ BRAND STRIP ═══ */}
      <section id="brands" style={{background:C.white,borderBottom:`1px solid ${C.border}`,padding:"34px 0"}}>
        <div style={{textAlign:"center",fontSize:12,fontWeight:700,letterSpacing:"2px",textTransform:"uppercase",color:"#9CA3AF",marginBottom:22}}>Authorised supplier of the world's leading technology brands</div>
        <div className="marquee">
          <div className="marquee-track">
            {[...brands,...brands].map((b,i)=>(
              <div key={b+i} className="mq-logo" title={b}><OfficialLogo brand={b}/></div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ GPUS ═══ */}
      <section id="gpus" className="section-pad" style={{background:C.cream,padding:"100px 24px"}}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="section-label">Graphics Cards</span>
              <h2 className="h2" style={{marginTop:10}}>GPUs for gaming, creators &amp; AI</h2>
              <p className="lead">The newest NVIDIA GeForce RTX 50 Series, RTX PRO Blackwell and AMD Radeon RX 9000 cards, plus data centre accelerators — from ASUS, GIGABYTE, PNY, MSI and Sapphire.</p>
            </div>
            <div className="seg">
              {gpuSegments.map(sg=>(
                <button key={sg} className={gpuSeg===sg?"on":""} onClick={()=>setGpuSeg(sg)}>{sg}</button>
              ))}
            </div>
          </div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:28,alignItems:"center"}}>
            {gpuBrands.map(b=>(
              <button key={b} className={`chip${gpuBrand===b?" on":""}`} onClick={()=>setGpuBrand(b)}>{b==="All"?"All brands":b}</button>
            ))}
            <span style={{marginLeft:"auto",fontSize:13,color:C.textGray,fontWeight:600}}>{filteredGpus.length} {filteredGpus.length===1?"card":"cards"}</span>
          </div>
          <div className={`gpu-grid${showAllGpus?" expanded":""}`}>
            {filteredGpus.map((x,i)=>(
              <div key={x.id} className={`gpu-card${i>=6?" gpu-more":""}`}>
                <div className="gpu-img" onClick={()=>setSelectedProduct(x)} style={{cursor:"pointer"}}>
                  <img src={x.img} alt={x.name} loading="lazy"/>
                  <span className="seg-tag">{x.segment}</span>
                  {x.badge && <span className="badge-tag">{x.badge}</span>}
                </div>
                <div style={{padding:"18px 18px 20px",display:"flex",flexDirection:"column",flex:1}}>
                  <div style={{fontSize:12,fontWeight:800,color:C.purple,letterSpacing:".5px",textTransform:"uppercase"}}>{x.brand}</div>
                  <h3 style={{fontWeight:700,fontSize:15.5,color:C.dark,lineHeight:1.4,margin:"6px 0 12px",letterSpacing:"-0.01em"}}>{x.name}</h3>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:16,flex:1,alignContent:"flex-start"}}>
                    <span className="spec-chip">{x.specs[1].val}</span>
                    <span className="spec-chip">{x.specs[2].val}</span>
                  </div>
                  <div style={{fontSize:13,color:C.textGray,fontWeight:600,marginBottom:12}}>Price on request · trade pricing available</div>
                  <div style={{display:"flex",gap:8}}>
                    <button className="btn-view" style={{flex:1}} onClick={()=>setSelectedProduct(x)}><Icon name="eye" size={14} color="currentColor"/> Details</button>
                    <button className="btn-cart" style={{flex:1}} onClick={()=>addToCart(x)}><Icon name="shoppingCart" size={14} color="#fff"/> Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {filteredGpus.length>6 && !showAllGpus && (
            <div className="mobile-only" style={{justifyContent:"center",marginTop:24}}>
              <button className="btn-ghost-dark" onClick={()=>setShowAllGpus(true)} style={{borderRadius:999,padding:"12px 26px",fontSize:14}}>Show all {filteredGpus.length} GPUs</button>
            </div>
          )}
          {filteredGpus.length===0 && <p style={{textAlign:"center",color:C.textGray,padding:"40px 0"}}>No cards match this filter — <button onClick={()=>{setGpuSeg("All");setGpuBrand("All");}} style={{background:"none",border:"none",color:C.purple,fontWeight:700,cursor:"pointer",fontFamily:"inherit",fontSize:"inherit"}}>show all GPUs</button></p>}
          <div style={{marginTop:36,display:"flex",justifyContent:"center",alignItems:"center",gap:14,flexWrap:"wrap",textAlign:"center"}}>
            <span style={{color:C.textGray,fontSize:15}}>Looking for a specific model or multiple units?</span>
            <button className="btn-ghost-dark" onClick={()=>requestQuote("Hi OviyaTech, I'm looking for GPUs. Model(s) and quantity: ")} style={{borderRadius:999,padding:"11px 22px",fontSize:14}}>Request GPU pricing →</button>
          </div>
        </div>
      </section>

      {/* ═══ FEATURES ═══ */}
      <section style={{background:C.white,padding:"64px 24px",borderTop:`1px solid ${C.border}`,borderBottom:`1px solid ${C.border}`}}>
        <div className="wrap">
          <div className="feat-grid" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:20}}>
            {features.map((f,i)=>(
              <div key={i} style={{display:"flex",gap:14,alignItems:"flex-start"}}>
                <div style={{width:48,height:48,borderRadius:14,background:f.bg,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <Icon name={f.icon} size={22} color={f.color}/>
                </div>
                <div>
                  <div style={{fontWeight:800,fontSize:15.5,color:C.dark,marginBottom:3}}>{f.title}</div>
                  <div style={{fontSize:13.5,color:C.textGray,lineHeight:1.5}}>{f.desc} · {f.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PRODUCTS ═══ */}
      <section id="products" ref={productsRef} className="section-pad" style={{background:C.white,padding:"100px 24px",width:"100%"}}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="section-label">Shop</span>
              <h2 className="h2" style={{marginTop:10}}>Premium tech, genuine stock</h2>
              <p className="lead">Laptops, smartphones, tablets, audio, TVs and cameras from Apple, Samsung, Sony, Dell and more.</p>
            </div>
          </div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:32}}>
            {categories.map(cat=>(
              <button key={cat} className={`chip${activeCategory===cat?" on":""}`} onClick={()=>{setActiveCategory(cat);setShowAllProducts(false);}}>{cat}</button>
            ))}
          </div>
          <div className="prod-grid" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:20}}>
            {(showAllProducts?filteredProducts:filteredProducts.slice(0,8)).map(p=>(
              <div key={p.id} className="product-card" style={{background:C.white,borderRadius:22,overflow:"hidden",border:"1px solid #ECEAF2"}}>
                <div style={{position:"relative",aspectRatio:"4/3",overflow:"hidden",background:"#F3F2F7",cursor:"pointer"}} onClick={()=>setSelectedProduct(p)}>
                  <img src={p.img} alt={p.name} loading="lazy" style={{width:"100%",height:"100%",objectFit:"cover",transition:"transform .5s",display:"block"}} onMouseEnter={e=>e.target.style.transform="scale(1.06)"} onMouseLeave={e=>e.target.style.transform="scale(1)"}/>
                  {p.badge && <span className="badge-tag" style={{left:12,right:"auto"}}>{p.badge}</span>}
                </div>
                <div style={{padding:18}}>
                  <div style={{fontSize:12,color:C.purple,fontWeight:800,letterSpacing:".5px",textTransform:"uppercase"}}>{p.brand}</div>
                  <h3 style={{fontWeight:700,fontSize:15.5,color:C.dark,margin:"6px 0 14px",lineHeight:1.4,letterSpacing:"-0.01em"}}>{p.name}</h3>
                  <div style={{display:"flex",gap:8}}>
                    <button className="btn-view" style={{flex:1}} onClick={()=>setSelectedProduct(p)}><Icon name="eye" size={14} color="currentColor"/> Details</button>
                    <button className="btn-cart" style={{flex:1}} onClick={()=>addToCart(p)}><Icon name="shoppingCart" size={14} color="#fff"/> Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {filteredProducts.length>8 && (
            <div style={{display:"flex",justifyContent:"center",marginTop:34}}>
              <button className="btn-ghost-dark" onClick={()=>setShowAllProducts(v=>!v)} style={{borderRadius:999,padding:"12px 26px",fontSize:14}}>
                {showAllProducts?"Show fewer":`View all ${filteredProducts.length} products`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ═══ TRADE CTA ═══ */}
      <section style={{background:C.white,padding:"0 24px 100px"}}>
        <div className="wrap">
          <div className="cta-band">
            <div>
              <span className="section-label" style={{color:"#FDBA74"}}>For Business</span>
              <h2 style={{fontWeight:800,letterSpacing:"-0.035em",fontSize:"clamp(1.8rem,3.2vw,2.6rem)",lineHeight:1.12,margin:"12px 0 16px"}}>Buying for a team, studio or data centre?</h2>
              <p style={{color:"rgba(255,255,255,.68)",fontSize:16,lineHeight:1.7,maxWidth:560}}>Get trade pricing on GPUs, workstations, servers and bulk orders, with flexible business financing and expert advice on the right configuration.</p>
              <div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:28}}>
                <button className="btn-grad" onClick={()=>requestQuote()} style={{borderRadius:999,padding:"15px 28px",fontSize:15}}>Request a Trade Quote</button>
                <button onClick={()=>goSection("financing")} style={{background:"transparent",color:"#fff",border:"1px solid rgba(255,255,255,.28)",borderRadius:999,padding:"14px 26px",fontWeight:700,fontSize:15,cursor:"pointer",fontFamily:"inherit"}}>Explore Financing</button>
              </div>
            </div>
            <div className="cta-list">
              {["Volume & trade pricing","Workstation and server builds","Business financing from 1%–3%","Installation & integration available"].map(t=>(
                <div key={t} className="cta-li"><span style={{width:26,height:26,borderRadius:"50%",background:"rgba(16,185,129,.18)",display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name="check" size={14} color="#34D399"/></span>{t}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TECHNOLOGY PLATFORMS ═══ */}
      <section id="platforms" className="section-pad" style={{background:"linear-gradient(135deg,#0F0A1E,#1E0938)",padding:"100px 20px",width:"100%",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-80,left:-80,width:320,height:320,borderRadius:"50%",background:"rgba(139,92,246,.12)",pointerEvents:"none"}}/>
        <div style={{maxWidth:1280,margin:"0 auto",position:"relative",zIndex:2}}>
          <div style={{textAlign:"center",marginBottom:52}}>
            <span className="section-label" style={{color:C.orange}}>Systems Integration · Technology Brands & Platforms</span>
            <h2 style={{fontFamily:"'Inter',sans-serif",fontWeight:800,letterSpacing:"-0.03em",fontSize:"clamp(1.6rem,3vw,2.4rem)",color:"#fff",marginTop:10}}>
              We Integrate{" "}
              <span style={{background:"linear-gradient(135deg,#F97316,#EC4899,#8B5CF6)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>AMD, NVIDIA & Intel</span>{" "}Systems
            </h2>
            <p style={{color:"#fff",fontWeight:700,fontSize:"clamp(1rem,2vw,1.2rem)",marginTop:14}}>Book us to help install, configure and integrate your servers, GPUs, storage and networking.</p>
            <p style={{color:"rgba(255,255,255,.6)",lineHeight:1.8,fontSize:16,maxWidth:860,margin:"12px auto 0"}}>We work with technologies from AMD, NVIDIA, Intel and other infrastructure vendors. Platform selection depends on the workload, existing systems, expansion plans, and the power, cooling and rack capacity available on site.</p>
          </div>
          <div className="platforms-grid" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:22}}>
            {platforms.map(pl=>(
              <div key={pl.brand} className="service-card" style={{background:C.white,border:`1.5px solid ${C.border}`,borderRadius:20,padding:"28px 26px",display:"flex",flexDirection:"column"}}>
                <div style={{height:56,width:"70%",marginBottom:18}}><BrandLogo brand={pl.brand}/></div>
                <p style={{fontSize:15,fontWeight:800,color:C.dark,lineHeight:1.5,marginBottom:10}}>{pl.install}</p>
                <p style={{fontSize:14,color:"#4B5563",lineHeight:1.75,marginBottom:14}}>{pl.desc}</p>
                <ul style={{listStyle:"none",display:"flex",flexDirection:"column",gap:8,marginBottom:22,flex:1}}>
                  {pl.tasks.map(t=>(
                    <li key={t} style={{display:"flex",alignItems:"center",gap:8,fontSize:13.5,fontWeight:600,color:"#374151"}}>
                      <span style={{width:20,height:20,borderRadius:"50%",background:"rgba(16,185,129,.12)",display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Icon name="check" size={12} color="#10B981"/></span>{t}
                    </li>
                  ))}
                </ul>
                <button className="btn-grad" onClick={()=>bookInstall(pl.brand)} style={{borderRadius:12,padding:"13px 0",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginBottom:12}}>
                  <Icon name="calendar" size={16} color="#fff"/> Book {pl.brand} Installation
                </button>
                <a href={pl.link} target="_blank" rel="noopener noreferrer" className="platform-link" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:6,color:C.textGray,fontWeight:700,fontSize:12.5,textDecoration:"none"}}>
                  About {pl.linkLabel} <Icon name="external" size={12} color="currentColor"/>
                </a>
              </div>
            ))}
          </div>
          <div className="install-banner" style={{marginTop:36,borderRadius:22,padding:"30px 34px",background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.14)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:24,flexWrap:"wrap"}}>
            <div style={{display:"flex",alignItems:"center",gap:16,flex:1,minWidth:260}}>
              <div style={{width:54,height:54,borderRadius:16,background:"linear-gradient(135deg,#F97316,#EC4899,#8B5CF6)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <Icon name="server" size={26} color="#fff"/>
              </div>
              <div>
                <div style={{fontWeight:900,fontSize:19,color:"#fff",marginBottom:4}}>Planning a data centre build, expansion or refresh?</div>
                <div style={{fontSize:14,color:"rgba(255,255,255,.62)",lineHeight:1.6}}>Book OviyaTech to install and integrate your AMD, NVIDIA and Intel systems — from rack readiness and cabling to configuration, testing and handover.</div>
              </div>
            </div>
            <button className="btn-grad" onClick={()=>bookInstall("")} style={{borderRadius:50,padding:"15px 32px",fontSize:15,whiteSpace:"nowrap",display:"flex",alignItems:"center",gap:8}}>
              <Icon name="calendar" size={17} color="#fff"/> Book an Installation
            </button>
          </div>
        </div>
      </section>

      {/* ═══ BLOG ═══ */}
      <section id="blog" style={{background:C.cream,padding:"100px 20px",width:"100%"}}>
        <div style={{maxWidth:1280,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:16}}><span className="section-label">Latest from Us</span></div>
          <h2 style={{textAlign:"center",fontFamily:"'Inter',sans-serif",fontWeight:800,letterSpacing:"-0.03em",fontSize:"clamp(1.6rem,3vw,2.4rem)",color:C.dark,marginBottom:56}}>Tech Blog & News</h2>
          <div className="blogs-grid" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:28}}>
            {blogPosts.map(post=>(
              <div key={post.id} className="blog-card" style={{background:C.white,borderRadius:20,overflow:"hidden",border:`1px solid ${C.border}`,boxShadow:"0 4px 16px rgba(0,0,0,.06)"}}>
                <div style={{height:200,overflow:"hidden",position:"relative"}}>
                  <img src={post.img} alt={post.title} style={{width:"100%",height:"100%",objectFit:"cover",transition:"transform .4s"}} onMouseEnter={e=>e.target.style.transform="scale(1.07)"} onMouseLeave={e=>e.target.style.transform="scale(1)"}/>
                  <span style={{position:"absolute",top:14,left:14,background:"linear-gradient(135deg,#F97316,#EC4899,#8B5CF6)",color:"#fff",padding:"4px 12px",borderRadius:50,fontSize:11,fontWeight:800}}>{post.category}</span>
                </div>
                <div style={{padding:24}}>
                  <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:12,flexWrap:"wrap"}}>
                    <div style={{display:"flex",alignItems:"center",gap:5,color:C.textGray,fontSize:12}}><Icon name="calendar" size={13} color={C.textGray}/>{post.date}</div>
                    <div style={{display:"flex",alignItems:"center",gap:5,color:C.textGray,fontSize:12}}><Icon name="clock" size={13} color={C.textGray}/>{post.read}</div>
                  </div>
                  <h3 style={{fontWeight:800,fontSize:16,color:C.dark,marginBottom:10,lineHeight:1.4}}>{post.title}</h3>
                  <p style={{fontSize:14,color:C.textGray,lineHeight:1.7,marginBottom:18}}>{post.excerpt}</p>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <div style={{width:30,height:30,borderRadius:"50%",background:"linear-gradient(135deg,#F97316,#EC4899,#8B5CF6)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                        <Icon name="user" size={14} color="#fff"/>
                      </div>
                      <span style={{fontSize:12,fontWeight:700,color:C.dark}}>{post.author}</span>
                    </div>
                    <button className="btn-grad" onClick={()=>setSelectedBlog(post)} style={{borderRadius:50,padding:"8px 18px",fontSize:12,display:"flex",alignItems:"center",gap:5}}>
                      Read <Icon name="arrowRight" size={13} color="#fff"/>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FINANCING ═══ */}
      <section id="financing" ref={financingRef} style={{background:C.white,padding:"100px 20px",width:"100%"}}>
        <div style={{maxWidth:1280,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:28}}>
            <span className="section-label">Business Finance</span>
            <h2 style={{fontFamily:"'Inter',sans-serif",fontWeight:800,letterSpacing:"-0.03em",fontSize:"clamp(1.6rem,3vw,2.4rem)",color:C.dark,marginTop:10}}>Flexible Financing for Your Business</h2>
            <p style={{color:C.textGray,lineHeight:1.7,fontSize:15,maxWidth:920,margin:"14px auto"}}>Grow with confidence. Our tailored financing options help businesses purchase the technology they need today. Financing charges are typically <strong>1%–3%</strong>, depending on the financing terms and requirements.</p>
            <div style={{display:"flex",justifyContent:"center",gap:12,marginTop:16}}>
              <button className="btn-grad" onClick={()=>document.getElementById('financing-form')?.scrollIntoView({behavior:'smooth'})} style={{borderRadius:50,padding:"12px 28px",fontSize:15}}>Request Financing</button>
              <button style={{background:"transparent",color:C.dark,border:`2px solid ${C.border}`,borderRadius:50,padding:"12px 26px",fontWeight:700,cursor:"pointer",fontFamily:"inherit"}} onClick={()=>contactRef.current?.scrollIntoView({behavior:'smooth'})}>Contact Us</button>
            </div>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:36,alignItems:'start'}}>
            <div>
              <h3 style={{fontWeight:900,color:C.dark,fontSize:20,marginBottom:18}}>How It Works</h3>
              <div style={{display:"grid",gridTemplateColumns:"1fr",gap:14}}>
                {[{t:"Contact Us",d:"Tell us about your business and financing needs."},{t:"Discuss Requirements",d:"We assess terms, amounts and timings with you."},{t:"Receive Proposal",d:"Get a clear, no-obligation financing proposal."}].map((s,i)=>(
                  <div key={i} style={{display:"flex",gap:14,alignItems:"flex-start"}}>
                    <div style={{width:44,height:44,borderRadius:12,background:"linear-gradient(135deg,rgba(249,115,22,.08),rgba(139,92,246,.06))",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      <Icon name="zap" size={20} color={C.purple}/>
                    </div>
                    <div>
                      <div style={{fontWeight:800,color:C.dark,fontSize:15}}>{s.t}</div>
                      <div style={{color:C.textGray,fontSize:14,marginTop:6}}>{s.d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div id="financing-form" style={{background:C.white,borderRadius:20,padding:28,boxShadow:"0 8px 40px rgba(0,0,0,.06)",border:`1px solid ${C.border}`}}>
              {financingStatus==="success" ? (
                <div style={{textAlign:"center",padding:"36px 0"}}>
                  <div style={{width:70,height:70,borderRadius:"50%",background:"linear-gradient(135deg,#10B981,#059669)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px"}}>
                    <Icon name="check" size={34} color="#fff"/>
                  </div>
                  <h3 style={{fontWeight:800,color:C.dark,fontSize:21,marginBottom:8}}>Request Received</h3>
                  <p style={{color:C.textGray}}>Thanks — we'll contact you with a tailored financing proposal within 48 hours.</p>
                </div>
              ) : (
                <>
                  <h3 style={{fontWeight:900,fontSize:18,color:C.dark,marginBottom:18}}>Request Financing</h3>
                  <form onSubmit={handleFinancing} style={{display:"flex",flexDirection:"column",gap:12}}>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                      <div>
                        <label style={{display:"block",fontWeight:700,fontSize:13,color:"#374151",marginBottom:6}}>Full Name</label>
                        <input required placeholder="Your full name" value={financingForm.name} onChange={e=>setFinancingForm(f=>({...f,name:e.target.value}))} style={inputStyle} onFocus={e=>e.target.style.borderColor=C.purple} onBlur={e=>e.target.style.borderColor=C.border}/>
                      </div>
                      <div>
                        <label style={{display:"block",fontWeight:700,fontSize:13,color:"#374151",marginBottom:6}}>Business Name</label>
                        <input required placeholder="Your business" value={financingForm.business} onChange={e=>setFinancingForm(f=>({...f,business:e.target.value}))} style={inputStyle} onFocus={e=>e.target.style.borderColor=C.purple} onBlur={e=>e.target.style.borderColor=C.border}/>
                      </div>
                    </div>

                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                      <div>
                        <label style={{display:"block",fontWeight:700,fontSize:13,color:"#374151",marginBottom:6}}>Email</label>
                        <input required type="email" placeholder="you@business.com" value={financingForm.email} onChange={e=>setFinancingForm(f=>({...f,email:e.target.value}))} style={inputStyle} onFocus={e=>e.target.style.borderColor=C.purple} onBlur={e=>e.target.style.borderColor=C.border}/>
                      </div>
                      <div>
                        <label style={{display:"block",fontWeight:700,fontSize:13,color:"#374151",marginBottom:6}}>Phone</label>
                        <input required type="tel" placeholder="+44 7777 000000" value={financingForm.phone} onChange={e=>setFinancingForm(f=>({...f,phone:e.target.value}))} style={inputStyle} onFocus={e=>e.target.style.borderColor=C.purple} onBlur={e=>e.target.style.borderColor=C.border}/>
                      </div>
                    </div>

                    <div>
                      <label style={{display:"block",fontWeight:700,fontSize:13,color:"#374151",marginBottom:6}}>Required Financing Amount</label>
                      <input required type="text" placeholder="e.g. £25,000" value={financingForm.amount} onChange={e=>setFinancingForm(f=>({...f,amount:e.target.value}))} style={inputStyle} onFocus={e=>e.target.style.borderColor=C.purple} onBlur={e=>e.target.style.borderColor=C.border}/>
                    </div>

                    <div>
                      <label style={{display:"block",fontWeight:700,fontSize:13,color:"#374151",marginBottom:6}}>Message</label>
                      <textarea rows={4} placeholder="Tell us about your business and timeline" value={financingForm.message} onChange={e=>setFinancingForm(f=>({...f,message:e.target.value}))} style={{...inputStyle,resize:"vertical"}} onFocus={e=>e.target.style.borderColor=C.purple} onBlur={e=>e.target.style.borderColor=C.border}/>
                    </div>

                    <button className="btn-grad" type="submit" disabled={financingSending} style={{borderRadius:12,padding:14,fontSize:15,display:"flex",alignItems:"center",justifyContent:"center",gap:10,cursor:financingSending?"not-allowed":"pointer"}}>
                      {financingSending?"Sending…":<><Icon name="mail" size={16} color="#fff"/> Request Financing</>}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ ABOUT ═══ */}
      <section id="about" style={{background:C.white,padding:"100px 20px",width:"100%"}}>
        <div style={{maxWidth:1280,margin:"0 auto"}}>
          <div className="about-flex" style={{display:"flex",alignItems:"center",gap:72,flexWrap:"wrap"}}>
            <div style={{flex:1,minWidth:260}}>
              <div style={{position:"relative"}}>
                <img src={ABOUT_IMG} alt="High-performance PC build" loading="lazy" style={{width:"100%",height:480,objectFit:"cover",display:"block",borderRadius:24,boxShadow:"0 20px 60px rgba(0,0,0,.12)"}}/>
                <div style={{position:"absolute",bottom:-20,right:-20,background:"linear-gradient(135deg,#F97316,#EC4899,#8B5CF6)",borderRadius:20,padding:"18px 26px",boxShadow:"0 12px 40px rgba(139,92,246,.35)"}}>
                  <div style={{fontFamily:"'Inter',sans-serif",fontWeight:800,letterSpacing:"-0.03em",fontSize:"1.7rem",color:"#fff",lineHeight:1}}>5+</div>
                  <div style={{fontSize:11,color:"rgba(255,255,255,.8)",fontWeight:600}}>Years in Business</div>
                </div>
              </div>
            </div>
            <div style={{flex:1,minWidth:260}}>
              <span className="section-label">About OviyaTech</span>
              <h2 style={{fontFamily:"'Inter',sans-serif",fontWeight:800,letterSpacing:"-0.03em",fontSize:"clamp(1.6rem,3vw,2.4rem)",color:C.dark,margin:"14px 0 18px"}}>Your Trusted UK Tech Partner</h2>
              <p style={{color:C.textGray,lineHeight:1.8,fontSize:15,marginBottom:16}}>Founded in June 2019 and incorporated in London, OviyaTech is a UK-based technology supplier specialising in graphics cards — from gaming GPUs to RTX PRO workstation and data centre accelerators — alongside premium laptops, smartphones, tablets and audio.</p>
              <p style={{color:C.textGray,lineHeight:1.8,fontSize:15,marginBottom:16}}>Today OviyaTech are <strong style={{color:C.dark}}>system builders</strong> — we build custom gaming computers and workstations, and plan, deploy and integrate data centre and enterprise IT infrastructure, from project management and structured cabling to procurement, migration and IT buybacks.</p>
              <p style={{color:C.textGray,lineHeight:1.8,fontSize:15,marginBottom:30}}>We are authorised resellers of the world's top brands — ensuring every product is 100% genuine with full manufacturer warranty and dedicated after-sales support.</p>
              <a href="/about" onClick={e=>{e.preventDefault();navigate("/about");}} className="btn-grad" style={{display:"inline-flex",alignItems:"center",gap:8,borderRadius:999,padding:"13px 24px",fontSize:15,marginBottom:30}}>Read our story <Icon name="arrowRight" size={16} color="#fff"/></a>
              <div className="stats-grid" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14}}>
                {[{n:"10K+",l:"Customers"},{n:"500+",l:"Products"},{n:"15+",l:"Brands"},{n:"100%",l:"Genuine"}].map((s,i)=>(
                  <div key={i} style={{background:C.cream,borderRadius:16,padding:"18px 12px",textAlign:"center",border:`1px solid ${C.border}`}}>
                    <div style={{fontFamily:"'Inter',sans-serif",fontSize:"1.7rem",fontWeight:900,background:"linear-gradient(135deg,#F97316,#EC4899,#8B5CF6)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>{s.n}</div>
                    <div style={{fontSize:11,color:C.textGray,fontWeight:600}}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      </>}

      {/* ═══ CONTACT ═══ */}
      <section id="contact" ref={contactRef} style={{background:C.cream,padding:"100px 20px",width:"100%"}}>
        <div style={{maxWidth:1280,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:60}}>
            <span className="section-label">Get In Touch</span>
            <h2 style={{fontFamily:"'Inter',sans-serif",fontWeight:800,letterSpacing:"-0.03em",fontSize:"clamp(1.6rem,3vw,2.4rem)",color:C.dark,marginTop:10}}>Contact Us</h2>
          </div>
          <div className="contact-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:52}}>
            <div>
              <h3 style={{fontWeight:800,fontSize:21,color:C.dark,marginBottom:30}}>We'd love to hear from you</h3>
              {[
                {icon:"mapPin",label:"Address",val:ADDRESS},
                {icon:"mail",label:"Email",val:"info@oviyatech.com",href:"mailto:info@oviyatech.com"},
                {icon:"clock",label:"Hours",val:"Mon–Fri: 9am–7pm | Sat–Sun: Closed"},
              ].map((item,i)=>(
                <div key={i} style={{display:"flex",gap:14,marginBottom:22,alignItems:"flex-start"}}>
                  <div style={{width:46,height:46,borderRadius:14,background:"linear-gradient(135deg,rgba(249,115,22,.1),rgba(139,92,246,.14))",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <Icon name={item.icon} size={20} color={C.purple}/>
                  </div>
                  <div>
                    <div style={{fontSize:11,color:"#9ca3af",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px"}}>{item.label}</div>
                    {item.href
                      ?<a href={item.href} target={item.href.startsWith("https")?"_blank":undefined} rel="noopener noreferrer" style={{color:C.purple,fontWeight:700,fontSize:15,textDecoration:"none"}}>{item.val}</a>
                      :<div style={{color:"#374151",fontWeight:600,fontSize:15,marginTop:2}}>{item.val}</div>
                    }
                  </div>
                </div>
              ))}
            </div>
            <div style={{background:C.white,borderRadius:24,padding:38,boxShadow:"0 8px 40px rgba(0,0,0,.08)",border:`1px solid ${C.border}`}}>
              {formStatus==="success" ? (
                <div style={{textAlign:"center",padding:"40px 0"}}>
                  <div style={{width:70,height:70,borderRadius:"50%",background:"linear-gradient(135deg,#10B981,#059669)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px"}}>
                    <Icon name="check" size={34} color="#fff"/>
                  </div>
                  <h3 style={{fontWeight:800,color:C.dark,fontSize:21,marginBottom:8}}>Message Sent!</h3>
                  <p style={{color:C.textGray}}>Thank you! We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <>
                  <h3 style={{fontWeight:800,fontSize:19,color:C.dark,marginBottom:26}}>Send us a Message</h3>
                  <div style={{display:"flex",flexDirection:"column",gap:15}}>
                    {[{k:"name",l:"Full Name",t:"text",p:"Your full name"},{k:"email",l:"Email Address",t:"email",p:"your@email.com"},{k:"phone",l:"Phone Number",t:"tel",p:"+44 7777 000000"}].map(f=>(
                      <div key={f.k}>
                        <label style={{display:"block",fontWeight:700,fontSize:13,color:"#374151",marginBottom:6}}>{f.l}</label>
                        <input type={f.t} placeholder={f.p} value={contactForm[f.k]} onChange={e=>setContactForm(fc=>({...fc,[f.k]:e.target.value}))} style={inputStyle} onFocus={e=>e.target.style.borderColor=C.purple} onBlur={e=>e.target.style.borderColor=C.border}/>
                      </div>
                    ))}
                    <div>
                      <label style={{display:"block",fontWeight:700,fontSize:13,color:"#374151",marginBottom:6}}>Message</label>
                      <textarea rows={4} placeholder="How can we help you?" value={contactForm.message} onChange={e=>setContactForm(fc=>({...fc,message:e.target.value}))} style={{...inputStyle,resize:"vertical"}} onFocus={e=>e.target.style.borderColor=C.purple} onBlur={e=>e.target.style.borderColor=C.border}/>
                    </div>
                    <button className="btn-grad" onClick={handleContact} disabled={sending} style={{borderRadius:12,padding:15,fontSize:15,opacity:sending?.7:1,cursor:sending?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
                      {sending?"Sending…":<><Icon name="mail" size={16} color="#fff"/> Send Message</>}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer style={{background:C.dark,color:"#fff",padding:"40px 20px 32px",width:"100%"}}>
        <div style={{maxWidth:1280,margin:"0 auto"}}>
          <div className="footer-grid" style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:40,marginBottom:52}}>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:18}}><img src={LOGO_MARK} alt="" style={{height:44,width:"auto"}}/><span style={{fontWeight:800,fontSize:22,letterSpacing:"0.06em"}}>OVIYATECH</span></div>
              <p style={{color:"rgba(255,255,255,.45)",lineHeight:1.8,fontSize:14,marginBottom:24}}>London-based system builders — custom gaming computers, workstations and data centres — and supplier of the latest graphics cards and premium tech.</p>
            </div>
            <div>
              <h4 style={{fontWeight:800,fontSize:15,marginBottom:18}}>Quick Links</h4>
              {[["Home","/"],["Our Story","/about"],["Services","services"],["Graphics Cards","gpus"],["Shop","products"],["Contact","contact"]].map(([l,id])=>(
                <a key={l} href={id.startsWith("/")?id:`/#${id}`} onClick={e=>{e.preventDefault();goSection(id);}} className="footer-link" style={{display:"block",color:"rgba(255,255,255,.4)",textDecoration:"none",marginBottom:10,fontSize:13.5}}>{l}</a>
              ))}
            </div>
            <div>
              <h4 style={{fontWeight:800,fontSize:15,marginBottom:18}}>What We Build</h4>
              {[["Gaming PC Builds","gaming-pc-builds"],["Data Centre Builds","data-centre-builds"],["Systems Integration","systems-integration"],["Structured Cabling","structured-cabling"],["Technology Procurement","technology-procurement"],["IT Buybacks & Recycling","it-buybacks-recycling"]].map(([l,slug])=>(
                <a key={l} href={`/services/${slug}`} onClick={e=>{e.preventDefault();navigate(`/services/${slug}`);}} className="footer-link" style={{display:"block",color:"rgba(255,255,255,.4)",textDecoration:"none",marginBottom:10,fontSize:13.5}}>{l}</a>
              ))}
            </div>
            <div>
              <h4 style={{fontWeight:800,fontSize:15,marginBottom:18}}>Contact</h4>
              <p style={{color:"rgba(255,255,255,.4)",fontSize:13,lineHeight:1.8,marginBottom:14}}>Unit 5 165 Tunnel Avenue,<br/>London, England,<br/>SE10 0PW</p>
              <a href="mailto:info@oviyatech.com" style={{display:"flex",alignItems:"center",gap:8,color:"rgba(255,255,255,.5)",textDecoration:"none",marginBottom:10,fontSize:13}}><Icon name="mail" size={13} color={C.purple}/> info@oviyatech.com</a>
            </div>
          </div>
          <div style={{borderTop:"1px solid rgba(255,255,255,.08)",paddingTop:26,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:14}}>
            <p style={{color:"rgba(255,255,255,.28)",fontSize:13}}>© {new Date().getFullYear()} OviyaTech Ltd. All rights reserved. Incorporated 26 June 2019.</p>
            <div style={{display:"flex",gap:18}}>
              <button onClick={()=>setShowPrivacy(true)} style={{color:"rgba(255,255,255,.38)",background:"none",border:"none",cursor:"pointer",fontSize:13,fontFamily:"inherit"}}>Privacy Policy</button>
              <button onClick={()=>setShowTerms(true)} style={{color:"rgba(255,255,255,.38)",background:"none",border:"none",cursor:"pointer",fontSize:13,fontFamily:"inherit"}}>Terms & Conditions</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}