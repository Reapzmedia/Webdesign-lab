import React, { useState, useEffect } from 'react';

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  useEffect(() => {
    fetch(`${API_URL}/api/books`)
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((err) => console.error('Failed to fetch books:', err));
  }, [API_URL]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!title.trim() || !author.trim()) return;

    try {
      const response = await fetch(`${API_URL}/api/books`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, author }),
      });

      if (response.ok) {
        const newBook = await response.json();
        setBooks([...books, newBook]);
        setTitle('');
        setAuthor('');
      }
    } catch (err) {
      console.error('Failed to add book:', err);
    }
  };

  return (
    <div>
      <h2>Add a New Book</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
        <div style={{ marginBottom: '0.5rem' }}>
          <input
            type="text"
            placeholder="Book Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ padding: '0.5rem', marginRight: '0.5rem', width: '200px' }}
          />
          <input
            type="text"
            placeholder="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            style={{ padding: '0.5rem', marginRight: '0.5rem', width: '200px' }}
          />
          <button type="submit" style={{ padding: '0.5rem 1rem' }}>Add Book</button>
        </div>
      </form>

      <h2>Book List</h2>
      {books.length === 0 ? (
        <p>No books available.</p>
      ) : (
        <ul>
          {books.map((book) => (
            <li key={book.id || book._id} style={{ marginBottom: '0.5rem' }}>
              <strong>{book.title}</strong> by {book.author}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
