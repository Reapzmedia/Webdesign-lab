# Lab 13: SQL & Sequelize — SQL CRUD Operations and Connecting Express to SQL Using Sequelize

This folder contains complete solutions for all Walkthrough Tasks and Practice Tasks in Lab 13 using Express, Sequelize, and SQLite with ES Modules (`"type": "module"`).

## Folder Structure

- `walkthrough/task-1/` — **Walkthrough Task 1**: Connects Express to SQLite via Sequelize, defines the `Book` model (`title`, `author`), syncs the database, and implements `GET /api/books` and `POST /api/books`.
- `walkthrough/task-2/` — **Walkthrough Task 2**: Extends Task 1 with `PUT /api/books/:id` and `DELETE /api/books/:id` (plus `GET /api/books/:id`) using `findByPk`, `save`, and `destroy`.
- `practice/task-1/` — **Practice Task 1**: Defines the `Product` model (`name`, `price`) and implements a full CRUD API (`/api/products`) with `findAll`, `findByPk`, `create`, `save`, and `destroy`.
- `practice/task-2/` — **Practice Task 2**: Adds `minPrice` query filtering (`GET /api/products?minPrice=100`) using Sequelize's `Op.gte` while still returning all products when `minPrice` is omitted.
- `practice/task-3/` — **Practice Task 3**: Adds a `Category` model (`name`), adds `categoryId` with associations to `Product`, provides category endpoints (`/api/categories`), and implements `GET /api/categories/:id/products`.

## How to Run Any Task

1. Navigate to the desired task directory, for example:
   ```bash
   cd walkthrough/task-1
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. (Optional) Copy `.env.example` to `.env` if you want to customize `PORT` or `DB_STORAGE`.
4. Start the server:
   ```bash
   npm start
   ```
5. The server runs on `http://localhost:3000` by default and automatically creates `database.sqlite` via `sequelize.sync()`.
