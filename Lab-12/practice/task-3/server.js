import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

let products = [
  { id: 1, name: "Wireless Mouse", price: 45 },
  { id: 2, name: "Mechanical Keyboard", price: 120 },
  { id: 3, name: "USB-C Monitor", price: 280 },
  { id: 4, name: "Laptop Stand", price: 100 }
];
let nextId = 5;

// GET all products (optionally filtered by ?minPrice=...)
app.get("/api/products", (req, res) => {
  if (req.query.minPrice !== undefined) {
    const minPrice = Number(req.query.minPrice);
    if (Number.isNaN(minPrice)) {
      return res.status(400).json({ error: "minPrice must be a valid number" });
    }
    const filteredProducts = products.filter((p) => p.price >= minPrice);
    return res.status(200).json(filteredProducts);
  }
  res.status(200).json(products);
});

// GET single product by id
app.get("/api/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.status(200).json(product);
});

// POST create a new product with input validation
app.post("/api/products", (req, res) => {
  const { name, price } = req.body || {};
  if (name === undefined || name === null || String(name).trim() === "" || price === undefined || price === null || price === "") {
    return res.status(400).json({ error: "Both name and price are required" });
  }

  const newProduct = {
    id: nextId++,
    name: String(name).trim(),
    price: Number(price)
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT update an existing product with input validation
app.put("/api/products/:id", (req, res) => {
  const { name, price } = req.body || {};
  if (name === undefined || name === null || String(name).trim() === "" || price === undefined || price === null || price === "") {
    return res.status(400).json({ error: "Both name and price are required" });
  }

  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  product.name = String(name).trim();
  product.price = Number(price);
  res.status(200).json(product);
});

// DELETE remove a product
app.delete("/api/products/:id", (req, res) => {
  const exists = products.some((p) => p.id === Number(req.params.id));
  if (!exists) {
    return res.status(404).json({ error: "Product not found" });
  }
  products = products.filter((p) => p.id !== Number(req.params.id));
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
