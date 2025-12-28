import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Editor from "@monaco-editor/react";
import "./AttemptAssignment.css";

function AttemptAssignment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [assignment, setAssignment] = useState(null);
  const [sqlQuery, setSqlQuery] = useState("");
  const [queryResults, setQueryResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hint, setHint] = useState(null);
  const [hintLoading, setHintLoading] = useState(false);
  const [error, setError] = useState(null);
  const [loadingAssignment, setLoadingAssignment] = useState(true);
  const [activeTab, setActiveTab] = useState("question");

  useEffect(() => {
    if (!id) {
      setError("No assignment ID provided");
      setLoadingAssignment(false);
      return;
    }

    setLoadingAssignment(true);
    setError(null);
    
    console.log("Fetching assignment with ID:", id);
    
    // Create AbortController for timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);
    
    fetch(`http://localhost:5000/api/assignments/${id}`, {
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    })
      .then(async (res) => {
        clearTimeout(timeoutId);
        console.log("Response status:", res.status);
        console.log("Content-Type:", res.headers.get('content-type'));
        
        const contentType = res.headers.get('content-type');
        if (!contentType || !contentType.includes('application/json')) {
          const text = await res.text();
          console.error("Non-JSON response received:", text.substring(0, 200));
          throw new Error(`Server returned HTML instead of JSON. Status: ${res.status}. Please check if the API route exists.`);
        }
        
        if (!res.ok) {
          const errorData = await res.json().catch(() => ({ message: `HTTP error! status: ${res.status}` }));
          throw new Error(errorData.message || `HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log("Assignment data received:", data);
        if (data && (data._id || data.id)) {
          setAssignment(data);
          // Initialize with a basic SELECT query
          if (data.sampleTables && data.sampleTables.length > 0) {
            setSqlQuery(`SELECT * FROM ${data.sampleTables[0].tableName};`);
          }
        } else {
          throw new Error("Invalid assignment data received");
        }
      })
      .catch((err) => {
        clearTimeout(timeoutId);
        console.error("Error loading assignment:", err);
        if (err.name === 'AbortError') {
          setError("Request timeout - Please check if the backend server is running on port 5000");
        } else if (err.message.includes('Failed to fetch')) {
          setError("Cannot connect to server - Please ensure the backend server is running on http://localhost:5000");
        } else {
          setError(`Failed to load assignment: ${err.message}`);
        }
      })
      .finally(() => {
        setLoadingAssignment(false);
      });
  }, [id]);                                                                                                                                      const handleExecuteQuery = async () => {
    if (!sqlQuery.trim()) {
      setError("Please enter a SQL query");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("http://localhost:5000/api/queries/execute", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          assignmentId: id,
          query: sqlQuery,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Error executing query");
        setQueryResults(null);
      } else {
        setQueryResults(data);
        setError(null);
      }
    } catch (err) {
      setError("Failed to execute query: " + err.message);
      setQueryResults(null);
    } finally {
      setLoading(false);
    }
  };

  const handleGetHint = async () => {
    setHintLoading(true);
    setHint(null);

    try {
      const response = await fetch(
        `http://localhost:5000/api/hints/${id}`
      );
      const data = await response.json();

      if (response.ok) {
        setHint(data.hint);
      } else {
        setError(data.message || "Failed to get hint");
      }
    } catch (err) {
      setError("Failed to get hint: " + err.message);
    } finally {
      setHintLoading(false);
    }
  };

  if (loadingAssignment) {
    return (
      <div className="attempt-page">
        <div className="loading-container">
          <p>Loading assignment...</p>
        </div>
      </div>
    );
  }

  if (error && !assignment) {
    return (
      <div className="attempt-page">
        <div className="loading-container">
          <div style={{ textAlign: "center" }}>
            <p style={{ color: "#fca5a5", marginBottom: "20px" }}>{error}</p>
            <button 
              className="back-btn"
              onClick={() => navigate("/")}
            >
              ← Back to Assignments
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!assignment) {
    return (
      <div className="attempt-page">
        <div className="loading-container">
          <div style={{ textAlign: "center" }}>
            <p style={{ color: "#94a3b8", marginBottom: "20px" }}>Assignment not found</p>
            <button 
              className="back-btn"
              onClick={() => navigate("/")}
            >
              ← Back to Assignments
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="attempt-page">
      <div className="attempt-header">
        <button className="back-btn" onClick={() => navigate("/")}>
          ← Back to Assignments
        </button>
        <h1 className="assignment-title">{assignment.title}</h1>
        <span className={`difficulty-badge ${assignment.difficulty.toLowerCase()}`}>
          {assignment.difficulty}
        </span>
      </div>

      <div className="attempt-container">
        {/* Question Panel Card */}
        <div className="card question-card">
          <div className="card-header">
            <h2>Assignment Question</h2>
            <button
              className="hint-btn"
              onClick={handleGetHint}
              disabled={hintLoading}
            >
              {hintLoading ? "Loading..." : "💡 Get Hint"}
            </button>
          </div>
          <div className="card-content">
            <p className="question-text">{assignment.question}</p>
            {hint && (
              <div className="hint-box">
                <strong>Hint:</strong> {hint}
              </div>
            )}
          </div>
        </div>

        {/* Sample Data Viewer Card */}
        <div className="card data-viewer-card">
          <div className="card-header">
            <h2>Sample Data & Schema</h2>
            <div className="tab-buttons">
              <button
                className={activeTab === "question" ? "active" : ""}
                onClick={() => setActiveTab("question")}
              >
                Tables
              </button>
            </div>
          </div>
          <div className="card-content">
            {assignment.sampleTables && assignment.sampleTables.length > 0 ? (
              assignment.sampleTables.map((table, idx) => (
                <div key={idx} className="table-schema">
                  <h3 className="table-name">{table.tableName}</h3>
                  
                  {/* Schema */}
                  <div className="schema-section">
                    <h4>Schema:</h4>
                    <table className="schema-table">
                      <thead>
                        <tr>
                          <th>Column Name</th>
                          <th>Data Type</th>
                        </tr>
                      </thead>
                      <tbody>
                        {table.columns.map((col, colIdx) => (
                          <tr key={colIdx}>
                            <td>{col.columnName}</td>
                            <td>{col.dataType}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Sample Data */}
                  {table.rows && table.rows.length > 0 && (
                    <div className="sample-data-section">
                      <h4>Sample Data:</h4>
                      <div className="data-table-wrapper">
                        <table className="data-table">
                          <thead>
                            <tr>
                              {table.columns.map((col) => (
                                <th key={col.columnName}>{col.columnName}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {table.rows.map((row, rowIdx) => (
                              <tr key={rowIdx}>
                                {table.columns.map((col) => (
                                  <td key={col.columnName}>
                                    {row[col.columnName] !== undefined
                                      ? String(row[col.columnName])
                                      : "NULL"}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <p>No sample data available</p>
            )}
          </div>
        </div>

        {/* SQL Editor Card */}
        <div className="card editor-card">
          <div className="card-header">
            <h2>SQL Editor</h2>
            <button
              className="execute-btn"
              onClick={handleExecuteQuery}
              disabled={loading}
            >
              {loading ? "Executing..." : "▶ Run Query"}
            </button>
          </div>
          <div className="card-content">
            <div className="editor-wrapper">
              <Editor
                height="400px"
                defaultLanguage="sql"
                value={sqlQuery}
                onChange={(value) => setSqlQuery(value || "")}
                theme="vs-dark"
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  wordWrap: "on",
                  automaticLayout: true,
                  scrollBeyondLastLine: false,
                }}
              />
            </div>
            {error && <div className="error-message">{error}</div>}
          </div>
        </div>

        {/* Results Panel Card */}
        <div className="card results-card">
          <div className="card-header">
            <h2>Query Results</h2>
            {queryResults && (
              <span className="row-count">
                {queryResults.rowCount} row{queryResults.rowCount !== 1 ? "s" : ""}
              </span>
            )}
          </div>
          <div className="card-content">
            {queryResults ? (
              <div className="results-wrapper">
                {queryResults.columns && queryResults.columns.length > 0 ? (
                  <div className="results-table-wrapper">
                    <table className="results-table">
                      <thead>
                        <tr>
                          {queryResults.columns.map((col, idx) => (
                            <th key={idx}>{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {queryResults.rows && queryResults.rows.length > 0 ? (
                          queryResults.rows.map((row, rowIdx) => (
                            <tr key={rowIdx}>
                              {queryResults.columns.map((col, colIdx) => (
                                <td key={colIdx}>
                                  {row[col] !== undefined
                                    ? String(row[col])
                                    : "NULL"}
                                </td>
                              ))}
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td
                              colSpan={queryResults.columns.length}
                              className="no-data"
                            >
                              No rows returned
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="no-results">No results to display</p>
                )}
              </div>
            ) : (
              <div className="no-results-placeholder">
                <p>Execute a query to see results here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AttemptAssignment;
