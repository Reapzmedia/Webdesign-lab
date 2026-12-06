import express from "express";
import sequelize from "./db.js";
import Book from "./models/Book.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/api/books", async (req, res) => {
  try {
    const books = await Book.findAll();
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/books", async (req, res) => {
  try {
    const { title, author } = req.body;
    if (!title || !author) {
      return res.status(400).json({ error: "title and author are required" });
    }
    const book = await Book.create({ title, author });
    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

sequelize
  .sync()
  .then(() => {
    console.log("Database synced.");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to sync database:", error);
  });
