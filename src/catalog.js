// Shop catalogue. Phone specs are taken from each manufacturer's official UK
// spec pages (apple.com/uk, samsung.com/uk, store.google.com/gb), Nov 2026.
import { gpus } from "./gpus.js";

// Rows shown in the phone comparison table, in order.
export const compareRows = [
  ["display", "Display"],
  ["chip", "Processor"],
  ["rear", "Rear cameras"],
  ["zoom", "Zoom"],
  ["front", "Front camera"],
  ["storage", "Storage"],
  ["battery", "Battery"],
  ["charging", "Wireless charging"],
  ["weight", "Weight"],
  ["colours", "Colours"],
  ["extra", "Stand-out feature"],
];

const phone = (id, name, brand, slug, badge, c, desc) => ({
  id, name, brand, category: "Phones", img: `/phones/${slug}.webp`, photo: true, badge, desc, compare: c,
  specs: [
    { label: "Display", val: c.display }, { label: "Processor", val: c.chip },
    { label: "Rear cameras", val: c.rear }, { label: "Storage", val: c.storage },
    { label: "Battery", val: c.battery }, { label: "Colours", val: c.colours },
  ],
});

export const phones = [
  phone(201, "iPhone 18 Pro", "Apple", "iphone-18-pro", "New", {
    display: "6.3\" Super Retina XDR OLED, ProMotion up to 120Hz, Always-On",
    chip: "Apple A20 Pro",
    rear: "48MP Main + 48MP Ultra Wide + 48MP 4x Telephoto",
    zoom: "4x optical, 8x optical-quality",
    front: "18MP Center Stage",
    storage: "256GB, 512GB, 1TB, 2TB",
    battery: "Up to 34 hours video playback",
    charging: "MagSafe & Qi2 up to 25W",
    weight: "211 g",
    colours: "Black, Silver, Glacier, Burgundy",
    extra: "Camera Control and a 48MP Pro Fusion camera system",
  }, "Apple's new Pro iPhone: the A20 Pro chip, an aluminium unibody design and a triple 48MP Pro Fusion camera system with a 4x telephoto. Also available as iPhone 18 Pro Max with a 6.9-inch display."),
  phone(202, "Samsung Galaxy S26 Ultra", "Samsung", "galaxy-s26-ultra", "New", {
    display: "6.9\" QHD+ Dynamic AMOLED 2X, 120Hz",
    chip: "Snapdragon 8 Elite Gen 5 for Galaxy",
    rear: "200MP + 50MP Ultra Wide + 50MP 5x + 10MP 3x",
    zoom: "3x & 5x optical, up to 100x digital",
    front: "12MP",
    storage: "256GB, 512GB, 1TB · 12GB RAM",
    battery: "5,000 mAh · up to 31 hours video",
    charging: "Fast wireless charging",
    weight: "214 g",
    colours: "Cobalt Violet, White, Sky Blue, Black",
    extra: "Built-in S Pen and the new Privacy Display",
  }, "Samsung's most powerful Galaxy, with a 200MP camera, built-in S Pen, the new Privacy Display and security updates until February 2033."),
  phone(203, "Google Pixel 11 Pro", "Google", "pixel-11-pro", "New", {
    display: "6.3\" Super Actua, 1–120Hz",
    chip: "Google Tensor G6",
    rear: "50MP Wide + 48MP Ultrawide + 48MP 5x Telephoto",
    zoom: "5x optical, Pro Zoom up to 120x",
    front: "42MP with autofocus",
    storage: "256GB, 512GB, 1TB · 12–16GB RAM",
    battery: "4,850 mAh · 30+ hours",
    charging: "Pixelsnap (Qi2.2) up to 25W",
    weight: "204 g",
    colours: "Canyon, Olive, Fog, Obsidian",
    extra: "Gemini Intelligence and 7 years of OS & security updates",
  }, "Google's Pro Pixel with Tensor G6, a triple pro camera with 5x telephoto and Pro Zoom up to 120x, and seven years of OS, security and Pixel Drop updates. Also available as Pixel 11 Pro XL (6.8-inch)."),
  phone(204, "iPhone 17", "Apple", "iphone-17", "", {
    display: "6.3\" Super Retina XDR OLED, ProMotion up to 120Hz",
    chip: "Apple A19",
    rear: "48MP Main + 48MP Ultra Wide",
    zoom: "2x optical-quality",
    front: "18MP Center Stage",
    storage: "256GB, 512GB",
    battery: "Up to 30 hours video playback",
    charging: "MagSafe & Qi2",
    weight: "177 g",
    colours: "Black, White, Mist Blue, Sage, Lavender",
    extra: "ProMotion display and a 48MP Dual Fusion camera",
  }, "The everyday iPhone with a 120Hz ProMotion display, the A19 chip and a 48MP Dual Fusion camera system."),
  phone(205, "Samsung Galaxy S26", "Samsung", "galaxy-s26", "", {
    display: "6.3\" FHD+ Dynamic AMOLED 2X, 120Hz",
    chip: "Octa-core, customised for Galaxy",
    rear: "50MP + 12MP Ultra Wide + 10MP 3x",
    zoom: "3x optical, up to 30x digital",
    front: "12MP",
    storage: "256GB, 512GB · 12GB RAM",
    battery: "4,300 mAh · up to 30 hours video",
    charging: "Fast wireless charging",
    weight: "167 g",
    colours: "Cobalt Violet, White, Sky Blue, Black",
    extra: "Compact and light, with Galaxy AI and 7 years of security updates",
  }, "The compact Galaxy flagship: a 6.3-inch 120Hz display, a triple camera with 3x optical zoom and security updates until February 2033."),
  phone(206, "Google Pixel 11", "Google", "pixel-11", "", {
    display: "6.3\" Actua, 60–120Hz",
    chip: "Google Tensor G6",
    rear: "48MP Wide + 13MP Ultrawide + 10.8MP 5x Telephoto",
    zoom: "5x optical, Super Zoom up to 30x",
    front: "10.5MP with autofocus",
    storage: "256GB, 512GB · 12GB RAM",
    battery: "4,985 mAh · 30+ hours",
    charging: "Pixelsnap (Qi2.2) up to 25W",
    weight: "197 g",
    colours: "Frost, Pistachio, Hibiscus, Obsidian",
    extra: "5x telephoto on a standard Pixel, 7 years of updates",
  }, "Tensor G6, a 5x telephoto camera and seven years of OS, security and Pixel Drop updates."),
];

