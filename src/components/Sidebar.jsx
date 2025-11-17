import { Link } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <Link to="/">🏠 Home</Link>
      <Link to="/search/study">📚 Study</Link>
      <Link to="/search/coding">💻 Coding</Link>
      <Link to="/search/motivation">🔥 Motivation</Link>
    </div>
  );
}
