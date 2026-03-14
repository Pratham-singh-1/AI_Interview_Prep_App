import { useState, useEffect } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [role, setRole] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [stats, setStats] = useState({
    totalInterviews: null,
    bestScore: null,
    lastSessionScore: null,
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await API.get("/interview/stats");
        if (!cancelled) setStats(res.data);
      } catch (_) {
        if (!cancelled) setStats({ totalInterviews: 0, bestScore: null, lastSessionScore: null });
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const startInterview = async () => {
    try {
      const res = await API.post("/interview/start", {
        role,
        difficulty,
      });

      const interviewId = res.data.interviewId;

      localStorage.setItem("interviewId", interviewId);

      navigate("/interview");
    } catch (err) {
      alert("Failed to start interview");
    }
  };

  return (
    <div className="dash-page">
      <header className="dash-header">
        <div className="dash-logo">AI Interview Prep</div>
        <div className="dash-user">
          <span className="dash-user-name">Hi there</span>
          <div className="dash-avatar">U</div>
        </div>
      </header>
      <main className="dash-main">
        <section className="dash-left">
          <h1 className="dash-title">Start a new interview</h1>
          <p className="dash-subtitle">
            Choose your role and difficulty to begin a tailored mock interview.
          </p>
          <div className="dash-card">
            <div className="dash-field">
              <label className="dash-label" htmlFor="role">Role</label>
              <input
                id="role"
                className="dash-input"
                placeholder="e.g. Backend Developer"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>
            <div className="dash-field">
              <label className="dash-label" htmlFor="difficulty">Difficulty</label>
              <select
                id="difficulty"
                className="dash-select"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
            <button className="dash-button" onClick={startInterview}>
              Start interview
            </button>
            <p className="dash-hint">
              You can change your preferences later from your profile.
            </p>
          </div>
        </section>
        <section className="dash-right">
          <div className="dash-stats-card">
            <h2 className="dash-stats-title">Your progress</h2>
            <div className="dash-stats-grid">
              <div className="dash-stat">
                <span className="dash-stat-label">Total interviews</span>
                <span className="dash-stat-value">
                  {stats.totalInterviews != null ? stats.totalInterviews : "—"}
                </span>
              </div>
              <div className="dash-stat">
                <span className="dash-stat-label">Best score</span>
                <span className="dash-stat-value">
                  {stats.bestScore != null ? `${Number(stats.bestScore).toFixed(1)}/10` : "—"}
                </span>
              </div>
              <div className="dash-stat">
                <span className="dash-stat-label">Last session</span>
                <span className="dash-stat-value">
                  {stats.lastSessionScore != null ? `${Number(stats.lastSessionScore).toFixed(1)}/10` : "—"}
                </span>
              </div>
            </div>
            <p className="dash-stats-note">
              Once you complete interviews, we’ll show your performance trends here.
            </p>
          </div>
          <div className="dash-blob dash-blob--purple" />
          <div className="dash-blob dash-blob--blue" />
        </section>
      </main>
    </div>
  );
}

export default Dashboard;