// The three flagships Maya wants to compare; the comparison opens with these.
export const defaultCompare = [201, 202, 203];

// Other products. Every image is the manufacturer's own product image (apple.com,
// sony.com, samsung.com/uk, canon.co.uk); details come from their UK spec pages, Nov 2026.
const item = (id, name, brand, category, slug, detail, desc, specs, badge = "") =>
  ({ id, name, brand, category, img: `/products/${slug}.webp`, photo: true, detail, desc, badge, specs: specs.map(([label, val]) => ({ label, val })) });

const others = [
  item(301, 'MacBook Pro 14" (M6)', "Apple", "Laptops", "macbook-pro-14", "Apple M6 · 1TB SSD",
    "The new 14-inch MacBook Pro with the Apple M6 chip and a Liquid Retina XDR display.",
    [["Chip", "Apple M6"], ["Display", '14.2" Liquid Retina XDR'], ["Storage", "1TB, 2TB or 4TB SSD"], ["Finish", "Space Black, Silver"]], "New"),
  item(302, 'MacBook Air 13" (M5)', "Apple", "Laptops", "macbook-air-13", "512GB SSD · 16GB",
    "Thin, fast and portable, with the Apple M5 chip. Also available in a 15-inch model.",
    [["Chip", "Apple M5"], ["Display", '13.6" Liquid Retina'], ["Memory", "16GB unified memory"], ["Storage", "From 512GB SSD"], ["Finish", "Sky Blue, Silver, Starlight, Midnight"]]),
  item(303, "iPad Pro (M5)", "Apple", "Tablets", "ipad-pro", "From 256GB",
    "Apple's most advanced iPad, with the M5 chip, in 11-inch and 13-inch sizes. Shown with Magic Keyboard (sold separately).",
    [["Chip", "Apple M5"], ["Sizes", "11-inch and 13-inch"], ["Storage", "256GB, 512GB, 1TB, 2TB"], ["Finish", "Space Black, Silver"]]),
  item(304, "iPad Air (M4)", "Apple", "Tablets", "ipad-air", "From 128GB",
    "Serious performance in a thin and light design, with the M4 chip, in 11-inch and 13-inch sizes.",
    [["Chip", "Apple M4"], ["Sizes", "11-inch and 13-inch"], ["Storage", "128GB, 256GB, 512GB, 1TB"], ["Finish", "Space Grey, Blue, Purple, Starlight"]]),
  item(305, "AirPods Max 2", "Apple", "Audio", "airpods-max-2", "Over-ear · Blue",
    "Apple's over-ear headphones, with up to 1.5x more Active Noise Cancellation than the original AirPods Max.",
    [["Type", "Over-ear, wireless"], ["Noise cancelling", "Active Noise Cancellation"], ["Colours", "Blue, Black, Purple, Orange, Stardust"]], "New"),
  item(306, "Sony WH-1000XM6", "Sony", "Audio", "sony-wh1000xm6", "Over-ear · Midnight Blue",
    "Sony's flagship wireless noise cancelling headphones.",
    [["Type", "Over-ear, wireless"], ["Noise cancelling", "Yes"], ["Colour shown", "Midnight Blue"]]),
  item(307, 'Samsung 77" OLED S95H (2026)', "Samsung", "TVs", "samsung-s95h-77", '77" · 4K · up to 165Hz',
    "Samsung's 2026 flagship OLED with Glare Free technology and up to 165Hz motion for gaming.",
    [["Size", '77"'], ["Resolution", "4K"], ["Gaming", "Up to 165Hz (PC), NVIDIA G-SYNC"], ["Screen", "Glare Free with Real Black"]], "New"),
  item(308, "Canon EOS R5 Mark II", "Canon", "Cameras", "canon-eos-r5-mark-ii", "45MP · 8K video",
    "Canon's full-frame mirrorless camera with a 45 megapixel stacked sensor and 8K 60p RAW video. Body only.",
    [["Sensor", "45MP full-frame stacked CMOS"], ["Video", "8K 60p RAW"], ["Type", "Mirrorless, body only"]]),
];

