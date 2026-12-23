
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";

import API from "../services/api";
import AuthContext from "../context/AuthContext";
import MainLayout from "../layouts/MainLayout";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validate email and password
    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await API.post("/users/login", {
        email: email.trim(),
        password,
      });

      const { token, user } = response.data;

      // Save login details
      login(user, token);

      // Redirect based on user role
      if (user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/citizen/dashboard");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <section className="auth-section">
        <div className="auth-card">
          <div className="auth-icon">🌿</div>

          <h1>Welcome Back!</h1>

          <p className="auth-subtitle">
            Login to your EcoTrack account
          </p>

          <form onSubmit={handleSubmit}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && (
              <p className="error-message">{error}</p>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account?{" "}
            <Link to="/register">Create an account</Link>
          </p>

          <p className="auth-tagline">
            Bridging Communities for a Cleaner Tomorrow.
          </p>
        </div>
      </section>
    </MainLayout>
  );
}

export default Login;
