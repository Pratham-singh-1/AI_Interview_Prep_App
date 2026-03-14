import { useState } from "react";
import { signup } from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css"; // same CSS file

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await signup(form);
      alert("Signup successful");
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.error || "Signup failed");
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-panel-left">
        <div className="auth-card">
          <h2 className="auth-title">Create your account</h2>
          <p className="auth-subtitle">
            Sign up to start practicing interviews tailored to you.
          </p>
  
          <form className="auth-form" onSubmit={handleSubmit}>
            <div>
              <label className="auth-label" htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                placeholder="Your name"
                className="auth-input"
                onChange={handleChange}
              />
            </div>
  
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
                placeholder="Create a password"
                className="auth-input"
                onChange={handleChange}
              />
            </div>
  
            <button type="submit" className="auth-button">
              Sign up
            </button>
  
            <p className="auth-footer">
              Already have an account? <Link to="/">Log in</Link>
            </p>
          </form>
        </div>
      </div>
  
      <div className="auth-panel-right">
        <div>
          <div className="auth-hero-badge">Get started in minutes</div>
          <h1 className="auth-hero-title">
            Build confidence with structured interview practice.
          </h1>
          <p className="auth-hero-text">
            Create an account to unlock personalized sessions, curated questions,
            and actionable feedback powered by AI.
          </p>
          <ul className="auth-hero-list">
            <li>Choose your role and difficulty level</li>
            <li>Practice coding, system design, and HR rounds</li>
            <li>Track improvements across multiple mock interviews</li>
          </ul>
        </div>
  
        <div className="auth-hero-blob auth-hero-blob--blue" />
        <div className="auth-hero-blob auth-hero-blob--cyan" />
      </div>
    </div>
  );
}

export default Signup;