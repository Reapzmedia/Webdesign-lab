import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

let products = [
  { id: 1, name: "Wireless Mouse", price: 45 },
  { id: 2, name: "Mechanical Keyboard", price: 120 },
  { id: 3, name: "USB-C Monitor", price: 280 }
];
let nextId = 4;

// GET all products
app.get("/api/products", (req, res) => {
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

// POST create a new product
app.post("/api/products", (req, res) => {
  const newProduct = {
    id: nextId++,
    name: req.body.name,
    price: req.body.price
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT update an existing product
app.put("/api/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  product.name = req.body.name;
  product.price = req.body.price;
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
