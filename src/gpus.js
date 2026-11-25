// Graphics cards for sale. Images are crisp vector renders in each card's
// colours (no blurry stock photos); swap `img` for real product photos later.

const fan = (cx, cy, r, accent) => {
  const blades = Array.from({ length: 9 }, (_, i) =>
    `<path d="M0 0 C ${r * 0.25} ${-r * 0.35}, ${r * 0.62} ${-r * 0.5}, ${r * 0.9} ${-r * 0.28} L ${r * 0.86} ${-r * 0.1} C ${r * 0.55} ${-r * 0.24}, ${r * 0.3} ${-r * 0.12}, 0 0 Z" transform="rotate(${i * 40})" fill="#2a2a33" stroke="#3a3a46" stroke-width="1"/>`
  ).join("");
  return `<g transform="translate(${cx} ${cy})">
    <circle r="${r + 6}" fill="#0b0b10"/>
    <circle r="${r + 6}" fill="none" stroke="${accent}" stroke-opacity=".55" stroke-width="2"/>
    <circle r="${r}" fill="#121218"/>
    ${blades}
    <circle r="${r * 0.28}" fill="#1b1b22" stroke="#3a3a46"/>
    <circle r="${r * 0.12}" fill="${accent}" fill-opacity=".85"/>
  </g>`;
};

