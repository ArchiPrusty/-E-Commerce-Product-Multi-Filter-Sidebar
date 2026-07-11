export const productsData = [
  { id: 1, name: "Sony WH-1000XM5 Wireless Headphones", category: "Electronics", price: 348, rating: 5, image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&q=80" },
  { id: 2, name: "Daniel Wellington Minimalist Watch", category: "Accessories", price: 189, rating: 4, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80" },
  { id: 3, name: "Nike Air Zoom Pegasus 39", category: "Footwear", price: 130, rating: 4, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80" },
  { id: 4, name: "GoPro HERO11 Black Mini", category: "Electronics", price: 299, rating: 5, image: "https://images.unsplash.com/photo-1564466809058-bf4114d55352?w=600&q=80" },
  { id: 5, name: "Everlane Organic Cotton Crew", category: "Apparel", price: 30, rating: 3, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80" },
  { id: 6, name: "Levi's Vintage Trucker Jacket", category: "Apparel", price: 98, rating: 4, image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&q=80" },
  { id: 7, name: "Fitbit Charge 5 Fitness Tracker", category: "Electronics", price: 149, rating: 4, image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&q=80" },
  { id: 8, name: "Ray-Ban Classic Wayfarer", category: "Accessories", price: 163, rating: 4, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80" },
  { id: 9, name: "Salomon Quest 4 Gore-Tex", category: "Footwear", price: 230, rating: 5, image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=600&q=80" },
  { id: 10, name: "Keychron K2 Mechanical Keyboard", category: "Electronics", price: 99, rating: 5, image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=600&q=80" },
  { id: 11, name: "Vans Old Skool Classic", category: "Footwear", price: 70, rating: 4, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b7ae77?w=600&q=80" },
  { id: 12, name: "Burberry Heritage Trench Coat", category: "Apparel", price: 450, rating: 5, image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80" },
  { id: 13, name: "Dyson V15 Detect Vacuum", category: "Home & Kitchen", price: 499, rating: 5, image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=600&q=80" },
  { id: 14, name: "YETI Rambler 20 oz Tumbler", category: "Home & Kitchen", price: 35, rating: 4, image: "https://images.unsplash.com/photo-1614260904051-7b70742d4a7c?w=600&q=80" },
  { id: 15, name: "Nespresso VertuoPlus Coffee Maker", category: "Home & Kitchen", price: 159, rating: 4, image: "https://images.unsplash.com/photo-1517502474497-28eb6c33c2e1?w=600&q=80" },
  { id: 16, name: "Le Creuset Dutch Oven", category: "Home & Kitchen", price: 370, rating: 5, image: "https://images.unsplash.com/photo-1584990347449-a3b04c81ebbb?w=600&q=80" },
  { id: 17, name: "La Mer Crème de la Mer", category: "Health & Beauty", price: 380, rating: 5, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80" },
  { id: 18, name: "Dior Sauvage Eau de Parfum", category: "Health & Beauty", price: 130, rating: 4, image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80" },
  { id: 19, name: "Olaplex No. 7 Bonding Oil", category: "Health & Beauty", price: 30, rating: 4, image: "https://images.unsplash.com/photo-1608248593842-80862024b434?w=600&q=80" },
  { id: 20, name: "Apple iPad Pro 11-inch", category: "Electronics", price: 499, rating: 5, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80" },
  { id: 21, name: "Patagonia Nano Puff Jacket", category: "Apparel", price: 229, rating: 5, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80" },
  { id: 22, name: "Herschel Little America Backpack", category: "Accessories", price: 109, rating: 4, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80" },
  { id: 23, name: "Logitech MX Master 3S Mouse", category: "Electronics", price: 99, rating: 5, image: "https://images.unsplash.com/photo-1615663245857-ac1eeb536fcb?w=600&q=80" },
  { id: 24, name: "Hydro Flask Standard Mouth", category: "Accessories", price: 34, rating: 4, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80" }
];

export const categories = [...new Set(productsData.map(p => p.category))];
export const maxProductPrice = Math.max(...productsData.map(p => p.price));
export const minProductPrice = Math.min(...productsData.map(p => p.price));
