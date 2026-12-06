import { useState } from "react";

export default function NewPostForm() {
  const [title, setTitle] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [createdId, setCreatedId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setSubmitted(false);
    setError(null);

    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const data = await response.json();
      setCreatedId(data.id);
      setSubmitted(true);
      setTitle("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="post-title" style={{ display: "block", marginBottom: "0.5rem" }}>
          Post Title:
        </label>
        <input
          id="post-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="Enter a post title"
          style={{ width: "100%", padding: "0.5rem", marginBottom: "0.75rem" }}
        />
        <button type="submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit"}
        </button>
      </form>

      {error && <p style={{ color: "crimson", marginTop: "1rem" }}>Error: {error}</p>}

      {submitted && (
        <p style={{ color: "green", marginTop: "1rem" }}>
          Post created successfully! Returned post id: {createdId}
        </p>
      )}
    </div>
  );
}
