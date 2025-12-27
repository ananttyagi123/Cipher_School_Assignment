const express = require("express");
const router = express.Router();

const {
  getAssignments,
  getAssignmentById,
  createAssignment,
} = require("../controllers/assignment.controller");

// Debug route to list all assignments with IDs
router.get("/assignments/debug", async (req, res) => {
  try {
    const Assignment = require("../models/Assignment");
    const assignments = await Assignment.find().select("_id title");
    res.json({ 
      count: assignments.length,
      assignments: assignments.map(a => ({ id: a._id.toString(), title: a.title }))
    });
  } catch (error) {
    res.status(500).json({ message: "Error", error: error.message });
  }
});

router.get("/assignments", getAssignments);
router.get("/assignments/:id", getAssignmentById);
router.post("/assignments", createAssignment);

module.exports = router;
