import http from "http";

// Hardcoded array of users for Task 3
const users = [
  { id: 1, name: "Alice Smith" },
  { id: 2, name: "Bob Jones" },
  { id: 3, name: "Charlie Brown" }
];

const server = http.createServer((req, res) => {
  console.log(`Received request for: ${req.url}`);

  // Task 2 & Task 3: Routing by URL
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello from my Node server! Welcome to the Home Page.");
  } else if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("About Us: We are learning Node.js basics.");
  } else if (req.url === "/api/users") {
    // Task 3: Serving JSON Data
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(users));
  } else {
    // 404 Catch-all
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Page not found");
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
