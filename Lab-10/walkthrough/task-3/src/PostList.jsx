import { useState, useEffect } from "react";

export default function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [detailError, setDetailError] = useState(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }
        const data = await response.json();
        setPosts(data.slice(0, 5));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  async function loadPostDetail(id) {
    try {
      setDetailError(null);
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }
      const data = await response.json();
      setSelectedPost(data);
    } catch (err) {
      setDetailError(err.message);
    }
  }

  if (loading) {
    return <p>Loading posts...</p>;
  }

  if (error) {
    return <p style={{ color: "crimson" }}>Error: {error}</p>;
  }

  return (
    <div>
      <h2>Posts (Click a title to view details)</h2>
      <ul>
        {posts.map((post) => (
          <li
            key={post.id}
            onClick={() => loadPostDetail(post.id)}
            style={{ cursor: "pointer", marginBottom: "0.5rem", color: "#0b57d0", textDecoration: "underline" }}
          >
            {post.title}
          </li>
        ))}
      </ul>

      {detailError && <p style={{ color: "crimson" }}>Detail error: {detailError}</p>}

      {selectedPost && (
        <section style={{ marginTop: "1.5rem", padding: "1rem", border: "1px solid #ccc", borderRadius: "6px" }}>
          <h3>{selectedPost.title}</h3>
          <p>{selectedPost.body}</p>
        </section>
      )}
    </div>
  );
}
