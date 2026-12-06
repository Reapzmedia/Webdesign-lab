import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

let books = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin" },
  { id: 2, title: "The Pragmatic Programmer", author: "Andrew Hunt" }
];
let nextId = 3;

app.get("/api/books", (req, res) => {
  res.json(books);
});

app.get("/api/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  res.json(book);
});

app.post("/api/books", (req, res) => {
  const newBook = {
    id: nextId++,
    title: req.body.title,
    author: req.body.author
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

app.put("/api/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  book.title = req.body.title;
  book.author = req.body.author;
  res.json(book);
});

app.delete("/api/books/:id", (req, res) => {
  const existing = books.find((b) => b.id === Number(req.params.id));
  if (!existing) {
    return res.status(404).json({ error: "Book not found" });
  }
  books = books.filter((b) => b.id !== Number(req.params.id));
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
