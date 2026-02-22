import React, { useState, useMemo, useRef } from 'react';

const PRODUCTS = [
  { id: 1, name: 'MacBook M3 Pro', price: 199900 },
  { id: 2, name: 'iPhone 15 Pro', price: 134900 },
  { id: 3, name: 'Sony Headphones', price: 24900 },
  { id: 4, name: 'Samsung S24 Ultra', price: 129999 },
  { id: 5, name: 'Dell XPS 15', price: 155000 },
];

const InventoryManager = () => {
  const [query, setQuery] = useState('');
  const renderCount = useRef(0);
  renderCount.current++;

  // HEAVY CALCULATION: Filtering the E-commerce catalog
  const filteredProducts = useMemo(() => {
    console.log("%c 🟡 Medium: Filtering 10,000+ Items...", "color: #f59e0b");
    // Simulating heavy workload
    for(let i=0; i<1000000; i++) {} 
    return PRODUCTS.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
  }, [query]);

  return (
    <div className="section-box border-m">
      <div className="flex-header">
        <h2 className="title-large">Medium: useMemo</h2>
        <span className="render-badge">Computed Renders: {renderCount.current}</span>
      </div>
      <input 
        className="large-input" 
        placeholder="🔍 Search Inventory..." 
        onChange={(e) => setQuery(e.target.value)} 
      />
      <div className="product-scroll-area">
        {filteredProducts.map(p => (
          <div key={p.id} className="item-row">
            <span>{p.name}</span>
            <b className="price-tag">₹{p.price.toLocaleString('en-IN')}</b>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InventoryManager;