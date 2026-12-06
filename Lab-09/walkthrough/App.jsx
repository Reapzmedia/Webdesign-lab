import { Routes, Route } from "react-router-dom";
import NavBar from "./NavBar";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Clock from "./Clock";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Lab 09 Walkthrough Application</h1>
      <Clock />
      <hr style={{ margin: "20px 0" }} />
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}
