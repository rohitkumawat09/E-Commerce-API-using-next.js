"use client";

import { useEffect, useState } from "react";

type Product = {
  _id: string;
  name: string;
  price: number;
  image: string;
  description: string;
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    async function getProducts() {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data);
      setTimeout(() => setLoaded(true), 100);
    }
    getProducts();
  }, []);
  console.log("Products:", products);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Mono:wght@300;400&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #0a0a08;
          --surface: #111110;
          --border: #2a2a26;
          --gold: #c9a96e;
          --gold-dim: #8a6f44;
          --cream: #f0ead8;
          --muted: #6b6860;
          --font-display: 'Cormorant Garamond', serif;
          --font-mono: 'DM Mono', monospace;
        }

        body { background: var(--bg); color: var(--cream); }

        .page {
          min-height: 100vh;
          background: var(--bg);
          background-image:
            radial-gradient(ellipse 80% 50% at 50% -20%, rgba(201,169,110,0.08) 0%, transparent 60%);
          font-family: var(--font-display);
        }

        /* ── Header ── */
        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 32px 60px;
          border-bottom: 1px solid var(--border);
          position: sticky;
          top: 0;
          z-index: 100;
          backdrop-filter: blur(20px);
          background: rgba(10,10,8,0.85);
        }

        .logo {
          font-family: var(--font-display);
          font-size: 22px;
          font-weight: 300;
          letter-spacing: 0.35em;
          color: var(--gold);
          text-transform: uppercase;
        }

        .nav-links {
          display: flex;
          gap: 40px;
          list-style: none;
          font-size: 12px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--muted);
          font-family: var(--font-mono);
        }

        .nav-links li { cursor: pointer; transition: color 0.2s; }
        .nav-links li:hover { color: var(--cream); }

        .cart-btn {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          background: transparent;
          border: 1px solid var(--gold-dim);
          color: var(--gold);
          padding: 10px 22px;
          cursor: pointer;
          transition: all 0.25s;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .cart-btn:hover {
          background: var(--gold);
          color: var(--bg);
        }

        .cart-badge {
          background: var(--gold);
          color: var(--bg);
          border-radius: 50%;
          width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          font-weight: 600;
        }

        /* ── Hero Banner ── */
        .hero {
          padding: 80px 60px 60px;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          border-bottom: 1px solid var(--border);
        }

        .hero-title {
          font-size: clamp(56px, 8vw, 110px);
          font-weight: 300;
          line-height: 0.9;
          letter-spacing: -0.02em;
          color: var(--cream);
        }

        .hero-title em {
          font-style: italic;
          color: var(--gold);
        }

        .hero-meta {
          text-align: right;
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.1em;
          color: var(--muted);
          line-height: 2;
        }

        .hero-count {
          font-size: 48px;
          font-family: var(--font-display);
          color: var(--gold);
          font-weight: 300;
          display: block;
          line-height: 1;
          margin-bottom: 4px;
        }

        /* ── Filter Bar ── */
        .filter-bar {
          display: flex;
          align-items: center;
          gap: 0;
          padding: 0 60px;
          border-bottom: 1px solid var(--border);
          overflow-x: auto;
        }

        .filter-tag {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          padding: 18px 24px;
          cursor: pointer;
          border: none;
          background: transparent;
          color: var(--muted);
          border-bottom: 2px solid transparent;
          transition: all 0.2s;
          white-space: nowrap;
        }

        .filter-tag.active, .filter-tag:hover {
          color: var(--gold);
          border-bottom-color: var(--gold);
        }

        /* ── Grid ── */
        .grid-section {
          padding: 60px;
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2px;
        }

        @media (max-width: 1200px) { .product-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 800px)  { .product-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 500px)  { .product-grid { grid-template-columns: 1fr; } }

        /* ── Card ── */
        .card {
          background: var(--surface);
          position: relative;
          overflow: hidden;
          cursor: pointer;
          opacity: 0;
          transform: translateY(30px);
          transition:
            opacity 0.6s ease,
            transform 0.6s ease,
            box-shadow 0.4s ease;
        }

        .card.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .card:hover { z-index: 10; }

        .card-image-wrap {
          position: relative;
          overflow: hidden;
          aspect-ratio: 3/4;
          background: #161614;
        }

        .card-image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          filter: saturate(0.8);
        }

        .card:hover .card-image-wrap img {
          transform: scale(1.07);
          filter: saturate(1);
        }

        .card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(10,10,8,0.9) 0%, transparent 50%);
          opacity: 0;
          transition: opacity 0.4s;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 24px;
        }

        .card:hover .card-overlay { opacity: 1; }

        .quick-add {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          background: var(--gold);
          color: var(--bg);
          border: none;
          padding: 12px 20px;
          cursor: pointer;
          transform: translateY(10px);
          transition: transform 0.3s ease 0.05s, background 0.2s;
          width: 100%;
        }

        .card:hover .quick-add { transform: translateY(0); }
        .quick-add:hover { background: var(--cream); }

        .wishlist-btn {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 36px;
          height: 36px;
          background: rgba(10,10,8,0.7);
          border: 1px solid var(--border);
          color: var(--muted);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          opacity: 0;
          transition: opacity 0.3s, color 0.2s, border-color 0.2s;
          backdrop-filter: blur(8px);
        }

        .card:hover .wishlist-btn { opacity: 1; }
        .wishlist-btn:hover { color: var(--gold); border-color: var(--gold); }

        .badge {
          position: absolute;
          top: 16px;
          left: 16px;
          font-family: var(--font-mono);
          font-size: 9px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          padding: 5px 10px;
          background: var(--gold);
          color: var(--bg);
          font-weight: 500;
        }

        /* ── Card Info ── */
        .card-info {
          padding: 20px 22px 24px;
          border-top: 1px solid var(--border);
        }

        .card-label {
          font-family: var(--font-mono);
          font-size: 9px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 6px;
        }

        .card-name {
          font-size: 18px;
          font-weight: 400;
          line-height: 1.25;
          color: var(--cream);
          margin-bottom: 12px;
          letter-spacing: 0.01em;
        }

        .card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .card-price {
          font-size: 22px;
          font-weight: 300;
          color: var(--gold);
          letter-spacing: 0.02em;
        }

        .card-price span {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--muted);
          margin-right: 3px;
          vertical-align: super;
        }

        .card-rating {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--muted);
          letter-spacing: 0.05em;
        }

        /* ── Skeleton ── */
        .skeleton {
          background: linear-gradient(90deg, var(--surface) 25%, #1a1a17 50%, var(--surface) 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
          border-radius: 0;
        }

        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        .skeleton-card { background: var(--surface); overflow: hidden; }
        .skeleton-img { aspect-ratio: 3/4; }
        .skeleton-text { height: 12px; margin: 16px 22px 8px; }
        .skeleton-text-sm { height: 10px; margin: 0 22px 20px; width: 60%; }

        /* ── Footer ── */
        .footer {
          border-top: 1px solid var(--border);
          padding: 48px 60px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--muted);
        }

        .footer-brand { color: var(--gold); font-size: 13px; font-family: var(--font-display); letter-spacing: 0.3em; }

        /* Scrollbar */
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: var(--bg); }
        ::-webkit-scrollbar-thumb { background: var(--gold-dim); }
      `}</style>

      <div className="page">

        {/* ── Header ── */}
        <header className="header">
          <div className="logo">Maison</div>
          <ul className="nav-links">
            <li>Collection</li>
            <li>Lookbook</li>
            <li>About</li>
            <li>Stores</li>
          </ul>
          <button className="cart-btn" onClick={() => {}}>
            Bag
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </header>

        {/* ── Hero ── */}
        <section className="hero">
          <h1 className="hero-title">
            New<br /><em>Arrivals</em>
          </h1>
          <div className="hero-meta">
            <span className="hero-count">{products.length || "—"}</span>
            Pieces available<br />
            SS · 2026 · Collection
          </div>
        </section>

        {/* ── Filters ── */}
        <div className="filter-bar">
          {["All", "Apparel", "Accessories", "Footwear", "Homeware", "Jewellery"].map((f, i) => (
            <button key={f} className={`filter-tag ${i === 0 ? "active" : ""}`}>{f}</button>
          ))}
        </div>

        {/* ── Grid ── */}
        <section className="grid-section">
          <div className="product-grid">
            {products.length === 0
              ? Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="skeleton-card">
                    <div className="skeleton skeleton-img" />
                    <div className="skeleton skeleton-text" />
                    <div className="skeleton skeleton-text-sm" />
                  </div>
                ))
              : products.map((item, i) => (
                  <div
                    key={item._id}
                    className={`card ${loaded ? "visible" : ""}`}
                    style={{ transitionDelay: `${i * 60}ms` }}
                    onMouseEnter={() => setHoveredId(item._id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    <div className="card-image-wrap">
                      <img src={item.image} alt={item.name} />

                      {/* Badge for first few items */}
                      {i < 2 && <div className="badge">New In</div>}
                      {i === 3 && <div className="badge" style={{ background: "#c94e4e" }}>Last 1</div>}

                      <button className="wishlist-btn" title="Wishlist">♡</button>

                      {/* Overlay with quick add */}
                      <div className="card-overlay">
                        <button
                          className="quick-add"
                          onClick={() => setCartCount(c => c + 1)}
                        >
                          + Add to Bag
                        </button>
                      </div>
                    </div>

                    <div className="card-info">
                      <div className="card-label">Ready to Wear</div>
                      <div className="card-name">{item.name}</div>
                      <div className="card-footer">
                        <div className="card-price">
                          <span>₹</span>{item.price.toLocaleString("en-IN")}
                        </div>
                        <div className="card-rating">★ 4.{(i % 3) + 7}</div>
                      </div>
                    </div>
                  </div>
                ))}
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="footer">
          <div className="footer-brand">Maison</div>
          <div>© 2026 · All Rights Reserved</div>
          <div>Privacy · Returns · Care</div>
        </footer>

      </div>
    </>
  );
}