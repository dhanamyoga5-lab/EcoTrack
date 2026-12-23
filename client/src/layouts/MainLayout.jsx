
import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";
import Navbar from "../components/Navbar";

function MainLayout({ children }) {
  return (
    <div className="app">
      <Navbar />

      <main>{children}</main>

      <footer className="main-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>
              <Leaf size={22} /> EcoTrack
            </h2>
            <p>Track Waste, Protect Nature.</p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </div>

          <div className="footer-about">
            <h3>Our Mission</h3>
            <p>
              Building cleaner communities through
              smart and responsible waste management.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 EcoTrack. Track Waste, Protect Nature.
        </div>
      </footer>
    </div>
  );
}

export default MainLayout;
