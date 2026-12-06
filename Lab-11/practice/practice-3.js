import http from "http";

/*
  Practice Task 3: Single Product by ID
  Extend the products server so a URL like /api/products/2 returns just that one product as JSON,
  or a 404 JSON error message if no product with that id exists.
*/

const products = [
  { id: 1, name: "Wireless Mouse", price: 29.99 },
  { id: 2, name: "Mechanical Keyboard", price: 89.99 },
  { id: 3, name: "27-inch Monitor", price: 299.99 },
  { id: 4, name: "USB-C Hub", price: 19.99 },
  { id: 5, name: "Ergonomic Office Chair", price: 199.99 }
];

const server = http.createServer((req, res) => {
  console.log(`[Practice 3] Request URL: ${req.url}`);

  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Products API Home. Try /api/products or /api/products/:id");
  } else if (req.url === "/api/products") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(products, null, 2));
  } else if (req.url.startsWith("/api/products/")) {
    // Split URL segments e.g. ["", "api", "products", "2"]
    const parts = req.url.split("/");
    const idParam = parts[3];
    const productId = parseInt(idParam, 10);

    if (isNaN(productId)) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Invalid product ID format" }));
      return;
    }

    const product = products.find((p) => p.id === productId);

    if (product) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(product, null, 2));
    } else {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Product not found" }));
    }
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Endpoint not found" }));
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Practice Task 3 server running at http://localhost:${PORT}`);
});
