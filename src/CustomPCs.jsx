import { useState } from "react";
import { Icon } from "./Icon.jsx";
import { Section, Head, Check, ProductCard, CheckMe, DARK, GRAY, PURPLE } from "./ui.jsx";
import { gpuList } from "./catalog.js";
import { serviceBySlug, IMG } from "./serviceData.js";

const USES = [
  { key: "Gaming", icon: "gamepad", text: "Smooth frame rates in the games you play." },
  { key: "Creative Work", icon: "monitor", text: "Video editing, 3D, design and streaming." },
  { key: "Professional Workstation", icon: "cpu", text: "CAD, engineering, data and AI work." },
];
const APPS = {
  "Gaming": ["Fortnite", "Call of Duty", "EA SPORTS FC", "Counter-Strike 2", "Valorant", "Minecraft", "Cyberpunk 2077", "Baldur's Gate 3", "Microsoft Flight Simulator", "Something else"],
  "Creative Work": ["Adobe Premiere Pro", "DaVinci Resolve", "After Effects", "Blender", "Photoshop", "Unreal Engine", "OBS / streaming", "Something else"],
  "Professional Workstation": ["AutoCAD", "SolidWorks", "Revit", "MATLAB", "AI / machine learning", "Data analysis", "Something else"],
};
const RES = [["1080p", "1080p (Full HD)"], ["1440p", "1440p (QHD)"], ["4K", "4K (Ultra HD)"], ["Not sure", "Not sure yet"]];
const EXTRAS = ["Wi-Fi", "Extra storage", "Quiet build"];
const gpu = id => gpuList.find(g => g.id === id);
const gbp = n => "£" + n.toLocaleString("en-GB");

// Budget bands -> tier 0..3. Parts are a starting point; the team confirms current parts and price.
const tierOf = b => (b < 1300 ? 0 : b < 2000 ? 1 : b < 3200 ? 2 : 3);
const GPU_BY_USE = { "Gaming": [113, 141, 102, 101], "Creative Work": [113, 103, 102, 101], "Professional Workstation": [122, 122, 122, 122] };
const CPU = {
  "Gaming": ["AMD Ryzen 5 9600X", "AMD Ryzen 7 9700X", "AMD Ryzen 7 9800X3D", "AMD Ryzen 9 9950X3D"],
  other: ["AMD Ryzen 5 9600X", "AMD Ryzen 7 9700X", "AMD Ryzen 9 9900X", "AMD Ryzen 9 9950X"],
};
const RAM = { "Gaming": [32, 32, 32, 64], "Creative Work": [32, 64, 64, 128], "Professional Workstation": [64, 64, 128, 128] };
const SSD = ["1TB", "2TB", "2TB", "4TB"];
const PSU = ["750W 80+ Gold", "850W 80+ Gold", "1000W 80+ Gold", "1200W 80+ Platinum"];
const NAMES = ["Essential", "Performance", "Enthusiast", "Flagship"];

function plan({ use, res, budget, extras }) {
  const t = tierOf(budget);
  const g = gpu(GPU_BY_USE[use][t]);
  const cpu = (use === "Gaming" ? CPU.Gaming : CPU.other)[t];
  const ram = RAM[use][t];
  const x3d = cpu.includes("X3D");
  const quiet = extras.includes("Quiet build");
  const parts = [
    ["Graphics", g.name,
      use === "Gaming" ? `Chosen for ${res === "Not sure" ? "high frame rates" : res + " gaming"} in the games you picked.`
        : use === "Creative Work" ? "NVIDIA encoders and CUDA speed up video export and 3D rendering in apps like Premiere Pro, Resolve and Blender."
          : "Professional NVIDIA RTX PRO card with certified drivers and ECC memory for CAD and simulation software."],
    ["Processor", cpu, x3d ? "Extra on-chip cache gives higher, steadier frame rates in games." : use === "Gaming" ? "Plenty of speed for gaming with chat and a browser open." : "More cores cut render, export and calculation times."],
    ["Memory", `${ram}GB DDR5`, use === "Creative Work" && ram >= 64 ? "This build has extra memory for editing large video projects." : use === "Professional Workstation" ? "Large models, datasets and assemblies stay in memory instead of slowing down." : "32GB is the sweet spot for modern games."],
    ["Storage", `${SSD[t]} NVMe SSD${extras.includes("Extra storage") ? ` + ${SSD[t] === "4TB" ? "8TB" : "4TB"} second SSD` : ""}`, extras.includes("Extra storage") ? "A second drive keeps your projects or game library separate and gives room to grow." : "A fast SSD so Windows, games and apps load quickly."],
    ["Motherboard", `${t >= 2 ? "X870" : "B650"} (AM5)${extras.includes("Wi-Fi") ? " with Wi-Fi" : ""}`, extras.includes("Wi-Fi") ? "Built-in Wi-Fi and Bluetooth, so you don't need a cable to your router." : "Room to upgrade the processor later on the same AM5 platform."],
    ["Power supply", PSU[t], "Headroom for the graphics card, from a high-efficiency unit."],
    ["Cooling", `${t === 0 ? "Tower air cooler" : t === 1 ? "240mm liquid cooler" : "360mm liquid cooler"}${quiet ? ", low-noise fans" : ""}`, quiet ? "Larger, slower-spinning fans keep the PC quiet under load." : "Keeps the processor cool so it holds its full speed."],
    ["Case", quiet ? "Sound-dampened mid-tower case" : "Airflow mid-tower case", quiet ? "Sound-dampening panels reduce fan noise." : "Good airflow for cooler, quieter running."],
  ];
  const notes = [];
  if (res === "4K" && t < 2) notes.push(`For 4K at high settings we'd usually suggest a budget of ${gbp(2000)} or more. We'll talk you through the options.`);
  if (use === "Professional Workstation" && t === 3) notes.push("Need more graphics memory? We can also build around the NVIDIA RTX PRO 6000 with 96GB.");
  return { name: NAMES[t], gpu: g, parts, notes };
}

