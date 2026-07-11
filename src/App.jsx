import { useState, useMemo } from 'react';
import { productsData, categories, maxProductPrice, minProductPrice } from './data/products';
import './index.css';

function App() {
  // State for filters
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 500]); // We'll make it 0 to 500
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('recommended'); // recommended, priceLowToHigh, topRated

  const handleCategoryChange = (category) => {
    setSelectedCategories(prev => 
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setPriceRange([0, 500]);
    setMinRating(0);
    setSortBy('recommended');
  };

  // Combinatorial Intersect Filtering Array Logic
  const filteredAndSortedProducts = useMemo(() => {
    // 1. Pipeline filters the original dataset first
    const filtered = productsData.filter(product => {
      const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category);
      const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
      const ratingMatch = product.rating >= minRating;

      return categoryMatch && priceMatch && ratingMatch;
    });

    // 2. Arranges the visual presentation order based on the sorting state
    return filtered.sort((a, b) => {
      if (sortBy === 'priceLowToHigh') {
        return a.price - b.price;
      }
      if (sortBy === 'topRated') {
        return b.rating - a.rating;
      }
      // 'recommended' or default
      return 0;
    });
  }, [selectedCategories, priceRange, minRating, sortBy]);

  return (
    <div className="app-container">
      <header className="navbar">
        <div className="logo">Market<span>Hub</span></div>
        <div className="sort-container">
          <label htmlFor="sort-dropdown">Sort By:</label>
          <select 
            id="sort-dropdown"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="recommended">Recommended</option>
            <option value="priceLowToHigh">Price: Low to High</option>
            <option value="topRated">Top Rated First</option>
          </select>
        </div>
      </header>
      
      <main className="main-content">
        <aside className="sidebar">
          <div className="filter-group">
            <h3>Categories</h3>
            {categories.map(category => (
              <label key={category} className="checkbox-label">
                <input 
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => handleCategoryChange(category)}
                />
                <span className="custom-checkbox"></span>
                {category}
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h3>Price Range</h3>
            <div className="price-inputs">
              <div className="price-input-wrapper">
                <span className="currency">$</span>
                <input 
                  type="number"
                  min="0"
                  max="500"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                />
              </div>
              <span className="separator">-</span>
              <div className="price-input-wrapper">
                <span className="currency">$</span>
                <input 
                  type="number"
                  min="0"
                  max="500"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                />
              </div>
            </div>
            {/* Simple representation of dual-point slider track using HTML5 ranges */}
            <div className="dual-slider-container">
               <input 
                 type="range"
                 min="0"
                 max="500"
                 value={priceRange[0]}
                 onChange={(e) => {
                   const val = Math.min(Number(e.target.value), priceRange[1] - 1);
                   setPriceRange([val, priceRange[1]]);
                 }}
                 className="range-min"
               />
               <input 
                 type="range"
                 min="0"
                 max="500"
                 value={priceRange[1]}
                 onChange={(e) => {
                   const val = Math.max(Number(e.target.value), priceRange[0] + 1);
                   setPriceRange([priceRange[0], val]);
                 }}
                 className="range-max"
               />
               <div className="slider-track-highlight" style={{
                 left: `${(priceRange[0] / 500) * 100}%`,
                 right: `${100 - (priceRange[1] / 500) * 100}%`
               }}></div>
            </div>
          </div>

          <div className="filter-group">
            <h3>Minimum Rating</h3>
            <div className="rating-radio-group">
              {[5, 4, 3, 2, 1].map(rating => (
                <label key={rating} className="radio-label">
                  <input 
                    type="radio" 
                    name="min-rating"
                    value={rating}
                    checked={minRating === rating}
                    onChange={() => setMinRating(rating)}
                  />
                  <span className="custom-radio"></span>
                  <div className="stars">
                    {Array.from({length: 5}).map((_, i) => (
                      <svg key={i} className={`star ${i < rating ? 'filled' : 'empty'}`} viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>
                  <span className="rating-text">{rating} & Up</span>
                </label>
              ))}
              <label className="radio-label">
                 <input 
                    type="radio" 
                    name="min-rating"
                    value={0}
                    checked={minRating === 0}
                    onChange={() => setMinRating(0)}
                  />
                  <span className="custom-radio"></span>
                  <span className="rating-text">Any Rating</span>
              </label>
            </div>
          </div>
        </aside>

        <section className="product-grid-container">
          {filteredAndSortedProducts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </div>
              <h2>No items match your criteria.</h2>
              <p>Try adjusting your filters to find what you're looking for.</p>
              <button className="btn-reset" onClick={resetFilters}>Reset filters</button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredAndSortedProducts.map(product => (
                <div key={product.id} className="product-card">
                  <div className="card-image-wrapper">
                    <img src={product.image} alt={product.name} />
                  </div>
                  <div className="card-content">
                    <span className="product-category">{product.category}</span>
                    <h3 className="product-name">{product.name}</h3>
                    <div className="product-rating">
                      {Array.from({length: 5}).map((_, i) => (
                         <svg key={i} className={`star ${i < product.rating ? 'filled' : 'empty'}`} viewBox="0 0 24 24">
                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                          </svg>
                      ))}
                      <span className="rating-count">({Math.floor(Math.random() * 200) + 10})</span>
                    </div>
                    <div className="product-price">${product.price.toFixed(2)}</div>
                    <button className="btn-add-to-cart">Add to Cart</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
