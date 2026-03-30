const products = [
  {
    id: 1,
    name: "Midnight Essential T-Shirt",
    price: 550,
    category: "Fashion",
    image: "img/31fKPJ5M9xL._AC_SY1000_.jpg",
    description: "Premium cotton t-shirt with a modern fit. Perfect for everyday luxury."
  },
  {
    id: 2,
    name: "Arctic Storm Hoodie",
    price: 1250,
    category: "Outerwear",
    image: "img/ygGmrELGxZJRtf8SYRzLwjFWWBFkUrjfWoBwOETk.webp",
    description: "Ultra-soft fleece hoodie designed for comfort and style in cold weather."
  },
  {
    id: 3,
    name: "Stealth Tech Jacket",
    price: 2400,
    category: "Outerwear",
    image: "img/xRvqBcG.png",
    description: "Water-resistant techwear jacket with multi-pocket design and sleek finish."
  },
  {
    id: 4,
    name: "Urban Core Jeans",
    price: 850,
    category: "Fashion",
    image: "img/3.jpeg",
    description: "Classic slim-fit denim jeans with distressed details and high durability."
  },
  {
    id: 5,
    name: "Graphic Drop Hoodie",
    price: 1100,
    category: "Fashion",
    image: "img/Custom-Men-S-Fashion-Casual-Print-Graphic-Drop-Shoulder-Long-Sleeve-Hoodie.webp",
    description: "Modern drop-shoulder hoodie with high-quality graphic prints."
  },
  {
    id: 6,
    name: "Devo Signature T-Shirt",
    price: 450,
    category: "Fashion",
    image: "img/F15511s2.webp",
    description: "The classic Devo signature tee. Breathable, durable, and stylish."
  }
];

// Helper functions for products
function getProductById(id) {
  return products.find(p => p.id === parseInt(id));
}

function getRelatedProducts(productId, limit = 4) {
  const currentProduct = getProductById(productId);
  return products
    .filter(p => p.id !== productId && p.category === currentProduct.category)
    .slice(0, limit);
}
