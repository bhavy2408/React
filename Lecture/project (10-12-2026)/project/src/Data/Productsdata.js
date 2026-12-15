const productData = [
  ["One Life Graphic T-Shirt", "T-Shirts", 260, 300, 40, 4.5],
  ["Classic White T-Shirt", "T-Shirts", 180, 220, 18, 4.2],
  ["Oversized Black T-Shirt", "T-Shirts", 350, 400, 13, 4.6],
  ["Summer Printed T-Shirt", "T-Shirts", 290, 350, 17, 4.3],
  ["Premium Cotton T-Shirt", "T-Shirts", 450, 500, 10, 4.8],
  ["Casual Polo T-Shirt", "T-Shirts", 550, 650, 15, 4.4],
  ["Vintage Graphic T-Shirt", "T-Shirts", 320, 380, 16, 4.5],
  ["Minimal Beige T-Shirt", "T-Shirts", 280, 330, 15, 4.1],
  ["Streetwear T-Shirt", "T-Shirts", 420, 500, 16, 4.7],
  ["Essential Navy T-Shirt", "T-Shirts", 240, 290, 17, 4.3],

  ["Slim Fit Denim Jeans", "Jeans", 899, 1100, 18, 4.5],
  ["Classic Blue Jeans", "Jeans", 999, 1200, 17, 4.6],
  ["Black Skinny Jeans", "Jeans", 850, 1000, 15, 4.2],
  ["Relaxed Fit Jeans", "Jeans", 1100, 1300, 15, 4.7],
  ["Vintage Wash Jeans", "Jeans", 1250, 1500, 17, 4.8],
  ["Straight Leg Jeans", "Jeans", 950, 1150, 17, 4.4],
  ["Baggy Denim Jeans", "Jeans", 1050, 1250, 16, 4.5],
  ["Dark Blue Denim", "Jeans", 890, 1050, 15, 4.3],

  ["Casual Summer Shirt", "Shirts", 650, 800, 19, 4.4],
  ["Formal White Shirt", "Shirts", 750, 900, 17, 4.6],
  ["Linen Casual Shirt", "Shirts", 850, 1000, 15, 4.7],
  ["Checked Flannel Shirt", "Shirts", 700, 850, 18, 4.3],
  ["Oxford Blue Shirt", "Shirts", 950, 1100, 14, 4.8],
  ["Striped Cotton Shirt", "Shirts", 680, 800, 15, 4.2],
  ["Oversized Casual Shirt", "Shirts", 799, 950, 16, 4.5],

  ["Classic Black Hoodie", "Hoodies", 1200, 1500, 20, 4.7],
  ["Oversized Grey Hoodie", "Hoodies", 1350, 1600, 16, 4.6],
  ["Graphic Print Hoodie", "Hoodies", 1100, 1300, 15, 4.4],
  ["Winter Fleece Hoodie", "Hoodies", 1450, 1700, 15, 4.8],
  ["Minimal White Hoodie", "Hoodies", 1250, 1450, 14, 4.5],

  ["Casual Cargo Pants", "Pants", 950, 1150, 17, 4.5],
  ["Slim Fit Chinos", "Pants", 850, 1000, 15, 4.4],
  ["Relaxed Jogger Pants", "Pants", 750, 900, 17, 4.3],
  ["Formal Black Trousers", "Pants", 1050, 1250, 16, 4.7],
  ["Cotton Track Pants", "Pants", 699, 850, 18, 4.2],

  ["Running Sports Shoes", "Shoes", 1800, 2200, 18, 4.6],
  ["Classic White Sneakers", "Shoes", 2200, 2600, 15, 4.8],
  ["Casual Black Sneakers", "Shoes", 1950, 2300, 15, 4.5],
  ["Leather Formal Shoes", "Shoes", 2500, 3000, 17, 4.7],
  ["Streetwear High Tops", "Shoes", 2300, 2800, 18, 4.6],

  ["Classic Baseball Cap", "Accessories", 350, 450, 22, 4.2],
  ["Minimalist Wrist Watch", "Accessories", 1500, 1800, 17, 4.7],
  ["Leather Wallet", "Accessories", 550, 700, 21, 4.5],
  ["Black Sunglasses", "Accessories", 650, 800, 19, 4.4],
  ["Premium Leather Belt", "Accessories", 499, 600, 17, 4.3],
  ["Canvas Backpack", "Accessories", 1200, 1450, 17, 4.6],

  ["Floral Summer Dress", "Dresses", 1250, 1500, 17, 4.7],
  ["Elegant Black Dress", "Dresses", 1800, 2100, 14, 4.8],
  ["Casual Midi Dress", "Dresses", 1450, 1700, 15, 4.5],
  ["Printed Maxi Dress", "Dresses", 1600, 1900, 16, 4.6],
  ["Summer Mini Dress", "Dresses", 1100, 1350, 19, 4.4],
];

// Convert records into complete product objects
const products = productData.map((item, index) => ({
  id: index + 1,
  name: item[0],
  category: item[1],
  price: item[2],
  oldPrice: item[3],
  discount: item[4],
  rating: item[5],
  reviews: Math.floor(50 + Math.random() * 450),

  description: `Discover the ${item[0]}. Made for everyday comfort and modern style. A perfect addition to your wardrobe.`,

  image: `https://placehold.co/600x700?text=Product+${index + 1}`,

  images: [
    `https://placehold.co/600x700?text=Product+${index + 1}`,
    `https://placehold.co/600x700?text=Front+View`,
    `https://placehold.co/600x700?text=Back+View`,
  ],

  colors: ["Black", "White", "Olive", "Navy"],

  sizes: ["Small", "Medium", "Large", "X-Large"],
}));

export default products;
