import { useState } from "react";

export default function ProductSearch() {
  const [searchText, setSearchText] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);

  async function handleSearchChange(event) {
    const nextText = event.target.value;
    setSearchText(nextText);

    if (nextText.trim() === "") {
      setResults([]);
      setError(null);
      return;
    }

    try {
      setError(null);
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/photos?title=${encodeURIComponent(nextText)}`
      );
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }
      const data = await response.json();
      setResults(data.slice(0, 10));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <label htmlFor="photo-search" style={{ display: "block", marginBottom: "0.5rem" }}>
        Search photo by exact title:
      </label>
      <input
        id="photo-search"
        type="text"
        value={searchText}
        onChange={handleSearchChange}
        placeholder="e.g. accusamus beatae ad facilis cum similique qui sunt"
        style={{ width: "100%", padding: "0.5rem", marginBottom: "1rem" }}
      />

      {error && <p style={{ color: "crimson" }}>Error: {error}</p>}

      <ul>
        {results.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </div>
  );
}