const gpuArt = ({ body = "#17171d", body2 = "#24242c", accent = "#76B900", label = "", sub = "", fans = 3, passive = false, blower = false }) => {
  const W = 640, H = 420;
  let cooler = "";
  if (passive) {
    cooler = Array.from({ length: 34 }, (_, i) => `<rect x="${92 + i * 13.5}" y="150" width="6" height="128" rx="2" fill="#9ea3ad" fill-opacity="${0.55 + (i % 2) * 0.2}"/>`).join("");
  } else if (blower) {
    cooler = fan(470, 214, 56, accent) + Array.from({ length: 14 }, (_, i) => `<rect x="${96 + i * 20}" y="168" width="10" height="92" rx="3" fill="#0e0e13" fill-opacity=".9"/>`).join("");
  } else {
    const r = fans === 3 ? 62 : 78;
    const xs = fans === 3 ? [178, 320, 462] : [220, 420];
    cooler = xs.map(x => fan(x, 214, r, accent)).join("");
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="bg" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#211c33"/><stop offset="1" stop-color="#0a0912"/></radialGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${accent}" stop-opacity=".38"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
    <linearGradient id="shroud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${body2}"/><stop offset="1" stop-color="${body}"/></linearGradient>
    <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${accent}" stop-opacity="0"/><stop offset=".5" stop-color="${accent}"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <ellipse cx="320" cy="225" rx="300" ry="150" fill="url(#glow)"/>
  <rect x="58" y="296" width="230" height="16" rx="3" fill="#c9a24a"/>
  ${Array.from({ length: 22 }, (_, i) => `<rect x="${64 + i * 10}" y="298" width="5" height="12" fill="#e7c56b"/>`).join("")}
  <rect x="44" y="124" width="10" height="186" rx="2" fill="#8c9099"/>
  <rect x="54" y="118" width="536" height="186" rx="22" fill="url(#shroud)" stroke="#ffffff" stroke-opacity=".08"/>
  <rect x="70" y="128" width="504" height="4" rx="2" fill="url(#edge)"/>
  ${cooler}
  <rect x="54" y="286" width="536" height="18" rx="9" fill="#000" fill-opacity=".25"/>
  <text x="572" y="112" text-anchor="end" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="22" letter-spacing="2" fill="#ffffff" fill-opacity=".92">${label}</text>
  <text x="572" y="352" text-anchor="end" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="20" fill="${accent}">${sub}</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export const gpuSegments = ["All", "Gaming", "Workstation", "Data Centre"];

// Official manufacturer product photos (stored locally in /public/gpus).
// Cards without one fall back to the vector render.
const PHOTOS = {
  101: "asus-rog-astral-rtx5090",
  102: "asus-tuf-rtx5080",
  103: "asus-proart-rtx5070ti",
  104: "asus-prime-rx9070xt",
  111: "gigabyte-aorus-rtx5090-master",
  112: "gigabyte-rtx5080-gaming-oc",
  113: "gigabyte-rtx5070-windforce-sff",
  114: "gigabyte-rx9070xt-gaming-oc",
  121: "nvidia-rtx-pro-6000",
  122: "nvidia-rtx-pro-4000",
  123: "nvidia-l40s",
  131: "msi-rtx5090-suprim-liquid",
  132: "msi-rtx5070ti-gaming-trio",
  141: "sapphire-nitro-rx9070xt",
};

const g = (id, name, brand, segment, art, specs, desc, badge = "") => ({
  id, name, brand, segment, category: "Graphics Cards",
  img: PHOTOS[id] ? `/gpus/${PHOTOS[id]}.webp` : gpuArt(art), photo: !!PHOTOS[id],
  specs, desc, badge,
});

export const gpus = [
  // ── ASUS ──
  g(101, "ASUS ROG Astral GeForce RTX 5090 OC 32GB", "ASUS", "Gaming",
    { body: "#121216", body2: "#2a2a33", accent: "#E4002B", label: "ROG ASTRAL", sub: "RTX 5090 · 32GB" },
    [{ label: "GPU", val: "NVIDIA GeForce RTX 5090" }, { label: "Memory", val: "32GB GDDR7" }, { label: "Interface", val: "PCIe 5.0 x16" }, { label: "Cooling", val: "Quad-fan" }],
    "ASUS's flagship RTX 5090 with a quad-fan cooler and factory overclock. Built for 4K/8K gaming, AI workloads and heavy creative work.", "Flagship"),
  g(102, "ASUS TUF Gaming GeForce RTX 5080 OC 16GB", "ASUS", "Gaming",
    { body: "#16161a", body2: "#2d2d33", accent: "#F5A623", label: "TUF GAMING", sub: "RTX 5080 · 16GB" },
    [{ label: "GPU", val: "NVIDIA GeForce RTX 5080" }, { label: "Memory", val: "16GB GDDR7" }, { label: "Interface", val: "PCIe 5.0 x16" }, { label: "Cooling", val: "Triple-fan" }],
    "Military-grade components and a robust triple-fan design. High-refresh 4K gaming with DLSS 4 and ray tracing.", "Popular"),
  g(103, "ASUS ProArt GeForce RTX 5070 Ti OC 16GB", "ASUS", "Workstation",
    { body: "#1d1b19", body2: "#34302b", accent: "#C9A86A", label: "PROART", sub: "RTX 5070 Ti · 16GB" },
    [{ label: "GPU", val: "NVIDIA GeForce RTX 5070 Ti" }, { label: "Memory", val: "16GB GDDR7" }, { label: "Interface", val: "PCIe 5.0 x16" }, { label: "Cooling", val: "Triple-fan, compact" }],
    "A clean, compact card designed for creators — video editing, 3D and design workstations that need quiet, reliable performance."),
  g(104, "ASUS Prime Radeon RX 9070 XT OC 16GB", "ASUS", "Gaming",
    { body: "#1a1c20", body2: "#33373e", accent: "#9AA4B1", label: "PRIME", sub: "RX 9070 XT · 16GB" },
    [{ label: "GPU", val: "AMD Radeon RX 9070 XT" }, { label: "Memory", val: "16GB GDDR6" }, { label: "Interface", val: "PCIe 5.0 x16" }, { label: "Cooling", val: "Triple-fan" }],
    "AMD RDNA 4 performance in a sleek, SFF-friendly design. Excellent 1440p and 4K gaming value with FSR 4 support."),

  // ── GIGABYTE ──
  g(111, "GIGABYTE AORUS GeForce RTX 5090 MASTER 32G", "Gigabyte", "Gaming",
    { body: "#101012", body2: "#26262b", accent: "#FF6A00", label: "AORUS MASTER", sub: "RTX 5090 · 32GB" },
    [{ label: "GPU", val: "NVIDIA GeForce RTX 5090" }, { label: "Memory", val: "32GB GDDR7" }, { label: "Interface", val: "PCIe 5.0 x16" }, { label: "Cooling", val: "WINDFORCE triple-fan" }],
    "GIGABYTE's top-tier AORUS card with an LCD edge display and massive vapour-chamber cooling for sustained boost clocks.", "Flagship"),
  g(112, "GIGABYTE GeForce RTX 5080 GAMING OC 16G", "Gigabyte", "Gaming",
    { body: "#14161a", body2: "#2a2f36", accent: "#00A2FF", label: "GAMING OC", sub: "RTX 5080 · 16GB" },
    [{ label: "GPU", val: "NVIDIA GeForce RTX 5080" }, { label: "Memory", val: "16GB GDDR7" }, { label: "Interface", val: "PCIe 5.0 x16" }, { label: "Cooling", val: "WINDFORCE triple-fan" }],
    "Factory-overclocked RTX 5080 with GIGABYTE's WINDFORCE cooling — a balanced choice for high-end gaming rigs."),
  g(113, "GIGABYTE GeForce RTX 5070 WINDFORCE OC SFF 12G", "Gigabyte", "Gaming",
    { body: "#17191d", body2: "#2c3037", accent: "#6FA8DC", label: "WINDFORCE", sub: "RTX 5070 · 12GB" },
    [{ label: "GPU", val: "NVIDIA GeForce RTX 5070" }, { label: "Memory", val: "12GB GDDR7" }, { label: "Interface", val: "PCIe 5.0 x16" }, { label: "Cooling", val: "Triple-fan" }],
    "Great 1440p performance with DLSS 4 Multi Frame Generation, in a cool and quiet triple-fan design."),
  g(114, "GIGABYTE Radeon RX 9070 XT GAMING OC 16G", "Gigabyte", "Gaming",
    { body: "#141416", body2: "#2b2b31", accent: "#ED1C24", label: "GAMING OC", sub: "RX 9070 XT · 16GB" },
    [{ label: "GPU", val: "AMD Radeon RX 9070 XT" }, { label: "Memory", val: "16GB GDDR6" }, { label: "Interface", val: "PCIe 5.0 x16" }, { label: "Cooling", val: "WINDFORCE triple-fan" }],
    "Overclocked AMD RDNA 4 graphics with strong ray-tracing gains and 16GB of memory for modern games."),

  // ── PNY ──
  g(121, "PNY NVIDIA RTX PRO 6000 Blackwell Workstation Edition 96GB", "PNY", "Workstation",
    { body: "#0f1011", body2: "#24262a", accent: "#76B900", label: "RTX PRO 6000", sub: "96GB GDDR7 ECC", fans: 2 },
    [{ label: "GPU", val: "NVIDIA RTX PRO 6000 Blackwell" }, { label: "Memory", val: "96GB GDDR7 ECC" }, { label: "Interface", val: "PCIe 5.0 x16" }, { label: "Use", val: "AI, simulation, 3D" }],
    "The most powerful professional desktop GPU. 96GB of ECC memory for large AI models, simulation, rendering and virtual production.", "Pro"),
  g(122, "PNY NVIDIA RTX PRO 4000 Blackwell 24GB", "PNY", "Workstation",
    { body: "#0f1011", body2: "#24262a", accent: "#76B900", label: "RTX PRO 4000", sub: "24GB GDDR7 ECC", blower: true },
    [{ label: "GPU", val: "NVIDIA RTX PRO 4000 Blackwell" }, { label: "Memory", val: "24GB GDDR7 ECC" }, { label: "Interface", val: "PCIe 5.0 x16" }, { label: "Form factor", val: "Single-slot" }],
    "Single-slot professional graphics for CAD, design and multi-GPU workstations, with certified drivers and ECC memory."),
  g(123, "PNY NVIDIA L40S 48GB", "PNY", "Data Centre",
    { body: "#2a2c31", body2: "#4a4e57", accent: "#76B900", label: "NVIDIA L40S", sub: "48GB GDDR6 ECC", passive: true },
    [{ label: "GPU", val: "NVIDIA L40S" }, { label: "Memory", val: "48GB GDDR6 ECC" }, { label: "Interface", val: "PCIe 4.0 x16" }, { label: "Cooling", val: "Passive (server)" }],
    "Universal data centre GPU for generative AI inference, fine-tuning, graphics and video — in a passively cooled server form factor."),
  g(124, "PNY NVIDIA H100 NVL 94GB", "PNY", "Data Centre",
    { body: "#2a2c31", body2: "#4a4e57", accent: "#76B900", label: "NVIDIA H100 NVL", sub: "94GB HBM3", passive: true },
    [{ label: "GPU", val: "NVIDIA H100 NVL" }, { label: "Memory", val: "94GB HBM3" }, { label: "Interface", val: "PCIe 5.0 x16" }, { label: "Cooling", val: "Passive (server)" }],
    "Hopper-architecture accelerator for large language model inference and training, with NVLink bridging for paired cards.", "AI"),
  g(125, "PNY NVIDIA H200 NVL 141GB", "PNY", "Data Centre",
    { body: "#2a2c31", body2: "#4a4e57", accent: "#76B900", label: "NVIDIA H200 NVL", sub: "141GB HBM3e", passive: true },
    [{ label: "GPU", val: "NVIDIA H200 NVL" }, { label: "Memory", val: "141GB HBM3e" }, { label: "Interface", val: "PCIe 5.0 x16" }, { label: "Cooling", val: "Passive (server)" }],
    "141GB of HBM3e for the largest AI models — a high-memory upgrade path for air-cooled enterprise servers.", "AI"),

  // ── MSI ──
  g(131, "MSI GeForce RTX 5090 32G SUPRIM LIQUID SOC", "MSI", "Gaming",
    { body: "#9ea2aa", body2: "#d4d7dc", accent: "#E60012", label: "SUPRIM LIQUID", sub: "RTX 5090 · 32GB", fans: 2 },
    [{ label: "GPU", val: "NVIDIA GeForce RTX 5090" }, { label: "Memory", val: "32GB GDDR7" }, { label: "Interface", val: "PCIe 5.0 x16" }, { label: "Cooling", val: "360mm AIO liquid" }],
    "Liquid-cooled RTX 5090 with a 360mm radiator — flagship performance that stays cool and quiet under load.", "Flagship"),
  g(132, "MSI GeForce RTX 5070 Ti 16G GAMING TRIO OC", "MSI", "Gaming",
    { body: "#131316", body2: "#2c2c32", accent: "#E60012", label: "GAMING TRIO", sub: "RTX 5070 Ti · 16GB" },
    [{ label: "GPU", val: "NVIDIA GeForce RTX 5070 Ti" }, { label: "Memory", val: "16GB GDDR7" }, { label: "Interface", val: "PCIe 5.0 x16" }, { label: "Cooling", val: "TRI FROZR 4" }],
    "MSI's TRI FROZR cooling and a factory overclock — the sweet spot for 1440p and entry 4K gaming."),

  // ── SAPPHIRE ──
  g(141, "SAPPHIRE NITRO+ AMD Radeon RX 9070 XT 16GB", "Sapphire", "Gaming",
    { body: "#121318", body2: "#2a2c36", accent: "#2B7FFF", label: "NITRO+", sub: "RX 9070 XT · 16GB" },
    [{ label: "GPU", val: "AMD Radeon RX 9070 XT" }, { label: "Memory", val: "16GB GDDR6" }, { label: "Interface", val: "PCIe 5.0 x16" }, { label: "Cooling", val: "Triple-fan" }],
    "Sapphire's premium NITRO+ design with a hidden power connector and ARGB lighting — top-tier RX 9070 XT performance."),
];

export const gpuBrands = ["All", ...Array.from(new Set(gpus.map(x => x.brand)))];
