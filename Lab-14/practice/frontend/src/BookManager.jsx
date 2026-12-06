import React, { useState, useEffect } from 'react';

export default function BookManager() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  
  // Edit state
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editAuthor, setEditAuthor] = useState('');

  // Loading and error states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  const fetchBooks = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/api/books`);
      if (!res.ok) throw new Error('Failed to fetch books from server');
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      setError(err.message || 'Could not connect to the backend server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [API_URL]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;

    setError(null);
    try {
      const res = await fetch(`${API_URL}/api/books`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, author }),
      });
      if (!res.ok) throw new Error('Failed to add book');
      const newBook = await res.json();
      setBooks([...books, newBook]);
      setTitle('');
      setAuthor('');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    setError(null);
    try {
      const res = await fetch(`${API_URL}/api/books/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete book');
      setBooks(books.filter((b) => b.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const startEdit = (book) => {
    setEditingId(book.id);
    setEditTitle(book.title);
    setEditAuthor(book.author);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
    setEditAuthor('');
  };

  const handleUpdate = async (id) => {
    setError(null);
    try {
      const res = await fetch(`${API_URL}/api/books/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: editTitle, author: editAuthor }),
      });
      if (!res.ok) throw new Error('Failed to update book');
      const updatedBook = await res.json();
      setBooks(books.map((b) => (b.id === id ? updatedBook : b)));
      cancelEdit();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      {error && (
        <div style={{ background: '#ffe6e6', color: '#d00', padding: '1rem', marginBottom: '1rem', borderRadius: '4px' }}>
          <strong>Error:</strong> {error} (Ensure backend is running at {API_URL})
        </div>
      )}

      <h2>Add New Book</h2>
      <form onSubmit={handleAdd} style={{ marginBottom: '2rem' }}>
        <input
          type="text"
          placeholder="Title"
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
      </form>

      <h2>Book Inventory</h2>
      {loading && <p>Loading books...</p>}
      
      {!loading && books.length === 0 && !error && <p>No books found in database.</p>}

      <ul>
        {books.map((book) => (
          <li key={book.id} style={{ marginBottom: '0.75rem', padding: '0.5rem', background: '#f9f9f9', border: '1px solid #ddd', borderRadius: '4px', maxWidth: '600px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {editingId === book.id ? (
              <div style={{ display: 'flex', gap: '0.5rem', flex: 1, marginRight: '1rem' }}>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  style={{ padding: '0.3rem', flex: 1 }}
                />
                <input
                  type="text"
                  value={editAuthor}
                  onChange={(e) => setEditAuthor(e.target.value)}
                  style={{ padding: '0.3rem', flex: 1 }}
                />
              </div>
            ) : (
              <div>
                <strong>{book.title}</strong> by {book.author}
              </div>
            )}

            <div>
              {editingId === book.id ? (
                <>
                  <button onClick={() => handleUpdate(book.id)} style={{ marginRight: '0.5rem', background: '#28a745', color: 'white', border: 'none', padding: '0.3rem 0.6rem', borderRadius: '3px' }}>Save</button>
                  <button onClick={cancelEdit} style={{ background: '#6c757d', color: 'white', border: 'none', padding: '0.3rem 0.6rem', borderRadius: '3px' }}>Cancel</button>
                </>
              ) : (
                <>
                  <button onClick={() => startEdit(book)} style={{ marginRight: '0.5rem', background: '#ffc107', border: 'none', padding: '0.3rem 0.6rem', borderRadius: '3px', cursor: 'pointer' }}>Edit</button>
                  <button onClick={() => handleDelete(book.id)} style={{ background: '#dc3545', color: 'white', border: 'none', padding: '0.3rem 0.6rem', borderRadius: '3px', cursor: 'pointer' }}>Delete</button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
