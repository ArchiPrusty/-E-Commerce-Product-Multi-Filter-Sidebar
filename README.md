# MarketHub - High-Traffic Marketplace Interface

A blazing-fast, modern React frontend interface for a high-traffic marketplace store. Built with Vite and highly refined Vanilla CSS, this project demonstrates advanced state management, complex combinatorial filtering, and a meticulously crafted, eye-friendly dark mode aesthetic.

## 🚀 Features

- **Combinatorial Intersect Filtering**: Sift through an extensive product inventory instantly. Items are securely filtered against three simultaneous criteria without the need for a manual "Submit" button.
- **Custom Dual-Point Slider**: A zero-dependency, fully custom dual-point price range slider built natively with HTML5 and CSS.
- **Dynamic Sorting Pipeline**: The React `useMemo` pipeline efficiently filters the core dataset *first*, and then immediately arranges the visual presentation order based on user sorting preferences (Recommended, Price Low to High, Top Rated).
- **Eye-Friendly Dark Mode**: A premium UI designed specifically to reduce eye-strain. Features a soothing "Soft Slate" base (`#0f1115`), elegant off-white text to prevent halation, soft diffused borders, and the highly legible "Plus Jakarta Sans" typeface.
- **Graceful Empty States**: Intuitive fallback UI when filter combinations yield zero results, featuring a quick-reset action.

## 🛠️ Technology Stack

- **Core**: React 18, JavaScript (ES6+)
- **Build Tool**: Vite (Lightning-fast HMR and optimized builds)
- **Styling**: Vanilla CSS (Zero external UI libraries or dependencies)
- **Typography**: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)

## 📦 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation & Setup

1. **Navigate to the project directory:**
   ```bash
   cd "E-commerce Product"
   ```

2. **Install the dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **View the app:** 
   Open your browser and navigate to `http://localhost:5173` (or the port provided in your terminal).

## 📂 Project Structure

```text
E-commerce Product/
├── src/
│   ├── components/      # Reusable React components (if extracted)
│   ├── data/
│   │   └── products.js  # 24-item rich mock dataset with high-quality imagery
│   ├── App.jsx          # Core application logic, state, and pipeline
│   ├── index.css        # Premium dark mode design system & variables
│   └── main.jsx         # React application entry point
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
└── package.json         # Project metadata and dependencies
```

## 🧠 Core Logic Highlight

The filtering pipeline leverages React's `useMemo` hook to ensure maximum performance during complex combinatorial filtering:

```javascript
const filteredAndSortedProducts = useMemo(() => {
  // 1. Pipeline filters the original dataset
  const filtered = productsData.filter(product => {
    const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category);
    const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
    const ratingMatch = product.rating >= minRating;
    return categoryMatch && priceMatch && ratingMatch;
  });

  // 2. Arranges visual presentation instantly based on sort state
  return filtered.sort((a, b) => {
    if (sortBy === 'priceLowToHigh') return a.price - b.price;
    if (sortBy === 'topRated') return b.rating - a.rating;
    return 0;
  });
}, [selectedCategories, priceRange, minRating, sortBy]);
```
