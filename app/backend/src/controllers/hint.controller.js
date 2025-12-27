const Assignment = require("../models/Assignment");

const getHint = async (req, res) => {
  try {
    const { assignmentId } = req.params;
    const assignment = await Assignment.findById(assignmentId);
    
    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    // Generate a hint based on the assignment question and difficulty
    // This is a simple implementation - you can integrate with OpenAI, Anthropic, etc.
    const hints = {
      Easy: [
        "Try using SELECT statement to fetch data from the table.",
        "Remember to specify the table name after FROM keyword.",
        "Use SELECT * to get all columns, or specify column names.",
      ],
      Medium: [
        "Consider using WHERE clause to filter data.",
        "You might need to use JOIN to combine data from multiple tables.",
        "Think about using aggregate functions like COUNT, SUM, or AVG.",
      ],
      Hard: [
        "Complex queries often require multiple JOINs and subqueries.",
        "Consider using window functions for advanced calculations.",
        "Think about optimizing your query with proper indexing considerations.",
      ],
    };

    const difficultyHints = hints[assignment.difficulty] || hints.Easy;
    const randomHint = difficultyHints[Math.floor(Math.random() * difficultyHints.length)];

    // Enhanced hint based on question content
    let contextualHint = randomHint;
    if (assignment.question.toLowerCase().includes("join")) {
      contextualHint = "Consider the relationship between tables. Use INNER JOIN, LEFT JOIN, or RIGHT JOIN based on what data you need.";
    } else if (assignment.question.toLowerCase().includes("filter") || assignment.question.toLowerCase().includes("where")) {
      contextualHint = "Use WHERE clause with appropriate conditions. Remember to use proper operators like =, >, <, LIKE, etc.";
    } else if (assignment.question.toLowerCase().includes("count") || assignment.question.toLowerCase().includes("sum")) {
      contextualHint = "Aggregate functions like COUNT(), SUM(), AVG(), MAX(), MIN() can help you calculate values across rows.";
    }

    res.json({
      hint: contextualHint,
      difficulty: assignment.difficulty,
      question: assignment.question,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  getHint,
};

