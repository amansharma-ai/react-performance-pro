import React, { useState, useMemo, useRef, useEffect } from 'react';

const productsData = [
  { id: 1, name: 'Apple iPhone 15', price: 79900 },
  { id: 2, name: 'Samsung Galaxy S24', price: 74999 },
  { id: 3, name: 'Sony WH-1000XM5', price: 29990 },
  { id: 4, name: 'MacBook Air M3', price: 114900 },
  { id: 5, name: 'iPad Air (M2)', price: 59900 },
  { id: 6, name: 'Apple Watch Series 9', price: 41900 },
  { id: 7, name: 'AirPods Pro (2nd Gen)', price: 24900 },
  { id: 8, name: 'Dell XPS 13 Laptop', price: 135000 },
];

const ProductList = () => {
  const [search, setSearch] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const renderCount = useRef(0);
  renderCount.current++;

  // Visual feedback for search processing
  useEffect(() => {
    if (search) {
      setIsSearching(true);
      const timer = setTimeout(() => setIsSearching(false), 300);
      return () => clearTimeout(timer);
    }
  }, [search]);

  // Optimized Filtering Logic
  const filtered = useMemo(() => {
    console.log("%c 🟡 useMemo: Filtering INR List", "color: #FF9800");
    return productsData.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="section-box border-m">
      <div className="flex-row">
        <h2 className="title-large">M: Product Search</h2>
        <span className="render-badge">Renders: {renderCount.current}</span>
      </div>

      <div className="search-box-wrapper">
        <input 
          className="large-input" 
          placeholder="🔍 Search Gadgets (e.g. iPhone)..." 
          onChange={(e) => setSearch(e.target.value)} 
        />
        {isSearching && <div className="loader-text">Searching...</div>}
      </div>

      <div className="product-scroll-area">
        {filtered.length > 0 ? (
          filtered.map(p => (
            <div key={p.id} className="item-row">
              <span className="text-large">{p.name}</span>
              <span className="price-tag" style={{ marginLeft: '10px' }}>₹{p.price.toLocaleString('en-IN')}</span>
            </div>
          ))
        ) : (
          <p className="text-large" style={{color: 'red'}}>No products found!</p>
        )}
      </div>
    </div>
  );
};

export default React.memo(ProductList);