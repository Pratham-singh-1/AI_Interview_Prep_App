import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../services/api";
import "./Review.css";

function Review() {
  const { interviewId } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setError("");
      try {
        const res = await API.get(`/interview/${interviewId}`);
        if (!cancelled) setData(res.data);
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.error || "Failed to load review");
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [interviewId]);

  if (error) {
    return (
      <div className="rv-page">
        <div className="rv-card">
          <h1 className="rv-title">Couldn’t load review</h1>
          <p className="rv-subtitle">{error}</p>
          <Link className="rv-ghost" to="/dashboard">Back to dashboard</Link>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rv-page">
        <div className="rv-card">
          <h1 className="rv-title">Loading review...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="rv-page">
      <header className="rv-header">
        <div>
          <div className="rv-kicker">Review</div>
          <h1 className="rv-title">{data.role} • {data.difficulty}</h1>
          <p className="rv-subtitle">
            Avg: {Number(data.averageScore ?? 0).toFixed(1)} / 10 • Readiness: {data.readinessPrediction}
          </p>
        </div>

        <Link className="rv-ghost" to="/dashboard">Back to dashboard</Link>
      </header>

      <main className="rv-main">
        {data.questions?.map((q, idx) => (
          <section className="rv-qcard" key={idx}>
            <div className="rv-qtop">
              <div className="rv-qtitle">Question {idx + 1}</div>
              <div className="rv-pill">Score: {q.score ?? "—"}/10</div>
            </div>

            <div className="rv-block">
              <div className="rv-label">Question</div>
              <div className="rv-text">{q.questionText}</div>
            </div>

            <div className="rv-block">
              <div className="rv-label">Your answer</div>
              <div className="rv-text rv-text--mono">{q.userAnswer || "—"}</div>
            </div>

            <div className="rv-block">
              <div className="rv-label">AI evaluation</div>
              <div className="rv-text">{q.aiEvaluation || "—"}</div>
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default Review;