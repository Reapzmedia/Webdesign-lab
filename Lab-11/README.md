# Lab 11: Node.js Basics — Node Runtime, npm/package.json, and a Simple HTTP Server

This folder contains complete, production-ready solutions for all Walkthrough Tasks and Practice Tasks from Lab 11.

## Project Structure

```text
Lab-11/
├── README.md
├── walkthrough/
│   ├── package.json
│   └── server.js
└── practice/
    ├── package.json
    ├── practice-1.js
    ├── practice-2.js
    └── practice-3.js
```

---

## Walkthrough Tasks

The walkthrough task builds a progressive HTTP server (`walkthrough/server.js`) covering:
1. **Task 1: Basic HTTP Server** — Starts a server on port 3000 replying with a plain text greeting.
2. **Task 2: Routing by URL** — Implements basic URL routing for `/`, `/about`, and a 404 catch-all.
3. **Task 3: Serving JSON Data** — Adds an `/api/users` route returning a hardcoded array of user objects as JSON.

### Running Walkthrough Tasks
1. Navigate to `walkthrough/`:
   ```bash
   cd walkthrough
   ```
2. Install dependencies (or ensure package.json is configured with `"type": "module"`):
   ```bash
   npm install
   ```
3. Run the server:
   ```bash
   node server.js
   ```
4. Open your browser and visit:
   - `http://localhost:3000/`
   - `http://localhost:3000/about`
   - `http://localhost:3000/api/users`
   - `http://localhost:3000/contact` (triggers 404)

---

## Practice Tasks

The practice tasks are independent server scripts inside the `practice/` directory.

### Practice Task 1: Multi-Route Server (`practice-1.js`)
- **Description**: Builds a server with at least four routes (`/`, `/about`, `/custom-route`, `/contact`, and a catch-all 404). Each returns a distinct plain-text message with appropriate status codes.
- **How to run**:
  ```bash
  cd practice
  node practice-1.js
  ```
  Visit `http://localhost:3000/`, `http://localhost:3000/about`, `http://localhost:3000/contact`, etc.

### Practice Task 2: JSON Products API (`practice-2.js`)
- **Description**: Features a hardcoded array of at least five product objects (`id`, `name`, `price`) and an `/api/products` route returning the full array as JSON with Content-Type `application/json`.
- **How to run**:
  ```bash
  cd practice
  node practice-2.js
  ```
  Visit `http://localhost:3000/api/products`.

### Practice Task 3: Single Product by ID (`practice-3.js`)
- **Description**: Extends the products server so a URL matching `/api/products/:id` (e.g., `/api/products/2`) returns that specific product as JSON, or a 404 JSON error message (`{ "error": "Product not found" }`) if the ID does not exist.
- **How to run**:
  ```bash
  cd practice
  node practice-3.js
  ```
  Visit `http://localhost:3000/api/products/1`, `http://localhost:3000/api/products/3`, or `http://localhost:3000/api/products/999` (returns JSON 404).
