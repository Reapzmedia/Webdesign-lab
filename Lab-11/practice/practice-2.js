import http from "http";

/*
  Practice Task 2: JSON Products API
  Build a server with a hardcoded array of at least five product objects (id, name, price).
  Add an /api/products route that returns the whole array as JSON.
*/

const products = [
  { id: 1, name: "Wireless Mouse", price: 29.99 },
  { id: 2, name: "Mechanical Keyboard", price: 89.99 },
  { id: 3, name: "27-inch Monitor", price: 299.99 },
  { id: 4, name: "USB-C Hub", price: 19.99 },
  { id: 5, name: "Ergonomic Office Chair", price: 199.99 }
];

const server = http.createServer((req, res) => {
  console.log(`[Practice 2] Request URL: ${req.url}`);

  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Products API Home. Visit /api/products to view all products.");
  } else if (req.url === "/api/products") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(products, null, 2));
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Route not found" }));
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Practice Task 2 server running at http://localhost:${PORT}`);
});
