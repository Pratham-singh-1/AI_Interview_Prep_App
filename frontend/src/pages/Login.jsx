import { useState } from "react";
import { login } from "../services/api";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "./Auth.css"; // adjust the path if needed

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await login(form);

      localStorage.setItem("token", res.data.token);

      alert("Login successful");

      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-panel-left">
        <div className="auth-card">
          <h2 className="auth-title">Welcome back</h2>
          <p className="auth-subtitle">
            Sign in to continue your AI interview prep.
          </p>
  
          <form className="auth-form" onSubmit={handleSubmit}>
            <div>
              <label className="auth-label" htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                placeholder="you@example.com"
                className="auth-input"
                onChange={handleChange}
              />
            </div>
  
            <div>
              <label className="auth-label" htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                className="auth-input"
                onChange={handleChange}
              />
            </div>
  
            <button type="submit" className="auth-button">
              Login
            </button>
  
            <p className="auth-footer">
              Don&apos;t have an account? <Link to="/signup">Sign up</Link>
            </p>
          </form>
        </div>
      </div>
  
      <div className="auth-panel-right">
        <div>
          <div className="auth-hero-badge">AI Interview Prep</div>
          <h1 className="auth-hero-title">
            Ace your next interview with AI‑powered practice.
          </h1>
          <p className="auth-hero-text">
            Get realistic interview questions, instant feedback, and track your
            growth across multiple skills and topics.
          </p>
          <ul className="auth-hero-list">
            <li>Tailored questions based on your role</li>
            <li>Mock interviews with real‑time evaluation</li>
            <li>Performance history and detailed analytics</li>
          </ul>
        </div>
  
        <div className="auth-hero-blob auth-hero-blob--blue" />
        <div className="auth-hero-blob auth-hero-blob--cyan" />
      </div>
    </div>
  );
}

export default Login;