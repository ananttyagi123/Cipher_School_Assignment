const mongoose = require("mongoose");
const Assignment = require("./models/Assignment");

mongoose
  .connect("mongodb://127.0.0.1:27017/sql_assignments")
  .then(async () => {
    console.log("MongoDB connected for seeding");

    await Assignment.deleteMany(); // optional: clears old data

    const data = [
      {
        title: "Basic SELECT Query",
        difficulty: "Easy",
        question: "Write a SQL query to fetch all users from the users table.",
        sampleTables: [
          {
            tableName: "users",
            columns: [
              { columnName: "id", dataType: "INT" },
              { columnName: "name", dataType: "VARCHAR" },
              { columnName: "email", dataType: "VARCHAR" }
            ],
            rows: [
              { id: 1, name: "Anant", email: "anant@gmail.com" },
              { id: 2, name: "Rahul", email: "rahul@gmail.com" },
              { id: 3, name: "Priya", email: "priya@gmail.com" }
            ]
          }
        ],
        expectedOutput: "All rows from users table"
      },
      {
        title: "Filter with WHERE Clause",
        difficulty: "Easy",
        question: "Write a SQL query to find all users whose name starts with 'A' from the users table.",
        sampleTables: [
          {
            tableName: "users",
            columns: [
              { columnName: "id", dataType: "INT" },
              { columnName: "name", dataType: "VARCHAR" },
              { columnName: "email", dataType: "VARCHAR" }
            ],
            rows: [
              { id: 1, name: "Anant", email: "anant@gmail.com" },
              { id: 2, name: "Rahul", email: "rahul@gmail.com" },
              { id: 3, name: "Amit", email: "amit@gmail.com" },
              { id: 4, name: "Priya", email: "priya@gmail.com" }
            ]
          }
        ],
        expectedOutput: "Users with names starting with 'A'"
      },
      {
        title: "JOIN Two Tables",
        difficulty: "Medium",
        question: "Write a SQL query to join the users and orders tables to show user names along with their order details. Display user name, order id, and order amount.",
        sampleTables: [
          {
            tableName: "users",
            columns: [
              { columnName: "id", dataType: "INT" },
              { columnName: "name", dataType: "VARCHAR" },
              { columnName: "email", dataType: "VARCHAR" }
            ],
            rows: [
              { id: 1, name: "Anant", email: "anant@gmail.com" },
              { id: 2, name: "Rahul", email: "rahul@gmail.com" },
              { id: 3, name: "Priya", email: "priya@gmail.com" }
            ]
          },
          {
            tableName: "orders",
            columns: [
              { columnName: "order_id", dataType: "INT" },
              { columnName: "user_id", dataType: "INT" },
              { columnName: "amount", dataType: "DECIMAL" },
              { columnName: "order_date", dataType: "DATE" }
            ],
            rows: [
              { order_id: 101, user_id: 1, amount: 1500.00, order_date: "2024-01-15" },
              { order_id: 102, user_id: 2, amount: 2300.50, order_date: "2024-01-16" },
              { order_id: 103, user_id: 1, amount: 890.00, order_date: "2024-01-17" }
            ]
          }
        ],
        expectedOutput: "Joined data from users and orders tables"
      },
      {
        title: "Aggregate Functions",
        difficulty: "Medium",
        question: "Write a SQL query to calculate the total number of orders and the average order amount from the orders table.",
        sampleTables: [
          {
            tableName: "orders",
            columns: [
              { columnName: "order_id", dataType: "INT" },
              { columnName: "user_id", dataType: "INT" },
              { columnName: "amount", dataType: "DECIMAL" },
              { columnName: "order_date", dataType: "DATE" }
            ],
            rows: [
              { order_id: 101, user_id: 1, amount: 1500.00, order_date: "2024-01-15" },
              { order_id: 102, user_id: 2, amount: 2300.50, order_date: "2024-01-16" },
              { order_id: 103, user_id: 1, amount: 890.00, order_date: "2024-01-17" },
              { order_id: 104, user_id: 3, amount: 1200.75, order_date: "2024-01-18" },
              { order_id: 105, user_id: 2, amount: 3400.00, order_date: "2024-01-19" }
            ]
          }
        ],
        expectedOutput: "Total count and average amount of orders"
      }
    ];

    await Assignment.insertMany(data);

    console.log("✅ Sample assignments inserted");
    process.exit();
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
