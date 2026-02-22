import React, { useState, useMemo, useRef, Suspense, lazy, useEffect } from "react";
import "./App.css";

// --- HARD LEVEL: React.lazy ---
// Objective: Implement code-splitting. 
// The file is only downloaded when the user clicks "Fetch Reviews"
const CustomerReviews = lazy(() => new Promise((res) => {
  setTimeout(() => res(import("./components/CustomerReviews")), 1500);
}));

// --- EASY LEVEL: React.memo ---
// Objective: Prevent re-renders when parent state (Cart) changes.
// FEATURE: Interactive 40% Price Calculator + Gift Voucher.
const PromoBanner = React.memo(({ discount }) => {
  const [showCalc, setShowCalc] = useState(false);
  const [showVoucher, setShowVoucher] = useState(false);
  const [basePrice, setBasePrice] = useState(5000);
  const [voucherCode, setVoucherCode] = useState('');
  
  const finalPrice = basePrice - (basePrice * (discount / 100));
  const voucherDiscount = voucherCode.toUpperCase() === 'SAVE20' ? 20 : 0;
  const finalPriceWithVoucher = finalPrice - (finalPrice * (voucherDiscount / 100));

  console.log("%c 🟢 EASY: Memoized Banner Rendered", "color: #10b981; font-weight: bold;");

  return (
    <div className="glass-card border-e">
      <h2 className="label-giant">Easy: React.memo</h2>
      <div className="banner-content">
        <div className="giant-discount">{discount}% OFF</div>
        
        {!showCalc && !showVoucher ? (
          <div className="promo-buttons">
            <button className="like-btn-giant" onClick={() => setShowCalc(true)}>
               SAVE OFFER & CALCULATE
            </button>
            <button className="voucher-btn" onClick={() => setShowVoucher(true)}>
               🎁 APPLY GIFT VOUCHER
            </button>
          </div>
        ) : showCalc ? (
          <div className="calculator-box">
            <p className="calc-label">Enter Price (₹):</p>
            <input 
              type="number" 
              className="calc-input" 
              value={basePrice} 
              onChange={(e) => setBasePrice(e.target.value)} 
            />
            <div className="result-display">
              <p className="text-large">Original: <del>₹{basePrice}</del></p>
              <p className="final-text">Offer Price: ₹{finalPrice}</p>
            </div>
            <button className="reset-link" onClick={() => setShowCalc(false)}>← Back</button>
          </div>
        ) : (
          <div className="voucher-box">
            <p className="calc-label">Enter Voucher Code:</p>
            <input 
              type="text" 
              className="calc-input" 
              placeholder="e.g. SAVE20"
              value={voucherCode} 
              onChange={(e) => setVoucherCode(e.target.value)} 
            />
            <div className="result-display">
              <p className="text-large">Base Price: ₹{basePrice}</p>
              <p className="text-large">{discount}% OFF: ₹{finalPrice}</p>
              {voucherDiscount > 0 && (
                <p className="voucher-text">🎁 Voucher {voucherDiscount}% OFF: ₹{finalPriceWithVoucher}</p>
              )}
              {voucherCode && voucherDiscount === 0 && (
                <p className="error-text">❌ Invalid voucher code</p>
              )}
            </div>
            <button className="reset-link" onClick={() => setShowVoucher(false)}>← Back</button>
          </div>
        )}
      </div>
      <p className="hint-text">Memoized: Parent re-renders won't trigger this logic.</p>
    </div>
  );
});

// --- MEDIUM LEVEL: useMemo ---
// Objective: Optimize heavy filtering logic.
const InventoryManager = () => {
  const [query, setQuery] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);
  const renderCount = useRef(0);
  renderCount.current++;

  const PRODUCTS = [
    { id: 1, name: "MacBook Pro M4", price: 200000 },
    { id: 2, name: "iPhone 17 Pro", price: 156900 },
    { id: 3, name: "Sony XM6 Headphones", price: 39900 },
    { id: 4, name: "Samsung S26 Ultra", price: 179999 },
  ];

  useEffect(() => {
    if (query.length > 0) {
      setIsSyncing(true);
      const timer = setTimeout(() => setIsSyncing(false), 500);
      return () => clearTimeout(timer);
    }
  }, [query]);

  // Expensive Calculation: Simulated heavy load
  const filtered = useMemo(() => {
    console.log(`%c 🟡 MEDIUM: useMemo computing for "${query}"`, "color: #f59e0b; font-weight: bold;");
    for (let i = 0; i < 5000000; i++) {} 
    return PRODUCTS.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
  }, [query]);

  return (
    <div className="glass-card border-m">
      <div className="card-header">
        <h2 className="label-giant">Medium: useMemo</h2>
        <span className="badge-render">Render: {renderCount.current}</span>
      </div>
      <input 
        className="large-input" 
        placeholder="SEARCH CATALOG..." 
        onChange={(e) => setQuery(e.target.value)} 
      />
      {isSyncing && <div className="sync-text">PROCESSING HEAVY DATA...</div>}
      <div className="giant-list">
        {filtered.map(p => (
          <div key={p.id} className="inventory-row">
            <span className="name-text">{p.name}</span>
            <b className="price-text">₹{p.price.toLocaleString()}</b>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- MAIN PROJECT ENTRY ---
export default function App() {
  const [cart, setCart] = useState(0);
  const [loadHard, setLoadHard] = useState(false);

  return (
    <div className="app-container">
      <header className="nav-header">
        <h1 className="logo-text">Chandigarh University</h1>
        <div className="id-card-giant">
          👤 <b>Shivansh</b> | 🆔 <b>23BCS50008</b>
        </div>
      </header>

      <div className="action-hub">
        <button className="btn-giant-cart" onClick={() => setCart(cart + 1)}>
          🛒 UPDATE CART STATE ({cart})
        </button>
      </div>

      <main className="dashboard-layout">
        <PromoBanner discount={40} />
        <InventoryManager />
        
        <div className="glass-card border-h">
          <h2 className="label-giant">Hard: React.lazy</h2>
          {!loadHard ? (
            <div className="lazy-trigger-box">
              <p className="text-large">Code Splitting: Module not loaded.</p>
              <button className="reveal-btn" onClick={() => setLoadHard(true)}>
                FETCH REVIEWS BUNDLE
              </button>
            </div>
          ) : (
            <Suspense fallback={<div className="pro-spinner"></div>}>
              <CustomerReviews />
            </Suspense>
          )}
        </div>
      </main>
    </div>
  );
}