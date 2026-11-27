// Official brand logos (vector where available), stored in /public/brands.
// [file, width / height ratio]
const OFFICIAL_LOGOS = {
  NVIDIA: ["nvidia.svg", 5.18], AMD: ["amd.svg", 4.19], Intel: ["intel.svg", 2.58], Asus: ["asus.svg", 4.84],
  Gigabyte: ["gigabyte.svg", 7.65], MSI: ["msi.svg", 0.82], Sapphire: ["sapphire.png", 7.95], Apple: ["apple.svg", 0.81],
  Samsung: ["samsung.svg", 6.54], Sony: ["sony.svg", 5.68], Dell: ["dell.svg", 1], HP: ["hp.svg", 1], Lenovo: ["lenovo.svg", 3],
  Microsoft: ["microsoft.svg", 4.7], LG: ["lg.svg", 2.27], Google: ["google.png", 3.02],
};

const brands = ["Apple", "Samsung", "Google", "NVIDIA", "AMD", "Intel", "Asus", "Gigabyte", "MSI", "Sapphire", "Sony", "Dell", "HP", "Lenovo", "Microsoft", "LG"];

// Optical sizing: wide wordmarks get less height, square marks more, so they read as one row.
const logoHeight = r => Math.round(Math.max(17, Math.min(38, 46 / Math.sqrt(r))));

export const OfficialLogo = ({ brand, scale = 1 }) => {
  const [file, r] = OFFICIAL_LOGOS[brand];
  const h = logoHeight(r) * scale;
  return <img src={`/brands/${file}`} alt={brand} height={h} width={Math.round(h * r)} style={{ height: h, width: "auto", display: "block" }} loading="lazy" draggable="false" />;
};

export const BrandMarquee = ({ title = "Genuine stock from the world's leading brands" }) => (
  <section style={{ background: "#fff", borderTop: "1px solid #EDE9E3", borderBottom: "1px solid #EDE9E3", padding: "34px 0" }}>
    <div style={{ textAlign: "center", fontSize: 12, fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: "#9CA3AF", marginBottom: 22, padding: "0 16px" }}>{title}</div>
    <div className="marquee">
      <div className="marquee-track">
        {[...brands, ...brands].map((b, i) => (
          <div key={b + i} className="mq-logo" title={b}><OfficialLogo brand={b} /></div>
        ))}
      </div>
    </div>
  </section>
);
