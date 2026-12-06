import { Routes, Route } from "react-router-dom";
import HomeUsers from "./HomeUsers";
import UserProfile from "./UserProfile";
import SearchableList from "./SearchableList";
import ProductCard from "./ProductCard";

export default function AppPractice() {
  return (
    <div>
      <header style={{ background: "#f4f4f4", padding: "15px", marginBottom: "20px" }}>
        <h1>Lab 09 Practice Tasks</h1>
      </header>
      
      <div style={{ display: "flex", gap: "30px", padding: "0 20px", flexWrap: "wrap" }}>
        <div style={{ flex: "1", minWidth: "280px" }}>
          <SearchableList />
        </div>
        <div style={{ flex: "1", minWidth: "280px" }}>
          <h3>Toggleable Details Panel</h3>
          <ProductCard 
            productName="Wireless Mouse"
            productPrice="29.99"
            description="Ergonomic wireless mouse with adjustable DPI and silent clicks."
          />
        </div>
      </div>

      <hr style={{ margin: "30px 20px" }} />

      <Routes>
        <Route path="/" element={<HomeUsers />} />
        <Route path="/users/:id" element={<UserProfile />} />
      </Routes>
    </div>
  );
}
