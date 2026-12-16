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

// Unsplash product photography grouped by the type of item.
const categoryImages = {
  "T-Shirts": [
    "photo-1521572163474-6864f9cf17ab",
    "photo-1503342217505-b0a15ec3261c",
    "photo-1562157873-818bc0726f68",
    "photo-1583743814966-8936f5b7be1a",
    "photo-1627225924765-552d49cf47ad",
  ],
  Jeans: [
    "photo-1542272604-787c3835535d",
    "photo-1541099649105-f69ad21f3246",
    "photo-1475178626620-a4d074967452",
    "photo-1511196044526-5cb3bcb7071b",
  ],
  Shirts: [
    "photo-1596755094514-f87e34085b2c",
    "photo-1602810318383-e386cc2a3ccf",
    "photo-1598033129183-c4f50c736f10",
    "photo-1603252109303-2751441dd157",
  ],
  Hoodies: [
    "photo-1556821840-3a63f95609a7",
    "photo-1578681994506-b8f463449011",
    "photo-1556821840-3a63f95609a7",
  ],
  Pants: [
    "photo-1473966968600-fa801b869a1a",
    "photo-1517438476312-10d79c077509",
    "photo-1506629082955-511b1aa562c8",
  ],
  Shoes: [
    "photo-1542291026-7eec264c27ff",
    "photo-1460353581641-37baddab0fa2",
    "photo-1495555961986-6d4c1ecb7be3",
    "photo-1549298916-b41d501d3772",
  ],
  Accessories: [
    "photo-1553062407-98eeb64c6a62",
    "photo-1523275335684-37898b6baf30",
    "photo-1627123424574-724758594e93",
    "photo-1511499767150-a48a237f0083",
  ],
  Dresses: [
    "photo-1595777457583-95e059d581b8",
    "photo-1566206091558-7f218b696731",
    "photo-1596783074918-c84cb06531ca",
    "photo-1612336307429-8a898d10e223",
  ],
}

const imageUrl = photo =>
  `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=700&q=80`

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

  image: imageUrl(
    categoryImages[item[1]][
      productData.slice(0, index).filter(previous => previous[1] === item[1]).length % categoryImages[item[1]].length
    ],
  ),

  images: [
    imageUrl(categoryImages[item[1]][index % categoryImages[item[1]].length]),
    imageUrl(categoryImages[item[1]][(index + 1) % categoryImages[item[1]].length]),
    imageUrl(categoryImages[item[1]][(index + 2) % categoryImages[item[1]].length]),
  ],

  colors: ["Black", "White", "Olive", "Navy"],

  sizes: ["Small", "Medium", "Large", "X-Large"],
}));

export default products;
