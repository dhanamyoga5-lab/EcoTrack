
import Navbar from "../components/Navbar";

function MainLayout({ children }) {
  return (
    <div className="app">
      <Navbar />

      <main>{children}</main>

      <footer className="main-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>🌿 BinBridge</h2>
            <p>
              Bridging Communities for a Cleaner Tomorrow.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="/">Home</a>
            <a href="/login">Login</a>
            <a href="/register">Register</a>
          </div>

          <div className="footer-about">
            <h3>Our Mission</h3>
            <p>
              Building cleaner communities through
              responsible waste management.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 BinBridge. A Cleaner Tomorrow Starts Today.
        </div>
      </footer>
    </div>
  );
}

export default MainLayout;
