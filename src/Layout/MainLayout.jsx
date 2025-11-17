import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "./Layout.css";

export default function MainLayout({ children }) {
  return (
    <div className="layout">
      <Navbar />
      <div className="layout-body">
        <Sidebar />
        <div className="page-content">
          {children}
        </div>
      </div>
    </div>
  );
}
