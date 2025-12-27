import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./assesment.css";

const Assignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/assignments")
      .then((res) => res.json())
      .then((data) => {
        setAssignments(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="assignments-page">
        <h1 className="page-title">SQL Assignments</h1>
        <div style={{ textAlign: "center", color: "#94a3b8", padding: "40px" }}>
          Loading assignments...
        </div>
      </div>
    );
  }

  return (
    <div className="assignments-page">
      <h1 className="page-title">SQL Assignments</h1>

      {assignments.length === 0 ? (
        <div style={{ textAlign: "center", color: "#94a3b8", padding: "40px" }}>
          No assignments available. Please seed the database.
        </div>
      ) : (
        <div className="assignments-grid">
          {assignments.map((assignment) => (
            <div className="assignment-card" key={assignment._id}>
              <h2 className="card-title">{assignment.title}</h2>

              <p className="card-question">
                {assignment.question}
              </p>

              <span className={`difficulty ${assignment.difficulty.toLowerCase()}`}>
                {assignment.difficulty}
              </span>

              <button 
                className="attempt-btn"
                onClick={() => navigate(`/attempt/${assignment._id}`)}
              >
                Attempt
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Assignments;