const Q = ({ n, children, hint }) => <div className="plan-q"><span className="plan-n">{n}</span><span>{children}{hint && <span style={{ fontWeight: 500, color: GRAY, fontSize: 14 }}> {hint}</span>}</span></div>;

const FLOW = ["Tell us what you need", "Review the proposed parts and price", "We build and test the PC"];

export function CustomPCsPage({ navigate, requestQuote, openProduct, addToCart, requestPrice }) {
  const [use, setUse] = useState("Gaming");
  const [apps, setApps] = useState([]);
  const [res, setRes] = useState("1440p");
  const [budget, setBudget] = useState(1600);
  const [extras, setExtras] = useState([]);
  const toggle = (arr, set, v) => set(arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v]);
  const r = plan({ use, res, budget, extras });
  const svc = serviceBySlug["gaming-pc-builds"];

  const requestBuild = () => requestQuote("pc", [
    "Hi Oviya, I'd like a quote for a custom PC.",
    "",
    `Use: ${use}`,
    `${use === "Gaming" ? "Games" : "Software"}: ${apps.join(", ") || "not chosen yet"}`,
    `Monitor / resolution: ${res}`,
    `Budget: about ${budget >= 5000 ? "£5,000+" : gbp(budget)}`,
    `Extras: ${extras.join(", ") || "none"}`,
    "",
    `Suggested ${r.name} build from your website:`,
    ...r.parts.map(([k, v]) => `- ${k}: ${v}`),
  ].join("\n"));

  const featured = [101, 102, 132, 141].map(gpu);

  return (
    <>
      <section className="light-head" style={{ paddingBottom: 56 }}>
        <div className="wrap">
          <div className="crumbs crumbs-dark"><a href="/" onClick={e => { e.preventDefault(); navigate("/"); }}>Home</a><span>/</span><span style={{ color: DARK }}>Custom PCs &amp; Workstations</span></div>
          <span className="section-label">Custom PCs &amp; Workstations</span>
          <h1 className="light-h1" style={{ marginTop: 8 }}>What will you use your computer for?</h1>
          <p className="lead" style={{ maxWidth: 680 }}>Pick one, answer four quick questions and we'll suggest the parts. Our team then checks everything with you before we build.</p>
          <div className="use-grid">
            {USES.map(u => (
              <button key={u.key} className={`use-card${use === u.key ? " on" : ""}`} aria-pressed={use === u.key} onClick={() => { setUse(u.key); setApps([]); }}>
                <span className="use-ico"><Icon name={u.icon} size={26} color={use === u.key ? "#fff" : PURPLE} /></span>
                <span><span className="use-t">{u.key}</span><span className="use-d">{u.text}</span></span>
                <span className="use-tick">{use === u.key && <Icon name="check" size={16} color="#fff" />}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Section id="planner" pad="50px 24px 80px">
        <div className="planner">
          <div className="plan-card">
            <div className="plan-step">
              <Q n={1}>What {use === "Gaming" ? "games" : "software"} will you run?</Q>
              <div className="opt-row">
                {APPS[use].map(a => <button key={a} className={`opt${apps.includes(a) ? " on" : ""}`} aria-pressed={apps.includes(a)} onClick={() => toggle(apps, setApps, a)}>{a}</button>)}
              </div>
            </div>
            <div className="plan-step">
              <Q n={2}>What monitor do you use, or what screen resolution do you want?</Q>
              <div className="opt-row">
                {RES.map(([k, l]) => <button key={k} className={`opt${res === k ? " on" : ""}`} aria-pressed={res === k} onClick={() => setRes(k)}>{l}</button>)}
              </div>
            </div>
            <div className="plan-step">
              <Q n={3}>What's your budget?</Q>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
                <span className="grad-text" style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em" }}>{budget >= 5000 ? "£5,000+" : gbp(budget)}</span>
                <span style={{ fontSize: 13, color: GRAY, fontWeight: 600 }}>For the PC · monitor not included</span>
              </div>
              <input className="budget" type="range" min={800} max={5000} step={100} value={budget} onChange={e => setBudget(Number(e.target.value))} aria-label="Budget" />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#9CA3AF", fontWeight: 600, marginTop: 6 }}><span>£800</span><span>£5,000+</span></div>
            </div>
            <div className="plan-step">
              <Q n={4} hint="(optional)">Do you need Wi-Fi, extra storage or a quiet build?</Q>
              <div className="opt-row">
                {EXTRAS.map(x => <button key={x} className={`opt${extras.includes(x) ? " on" : ""}`} aria-pressed={extras.includes(x)} onClick={() => toggle(extras, setExtras, x)}>{x}</button>)}
              </div>
            </div>
            <button className="btn-grad" onClick={requestBuild} style={{ width: "100%", borderRadius: 14, padding: "16px 0", fontSize: 16, marginTop: 8, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              Request a PC Build Quote <Icon name="arrowRight" size={17} color="#fff" />
            </button>
            <div className="flow">
              {FLOW.map((f, i) => (
                <div key={f} className="flow-i"><span className="mini-n">{i + 1}</span><span>{f}</span>{i < FLOW.length - 1 && <Icon name="arrowRight" size={14} color="#9CA3AF" />}</div>
              ))}
            </div>
          </div>

          <div className="build-out">
            <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "2px", textTransform: "uppercase", color: "#FDBA74" }}>Example build for you</div>
            <div style={{ fontWeight: 800, fontSize: 26, letterSpacing: "-0.03em", margin: "6px 0 14px" }}>{r.name} {use === "Gaming" ? "gaming PC" : use === "Creative Work" ? "creator PC" : "workstation"}</div>
            <div style={{ background: "#fff", borderRadius: 16, overflow: "hidden", marginBottom: 12, cursor: "pointer" }} onClick={() => openProduct(r.gpu)}>
              <img src={r.gpu.img} alt={r.gpu.name} style={{ width: "100%", aspectRatio: "16/9", objectFit: "contain", display: "block" }} />
            </div>
            {r.parts.map(([k, v, why]) => (
              <div key={k} className="part">
                <span className="part-k">{k}</span>
                <span><span style={{ display: "block" }}>{v}</span><span className="part-why">{why}</span></span>
              </div>
            ))}
            {r.notes.map(n => <div key={n} className="note">{n}</div>)}
            <p style={{ fontSize: 12.5, color: "rgba(255,255,255,.55)", lineHeight: 1.6, marginTop: 14 }}>A starting point, not a final quote. We'll confirm the latest parts, stock and price with you before anything is built.</p>
          </div>
        </div>
      </Section>

      <Section bg="#fff">
        <div className="two-col">
          <div>
            <span className="section-label">What you get</span>
            <h2 className="h2" style={{ margin: "10px 0 20px" }}>Built properly and tested before it reaches you</h2>
            {svc.intro.map((t, i) => <p key={i} style={{ color: "#4B5563", fontSize: 17, lineHeight: 1.8, marginBottom: 16 }}>{t}</p>)}
          </div>
          <div className="incl-card">
            <div style={{ fontWeight: 800, fontSize: 19, color: DARK, marginBottom: 20, letterSpacing: "-0.02em" }}>Every build includes <CheckMe /></div>
            <div style={{ display: "grid", gap: 14 }}>{svc.included.map(x => <Check key={x}>{x}</Check>)}</div>
          </div>
        </div>
      </Section>

      <Section>
        <Head label="Graphics cards" title="The GPUs at the heart of our builds" lead="NVIDIA GeForce RTX 50 Series and AMD Radeon RX 9000 cards from ASUS, GIGABYTE, MSI and Sapphire." />
        <div className="prod-grid4">
          {featured.map(p => <ProductCard key={p.id} p={p} onOpen={openProduct} onAdd={addToCart} onPrice={requestPrice} />)}
        </div>
        <div style={{ marginTop: 26 }}>
          <a href="/shop/graphics-cards" className="more" onClick={e => { e.preventDefault(); navigate("/shop/graphics-cards"); }} style={{ marginTop: 0 }}>See all graphics cards <Icon name="arrowRight" size={14} color="currentColor" /></a>
        </div>
      </Section>
    </>
  );
}