// The one detail shown on each card to help compare (storage for phones, VRAM for GPUs).
const detailOf = p => {
  if (p.detail) return p.detail;
  if (p.category === "Phones") return `From ${p.compare.storage.split(",")[0]}`;
  if (p.category === "Graphics Cards") return `${p.specs[1].val.replace(/ ECC$/, "")} VRAM`;
  if (p.storage && p.storage !== "—") return `${p.storage}${p.ram && p.ram !== "—" ? " · " + p.ram : ""}`;
  return p.color;
};

// price/stock stay null until Oviya confirms them; cards then show "Request a Price".
// To sell a product online, set e.g. price: 1199, stock: "In stock".
export const products = [...phones, ...gpus, ...others].map(p => ({
  ...p,
  brand: p.brand === "Asus" ? "ASUS" : p.brand === "Gigabyte" ? "GIGABYTE" : p.brand,
  detail: detailOf(p),
  price: p.price ?? null,
  stock: p.stock ?? null,
}));

const BRAND_ORDER = ["Apple", "Samsung", "Google"];
export const shopBrands = [...BRAND_ORDER, ...[...new Set(products.map(p => p.brand))].filter(b => !BRAND_ORDER.includes(b)).sort()];
export const gpuList = products.filter(p => p.category === "Graphics Cards");
export const categories = ["All", "Phones", "Graphics Cards", "Laptops", "Tablets", "Audio", "TVs", "Cameras"];
