import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  let text = "";

  // Dark Mode State
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  useEffect(() => {
    if (dark) {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
    } else {
      document.body.classList.remove("dark");
      document.body.classList.add("light");
    }
    localStorage.setItem("darkMode", dark);
  }, [dark]);

  function handleSearch(e) {
    if (e.key === "Enter") navigate(`/search/${text}`);
  }

  return (
    <div className="navbar">
      <h2 className="logo">YouTube</h2>

      <input
        className="search-input"
        type="text"
        placeholder="Search"
        onChange={(e) => (text = e.target.value)}
        onKeyDown={handleSearch}
      />

      <button className="dark-btn" onClick={() => setDark(!dark)}>
        {dark ? "🌙" : "☀️"}
      </button>
    </div>
  );
}
