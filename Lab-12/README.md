# Lab 12: Express.js REST API — Server Setup, Routing, and Basic CRUD Routes

This folder contains all solved Walkthrough Tasks and Practice Tasks for Lab 12.

## Prerequisites

- Node.js (v18+ recommended)
- npm

## Folder Structure

- `walkthrough/task-1/` — Walkthrough Task 1: GET Routes and Route Parameters (`/api/books` and `/api/books/:id`)
- `walkthrough/task-2/` — Walkthrough Task 2: Completing CRUD (`GET`, `POST`, `PUT`, `DELETE` for `/api/books`)
- `practice/task-1/` — Practice Task 1: Products CRUD API (`/api/products`)
- `practice/task-2/` — Practice Task 2: Products CRUD API with Input Validation (`400` Bad Request on missing `name` or `price`)
- `practice/task-3/` — Practice Task 3: Products CRUD API with Input Validation and `minPrice` Query Filtering (`GET /api/products?minPrice=100`)

## How to Run Any Task

1. Navigate into the desired task directory, for example:
   ```bash
   cd walkthrough/task-1
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Test endpoints at `http://localhost:3000` using a browser (for `GET`), `curl`, or Postman.
