const mongoose = require("mongoose");

// Column schema
const ColumnSchema = new mongoose.Schema({
  columnName: {
    type: String,
    required: true,
  },
  dataType: {
    type: String,
    required: true,
  },
});

// Table schema
const TableSchema = new mongoose.Schema({
  tableName: {
    type: String,
    required: true,
  },
  columns: [ColumnSchema],
  rows: {
    type: Array,
    default: [],
  },
});

// Assignment schema
const AssignmentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true,
    },
    question: {
      type: String,
      required: true,
    },
    sampleTables: [TableSchema],
    expectedOutput: {
      type: mongoose.Schema.Types.Mixed,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Assignment", AssignmentSchema);
