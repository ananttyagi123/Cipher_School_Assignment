const Assignment = require("../models/Assignment");

const getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find();
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const getAssignmentById = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("Fetching assignment with ID:", id);
    
    if (!id) {
      return res.status(400).json({ message: "Assignment ID is required" });
    }
    
    const assignment = await Assignment.findById(id);
    if (!assignment) {
      console.log("Assignment not found for ID:", id);
      return res.status(404).json({ message: "Assignment not found" });
    }
    
    console.log("Assignment found:", assignment.title);
    res.json(assignment);
  } catch (error) {
    console.error("Error fetching assignment:", error);
    // Handle invalid ObjectId format
    if (error.name === 'CastError') {
      return res.status(400).json({ message: "Invalid assignment ID format" });
    }
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const createAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.create(req.body);
    res.status(201).json(assignment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getAssignments,
  getAssignmentById,
  createAssignment,
};
