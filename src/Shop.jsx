import { useState } from "react";
import { Icon } from "./Icon.jsx";
import { LightHead, Section, ProductCard, BtnGhost, CheckMe, DARK, GRAY, PURPLE } from "./ui.jsx";
import { phones, products, shopBrands, gpuList, compareRows, defaultCompare } from "./catalog.js";
import { gpuSegments } from "./gpus.js";

const SHOWN = 12;
const TYPES = ["Phones", "Laptops", "Tablets", "Audio", "TVs", "Cameras", "Graphics Cards"];
const TYPE_ICON = { Phones: "smartphone", Laptops: "monitor", Tablets: "smartphone", Audio: "heart", TVs: "monitor", Cameras: "eye", "Graphics Cards": "cpu" };

const Filter = ({ label, children }) => (
  <div className="filter-row">
    <div className="filter-lab">{label}</div>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{children}</div>
  </div>
);

export function ShopPage({ navigate, openProduct, addToCart, requestPrice, requestQuote }) {
  const [type, setType] = useState("All");
  const [brand, setBrand] = useState("All");
  const [all, setAll] = useState(false);
  const [picks, setPicks] = useState(defaultCompare);

  // Graphics cards have their own page with their own filters; the shop grid shows everything else.
  const list = products.filter(p => p.category !== "Graphics Cards" && (type === "All" || p.category === type) && (brand === "All" || p.brand === brand));
  const shown = all ? list : list.slice(0, SHOWN);
  const brandsHere = shopBrands.filter(b => products.some(p => p.brand === b && p.category !== "Graphics Cards"));
  const chosen = picks.map(id => phones.find(p => p.id === id));
  const setPick = (slot, id) => setPicks(ps => ps.map((x, i) => (i === slot ? Number(id) : x)));
  const addToCompare = p => {
    if (!picks.includes(p.id)) setPicks(ps => [...ps.slice(0, 2), p.id]);
    document.getElementById("compare")?.scrollIntoView({ behavior: "smooth" });
  };
  const pickType = t => {
    if (t === "Graphics Cards") return navigate("/shop/graphics-cards");
    setType(t); setAll(false);
  };

  return (
    <>
      <LightHead crumbs="Shop" navigate={navigate} title="Shop electronics" sub="Phones, laptops, tablets, audio, TVs, cameras and graphics cards. Choose a product type or a brand.">
        <div className="filters">
          <Filter label="Product type">
            <button className={`chip${type === "All" ? " on" : ""}`} onClick={() => pickType("All")}>All</button>
            {TYPES.map(t => (
              <button key={t} className={`chip${type === t ? " on" : ""}`} onClick={() => pickType(t)} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <Icon name={TYPE_ICON[t]} size={14} color="currentColor" />{t}{t === "Graphics Cards" && <Icon name="arrowRight" size={12} color="currentColor" />}
              </button>
            ))}
          </Filter>
          <Filter label="Brand">
            <button className={`chip${brand === "All" ? " on" : ""}`} onClick={() => { setBrand("All"); setAll(false); }}>All brands</button>
            {brandsHere.map(b => <button key={b} className={`chip${brand === b ? " on" : ""}`} onClick={() => { setBrand(b); setAll(false); }}>{b}</button>)}
          </Filter>
        </div>
      </LightHead>

      <Section pad="34px 24px 70px">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
          <div style={{ fontSize: 14, color: GRAY, fontWeight: 600 }}>
            {list.length} {list.length === 1 ? "product" : "products"}{type !== "All" && ` · ${type}`}{brand !== "All" && ` · ${brand}`}
            {(type !== "All" || brand !== "All") && <button onClick={() => { setType("All"); setBrand("All"); }} style={{ marginLeft: 10, background: "none", border: "none", color: PURPLE, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", fontSize: 14 }}>Clear filters</button>}
          </div>
          <button className="chip" onClick={() => document.getElementById("compare")?.scrollIntoView({ behavior: "smooth" })} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <Icon name="layers" size={14} color="currentColor" /> Compare phones
          </button>
        </div>
        {list.length === 0 && <p style={{ color: GRAY, padding: "30px 0" }}>No {type === "All" ? "products" : type.toLowerCase()} from {brand} yet. <button onClick={() => setBrand("All")} style={{ background: "none", border: "none", color: PURPLE, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", fontSize: "inherit" }}>Show all brands</button></p>}
        <div className="prod-grid4">
          {shown.map(p => (
            <ProductCard key={p.id} p={p} onOpen={openProduct} onAdd={addToCart} onPrice={requestPrice} onCompare={p.category === "Phones" ? addToCompare : undefined} />
          ))}
        </div>
        {list.length > SHOWN && (
          <div style={{ display: "flex", justifyContent: "center", marginTop: 32 }}>
            <BtnGhost onClick={() => setAll(v => !v)}>{all ? "Show fewer" : `View all ${list.length} products`}</BtnGhost>
          </div>
        )}
        <p style={{ marginTop: 30, fontSize: 13.5, color: GRAY, display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
          <Icon name="info" size={15} color={PURPLE} /> Prices and stock are confirmed by our team when you request a price. <CheckMe />
        </p>
      </Section>

      <Section id="compare" bg="#fff">
        <div className="sec-head">
          <div>
            <span className="section-label">Compare phones</span>
            <h2 className="h2" style={{ marginTop: 10 }}>iPhone vs Galaxy vs Pixel</h2>
            <p className="lead">Pick any three phones to see them side by side. Specifications are from Apple, Samsung and Google.</p>
          </div>
        </div>
        <div className="cmp-wrap">
          <div className="cmp-scroll">
            <table className="cmp">
              <thead>
                <tr>
                  <th scope="row" style={{ verticalAlign: "bottom" }}>Choose phones</th>
                  {chosen.map((p, slot) => (
                    <td key={slot} style={{ width: "27%" }}>
                      <div className="cmp-head">
                        <img src={p.img} alt={p.name} loading="lazy" />
                        <select className="cmp-sel" value={p.id} onChange={e => setPick(slot, e.target.value)} aria-label={`Phone ${slot + 1}`}>
                          {phones.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
                        </select>
                      </div>
                    </td>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareRows.map(([k, label]) => (
                  <tr key={k}>
                    <th scope="row">{label}</th>
                    {chosen.map((p, slot) => <td key={slot}>{p.compare[k]}</td>)}
                  </tr>
                ))}
                <tr>
                  <th scope="row" />
                  {chosen.map((p, slot) => (
                    <td key={slot}>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        {p.price
                          ? <button className="btn-cart" style={{ padding: "10px 14px" }} onClick={() => addToCart(p)}><Icon name="shoppingCart" size={14} color="#fff" /> Add to Basket</button>
                          : <button className="btn-cart" style={{ padding: "10px 14px" }} onClick={() => requestPrice(p)}><Icon name="mail" size={14} color="#fff" /> Request a Price</button>}
                        <button className="btn-view" style={{ padding: "10px 14px" }} onClick={() => openProduct(p)}>Details</button>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <p style={{ marginTop: 18, fontSize: 13.5, color: GRAY, display: "flex", gap: 8, alignItems: "flex-start" }}>
          <Icon name="info" size={15} color={PURPLE} />
          <span>Can't decide? <button onClick={() => requestQuote("consultation", "Hi Oviya, I'd like help choosing a new phone. I'm deciding between: " + chosen.map(p => p.name).join(", ") + ".")} style={{ background: "none", border: "none", padding: 0, color: DARK, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", fontSize: "inherit", textDecoration: "underline" }}>Ask our team</button> and we'll help you choose.</span>
        </p>
      </Section>
    </>
  );
}

export function GraphicsCardsPage({ navigate, openProduct, addToCart, requestPrice, requestQuote }) {
  const [seg, setSeg] = useState("All");
  const [brand, setBrand] = useState("All");
  const brands = [...new Set(gpuList.map(g => g.brand))];
  const list = gpuList.filter(g => (seg === "All" || g.segment === seg) && (brand === "All" || g.brand === brand));
  return (
    <>
      <section className="light-head">
        <div className="wrap">
          <div className="crumbs crumbs-dark">
            <a href="/" onClick={e => { e.preventDefault(); navigate("/"); }}>Home</a><span>/</span>
            <a href="/shop" onClick={e => { e.preventDefault(); navigate("/shop"); }}>Shop</a><span>/</span>
            <span style={{ color: DARK }}>Graphics cards</span>
          </div>
          <h1 className="light-h1">Graphics cards</h1>
          <p className="lead" style={{ maxWidth: 720 }}>NVIDIA GeForce RTX 50 Series, RTX PRO Blackwell and AMD Radeon RX 9000 cards, plus data centre GPUs, from ASUS, GIGABYTE, PNY, MSI and Sapphire.</p>
          <div className="filters">
            <Filter label="Use">
              <div className="seg">{gpuSegments.map(s => <button key={s} className={seg === s ? "on" : ""} onClick={() => setSeg(s)}>{s}</button>)}</div>
            </Filter>
            <Filter label="Brand">
              <button className={`chip${brand === "All" ? " on" : ""}`} onClick={() => setBrand("All")}>All brands</button>
              {brands.map(b => <button key={b} className={`chip${brand === b ? " on" : ""}`} onClick={() => setBrand(b)}>{b}</button>)}
            </Filter>
          </div>
        </div>
      </section>
      <Section pad="34px 24px 80px">
        <div style={{ fontSize: 14, color: GRAY, fontWeight: 600, marginBottom: 16 }}>{list.length} {list.length === 1 ? "card" : "cards"}</div>
        {list.length === 0 && <p style={{ color: GRAY, padding: "30px 0" }}>No cards match these filters. <button onClick={() => { setSeg("All"); setBrand("All"); }} style={{ background: "none", border: "none", color: PURPLE, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", fontSize: "inherit" }}>Show all graphics cards</button></p>}
        <div className="prod-grid4">
          {list.map(p => <ProductCard key={p.id} p={p} onOpen={openProduct} onAdd={addToCart} onPrice={requestPrice} />)}
        </div>
        <div style={{ marginTop: 36, display: "flex", justifyContent: "center", alignItems: "center", gap: 14, flexWrap: "wrap", textAlign: "center" }}>
          <span style={{ color: GRAY, fontSize: 15 }}>Need several cards, or a specific model?</span>
          <BtnGhost onClick={() => requestQuote("trade", "Hi Oviya, I'm looking for graphics cards. Model(s) and quantity: ")} style={{ padding: "11px 22px", fontSize: 14 }}>Request GPU pricing →</BtnGhost>
        </div>
      </Section>
    </>
  );
}
