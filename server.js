const express = require("express");
const app = express();
const PORT = 3000;

//midleware
app.use(express.json());

let books = [
  { id: 1, title: "1984", author: "George Orwell" },
  { id: 2, title: "The ALchemist", author: "Paulo Coelho" },
];

// GET all books
app.get("/books", (req, res) => {
  res.json(books);
});

//Post a new book
app.post("/books", (req, res) => {
  const { title, author } = req.body;
  const newBook = {
    id: books.length + 1,
    title,
    author,
  };
  books.push(newBook);
  return res.status(201).json(newBook);
});

// PUT update book

app.put("/books/:id", (req, res) => {
  const bookId = parseInt(req.params.id);
  const { title, author } = req.body;
  const book = books.find((b) => b.id === bookId);

  //if not found
  if (!book) res.status(404).json({ message: "Book not found" });

  book.title = title;
  book.author = author;
  return res.json(book);
});

// DELETE book
app.delete("/books/:id", (req, res) => {
  const bookId = parseInt(req.params.id);
  const index = books.findIndex((b) => b.id === bookId);

  if (index === -1) return res.status(404).json({ message: "Book not found" });

  books.splice(index, 1);
  return res.json({ message: "Book deleted successfully" });
});

//start server
app.listen(PORT, () => {
  console.log(`server is running on http://localhost:${PORT}`);
});
