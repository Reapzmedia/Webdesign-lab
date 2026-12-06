import http from "http";

/*
  Practice Task 1: Multi-Route Server
  Build a server with at least four routes: /, /about, /contact, and a catch-all 404.
  Each route returns a distinct plain-text message.
*/

const server = http.createServer((req, res) => {
  console.log(`[Practice 1] Request URL: ${req.url}`);

  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to Practice Task 1 Home Page!");
  } else if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("About Page: This server demonstrates multi-route HTTP handling in Node.js.");
  } else if (req.url === "/contact") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Contact Us: Reach out via email at support@example.com.");
  } else if (req.url === "/services") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Our Services: Web Development, API Design, and Consulting.");
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404: Practice Task 1 - Page not found!");
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Practice Task 1 server running at http://localhost:${PORT}`);
});
