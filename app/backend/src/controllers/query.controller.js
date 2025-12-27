const Assignment = require("../models/Assignment");

// Simple SQL query executor that works with sample data
// In production, you'd connect to an actual PostgreSQL database
const executeQuery = async (req, res) => {
  try {
    const { assignmentId, query } = req.body;

    if (!query || !query.trim()) {
      return res.status(400).json({ message: "Query cannot be empty" });
    }

    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    // Basic SQL validation and execution simulation
    const sqlQuery = query.trim().toUpperCase();
    
    // Simple SELECT query execution on sample data
    if (sqlQuery.startsWith("SELECT")) {
      // Extract table name (simplified - in production use proper SQL parser)
      let tableName = null;
      const fromMatch = sqlQuery.match(/FROM\s+(\w+)/i);
      if (fromMatch) {
        tableName = fromMatch[1].toLowerCase();
      }

      // Find matching table in sampleTables
      const table = assignment.sampleTables.find(
        (t) => t.tableName.toLowerCase() === tableName
      );

      if (!table) {
        return res.status(400).json({
          message: `Table '${tableName}' not found in sample data`,
          error: true,
        });
      }

      // Execute simple SELECT * query
      if (sqlQuery.includes("SELECT *")) {
        return res.json({
          success: true,
          columns: table.columns.map((col) => col.columnName),
          rows: table.rows,
          rowCount: table.rows.length,
        });
      }

      // Execute SELECT with specific columns
      const columnMatch = sqlQuery.match(/SELECT\s+(.+?)\s+FROM/i);
      if (columnMatch) {
        const requestedColumns = columnMatch[1]
          .split(",")
          .map((col) => col.trim().toLowerCase());
        
        const validColumns = table.columns
          .map((col) => col.columnName.toLowerCase())
          .filter((col) => requestedColumns.includes(col) || requestedColumns.includes("*"));

        if (validColumns.length === 0 && !requestedColumns.includes("*")) {
          return res.status(400).json({
            message: "Invalid column names",
            error: true,
          });
        }

        const filteredRows = table.rows.map((row) => {
          const filteredRow = {};
          validColumns.forEach((col) => {
            const originalCol = table.columns.find(
              (c) => c.columnName.toLowerCase() === col
            );
            if (originalCol) {
              filteredRow[originalCol.columnName] = row[originalCol.columnName];
            }
          });
          return filteredRow;
        });

        return res.json({
          success: true,
          columns: validColumns.map((col) => {
            const originalCol = table.columns.find(
              (c) => c.columnName.toLowerCase() === col
            );
            return originalCol.columnName;
          }),
          rows: filteredRows,
          rowCount: filteredRows.length,
        });
      }
    }

    // For other query types, return a generic response
    return res.json({
      success: true,
      message: "Query executed successfully",
      columns: [],
      rows: [],
      rowCount: 0,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error executing query",
      error: error.message,
      success: false,
    });
  }
};

module.exports = {
  executeQuery,
};

