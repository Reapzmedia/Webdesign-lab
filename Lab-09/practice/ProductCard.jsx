import { useState } from "react";

export default function ProductCard({ productName, productPrice, description }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "8px", maxWidth: "300px", fontFamily: "sans-serif" }}>
      <h4>{productName}</h4>
      <p>Price: ${productPrice}</p>
      <button onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? "Hide details" : "Show details"}
      </button>
      {showDetails && (
        <p style={{ marginTop: "10px", color: "#555" }}>
          {description}
        </p>
      )}
    </div>
  );
}
