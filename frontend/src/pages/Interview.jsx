import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Interview.css";

const initialFetchDoneFor = new Set();

function Interview() {
  const navigate = useNavigate();

  const interviewId = localStorage.getItem("interviewId");

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [isGettingQuestion, setIsGettingQuestion] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const getQuestion = async () => {
    setError("");
    setIsGettingQuestion(true);
    try {
      const res = await API.post("/interview/next-question", { interviewId });
      if (res.data.message === "Interview finished") {
        await endInterview();
        return;
      }
      setQuestion(res.data.question);
      setAnswer("");
      setFeedback(null);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to load next question");
    } finally {
      setIsGettingQuestion(false);
    }
  };

  const submitAnswer = async () => {
    if (!answer.trim()) {
      setError("Please type an answer before submitting.");
      return;
    }
  
    setError("");
    setIsSubmitting(true);
  
    try {
      const res = await API.post("/interview/evaluate", { interviewId, answer });
      setFeedback(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to submit answer");
    } finally {
      setIsSubmitting(false);
    }
  };

  const endInterview = async () => {
    setError("");
  
    try {
      const res = await API.post("/interview/end", { interviewId });
      localStorage.setItem("result", JSON.stringify(res.data));
      navigate("/result");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to end interview");
    }
  };
  useEffect(() => {
    if (initialFetchDoneFor.has(interviewId)) return;
    initialFetchDoneFor.add(interviewId);
    getQuestion();
  }, [interviewId]);

  return (
    <div className="iv-page">
    <header className="iv-header">
      <div>
        <div className="iv-kicker">Live session</div>
        <h1 className="iv-title">Interview</h1>
      </div>
      <button className="iv-ghost" onClick={endInterview} disabled={isGettingQuestion || isSubmitting}>
     End interview
    </button>
    </header>
    {error ? <p style={{ color: "#fca5a5", padding: "0 3rem" }}>{error}</p> : null}
    <main className="iv-main">
      <section className="iv-left">
        <div className="iv-card">
          <h2 className="iv-card-title">Question</h2>
          <p className="iv-question">{question || "Loading question..."}</p>
        </div>
        {feedback && (
          <div className="iv-card iv-card--feedback">
            <div className="iv-feedback-top">
              <h2 className="iv-card-title">Feedback</h2>
              <div className="iv-score">
                <span className="iv-score-label">Score</span>
                <span className="iv-score-value">{feedback.score}/10</span>
              </div>
            </div>
            <div className="iv-feedback-block">
              <div className="iv-feedback-label">Key mistakes</div>
              <div className="iv-feedback-text">{feedback.keyMistakes}</div>
            </div>
            <div className="iv-feedback-block">
              <div className="iv-feedback-label">Improved answer</div>
              <div className="iv-feedback-text">{feedback.improvedAnswer}</div>
            </div>
          </div>
        )}
      </section>
      <section className="iv-right">
        <div className="iv-card">
          <h2 className="iv-card-title">Your answer</h2>
          <textarea
            className="iv-textarea"
            rows={10}
            value={answer}
            placeholder="Type your answer here..."
            onChange={(e) => setAnswer(e.target.value)}
          />
          <div className="iv-actions">
          <button className="iv-primary" onClick={submitAnswer} disabled={isSubmitting || isGettingQuestion}>
         {isSubmitting ? "Submitting..." : "Submit answer"}
         </button>
         <button
         className="iv-secondary"
         onClick={getQuestion}
         disabled={!feedback || isGettingQuestion || isSubmitting}
         title={!feedback ? "Submit an answer first" : "Next question"}
         >
         {isGettingQuestion ? "Loading..." : "Next question"}
          </button>
          </div>
          <p className="iv-hint">
            Tip: Keep it structured—approach, tradeoffs, edge cases.
          </p>
        </div>
      </section>
    </main>
  </div>
);
}

export default Interview;