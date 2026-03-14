import { Link } from "react-router-dom";
import "./Result.css";

function Result() {
  const resultRaw = localStorage.getItem("result");
  const result = resultRaw ? JSON.parse(resultRaw) : null;

  const interviewId = localStorage.getItem("interviewId");

  if (!result) {
    return (
      <div className="rs-page">
        <div className="rs-card">
          <h1 className="rs-title">No result found</h1>
          <p className="rs-subtitle">
            Please complete an interview first.
          </p>
          <Link className="rs-primary" to="/dashboard">
            Go to dashboard
          </Link>
        </div>
      </div>
    );
  }

  const readiness = (result.readinessPrediction || "").toUpperCase();
  const readinessClass =
    readiness === "READY" ? "rs-badge rs-badge--ready" : "rs-badge rs-badge--notready";

  return (
    <div className="rs-page">
      <header className="rs-header">
        <div>
          <div className="rs-kicker">Session report</div>
          <h1 className="rs-title">Interview Results</h1>
        </div>

        <Link className="rs-ghost" to="/dashboard">
          Back to dashboard
        </Link>
      </header>

      <main className="rs-main">
        <section className="rs-summary">
          <div className="rs-card rs-card--hero">
            <div className="rs-hero-top">
              <div>
                <div className="rs-label">Readiness</div>
                <div className={readinessClass}>{readiness || "—"}</div>
              </div>

              <div className="rs-ring">
                <div className="rs-ring-value">
                  {Number(result.averageScore ?? 0).toFixed(1)}
                </div>
                <div className="rs-ring-label">avg / 10</div>
              </div>
            </div>

            <p className="rs-hero-note">
              This score is based on your answers across the session.
            </p>
          </div>

          <div className="rs-grid">
            <div className="rs-metric">
              <div className="rs-metric-label">Total score</div>
              <div className="rs-metric-value">{result.totalScore}</div>
            </div>

            <div className="rs-metric">
              <div className="rs-metric-label">Average score</div>
              <div className="rs-metric-value">{result.averageScore}</div>
            </div>

            <div className="rs-metric">
              <div className="rs-metric-label">Confidence</div>
              <div className="rs-metric-value">{result.confidenceScore}</div>
            </div>
          </div>
        </section>

        <section className="rs-actions">
          <div className="rs-card">
            <h2 className="rs-card-title">Next steps</h2>
            <p className="rs-subtitle">
              Want a better score? Try a harder difficulty or focus on clearer structure.
            </p>

            <div className="rs-action-buttons">
            <Link className="rs-primary" to={interviewId ? `/review/${interviewId}` : "/dashboard"}>
            Review interview
            </Link>
            </div>
          </div>

          <div className="rs-blob rs-blob--blue" />
          <div className="rs-blob rs-blob--purple" />
        </section>
      </main>
    </div>
  );
}

export default Result;