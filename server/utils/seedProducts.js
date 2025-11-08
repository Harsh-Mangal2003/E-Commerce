export default function seedProducts(db) {
  const products = [
    { name: "Wireless Headphones", price: 79.99, image: "🎧", category: "Electronics", description: "Premium noise-cancelling wireless headphones" },
    { name: "Smart Watch", price: 199.99, image: "⌚", category: "Electronics", description: "Fitness tracking smartwatch" },
    { name: "Laptop Stand", price: 49.99, image: "💻", category: "Accessories", description: "Ergonomic aluminum laptop stand" },
    { name: "USB-C Cable", price: 12.99, image: "🔌", category: "Accessories", description: "Fast charging USB-C cable" },
    { name: "Mechanical Keyboard", price: 129.99, image: "⌨️", category: "Electronics", description: "RGB gaming keyboard" },
    { name: "Mouse Pad", price: 19.99, image: "🖱️", category: "Accessories", description: "Extended mouse pad" },
    { name: "Webcam HD", price: 89.99, image: "📷", category: "Electronics", description: "1080p webcam" },
    { name: "Phone Case", price: 24.99, image: "📱", category: "Accessories", description: "Shockproof case" },
    { name: "Bluetooth Speaker", price: 59.99, image: "🔊", category: "Electronics", description: "Waterproof speaker" },
    { name: "Power Bank", price: 39.99, image: "🔋", category: "Accessories", description: "20000mAh power bank" }
  ];

  const stmt = db.prepare(
    "INSERT INTO products (name, price, image, category, description) VALUES (?, ?, ?, ?, ?)"
  );

  products.forEach((p) => stmt.run(p.name, p.price, p.image, p.category, p.description));

  stmt.finalize();
  console.log("✅ Products seeded");
}
