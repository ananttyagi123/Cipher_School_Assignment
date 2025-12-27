# SQL Assignment Platform

A full-stack web application for practicing SQL queries through interactive assignments. Students can view assignments, write SQL queries in a code editor, execute them, and see results in real-time.

## 🚀 Features

- **Assignment Management**: Browse and select from multiple SQL assignments with varying difficulty levels
- **Interactive SQL Editor**: Monaco Editor (VS Code editor) with SQL syntax highlighting
- **Real-time Query Execution**: Execute SQL queries and view results instantly
- **Sample Data Viewer**: View table schemas and sample data for each assignment
- **LLM-Powered Hints**: Get contextual hints to help solve assignments (without revealing the solution)
- **Results Visualization**: Display query results in formatted tables
- **Responsive Design**: Clean, minimal UI that works on all devices

## 🛠️ Technology Stack

### Frontend
- **React 19.2.0** - UI library
- **React Router DOM 7.11.0** - Client-side routing
- **Monaco Editor** - Code editor component (VS Code editor)
- **Vite 7.2.4** - Build tool and dev server

### Backend
- **Node.js** - Runtime environment
- **Express 4.22.1** - Web framework
- **MongoDB** - Database (via Mongoose)
- **Mongoose 8.12.1** - MongoDB ODM
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
CipherSchool_Assignment/
├── app/
│   ├── backend/
│   │   ├── server.js                 # Express server entry point
│   │   ├── package.json
│   │   └── src/
│   │       ├── config/
│   │       │   ├── mongo.js           # MongoDB connection config
│   │       │   └── postgre.js        # PostgreSQL config (for future use)
│   │       ├── controllers/
│   │       │   ├── assignment.controller.js
│   │       │   ├── hint.controller.js
│   │       │   └── query.controller.js
│   │       ├── models/
│   │       │   └── Assignment.js     # Mongoose schema
│   │       ├── routes/
│   │       │   ├── assignment.routes.js
│   │       │   ├── hint.routes.js
│   │       │   └── query.routes.js
│   │       └── seedAssignment.js    # Database seeding script
│   │
│   └── frontend/
│       ├── package.json
│       ├── vite.config.js
│       └── src/
│           ├── App.jsx                # Main app component with routes
│           ├── main.jsx              # React entry point
│           ├── Assignment.jsx        # Assignment listing page
│           ├── AttemptAssignment.jsx # Assignment attempt page
│           ├── App.css
│           ├── assesment.css         # Assignment listing styles
│           └── AttemptAssignment.css # Attempt page styles
└── README.md
```

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** (comes with Node.js) or **yarn**

## 🔧 Installation & Setup

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd CipherSchool_Assignment
```

### Step 2: Backend Setup

1. Navigate to the backend directory:
```bash
cd app/backend
```

2. Install dependencies:
```bash
npm install
```

3. Start MongoDB service:
   - **Windows**: MongoDB should start automatically if installed as a service
   - **Mac/Linux**: `sudo systemctl start mongod` or `brew services start mongodb-community`

4. Seed the database with sample assignments:
```bash
node src/seedAssignment.js
```

5. Start the backend server:
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

The backend server will run on `http://localhost:5000`

### Step 3: Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd app/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

### Step 4: Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

## 🔐 Environment Variables

Currently, the project uses hardcoded configuration. For production, create environment files:

### Backend (.env)

Create `app/backend/.env`:

```env
# MongoDB Configuration
MONGO_URI=mongodb://127.0.0.1:27017/sql_assignments

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration (optional)
CORS_ORIGIN=http://localhost:5173

# PostgreSQL Configuration (for future use)
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=sql_assignments
POSTGRES_USER=your_username
POSTGRES_PASSWORD=your_password
```

### Frontend (.env)

Create `app/frontend/.env`:

```env
# API Base URL
VITE_API_BASE_URL=http://localhost:5000/api
```

**Note**: To use environment variables in the backend, you'll need to:
1. Install `dotenv`: `npm install dotenv`
2. Add at the top of `server.js`: `require('dotenv').config()`
3. Update `server.js` to use `process.env.MONGO_URI` instead of hardcoded string

## 📡 API Endpoints

### Assignments

- `GET /api/assignments` - Get all assignments
- `GET /api/assignments/:id` - Get a specific assignment by ID
- `POST /api/assignments` - Create a new assignment
- `GET /api/assignments/debug` - Debug endpoint to list all assignments with IDs

### Hints

- `GET /api/hints/:assignmentId` - Get a hint for an assignment

### Query Execution

- `POST /api/queries/execute` - Execute a SQL query
  - Request body:
    ```json
    {
      "assignmentId": "assignment_id_here",
      "query": "SELECT * FROM users;"
    }
    ```
  - Response:
    ```json
    {
      "success": true,
      "columns": ["id", "name", "email"],
      "rows": [
        { "id": 1, "name": "John", "email": "john@example.com" }
      ],
      "rowCount": 1
    }
    ```

### Test

- `GET /api/test` - Test endpoint to verify API is working

## 🎨 Technology Choices Explanation

### Why React?
- **Component-based architecture**: Makes UI development modular and reusable
- **Virtual DOM**: Efficient rendering and updates
- **Large ecosystem**: Rich library support
- **Modern development experience**: Hooks, functional components, and excellent tooling

### Why Monaco Editor?
- **Professional code editing**: Same editor used in VS Code
- **SQL syntax highlighting**: Built-in support for SQL
- **Autocomplete and IntelliSense**: Helps users write better queries
- **Customizable**: Easy to theme and configure

### Why Express.js?
- **Minimal and flexible**: Lightweight framework with minimal overhead
- **Middleware support**: Easy to add CORS, authentication, etc.
- **RESTful API design**: Perfect for building APIs
- **Large community**: Extensive documentation and plugins

### Why MongoDB?
- **Flexible schema**: Easy to store nested assignment data (tables, columns, rows)
- **JSON-like documents**: Natural fit for JavaScript/Node.js
- **Quick development**: No need to define rigid schemas upfront
- **Sample data storage**: Perfect for storing table schemas and sample rows

### Why Vite?
- **Fast development**: Lightning-fast HMR (Hot Module Replacement)
- **Modern build tool**: Uses native ES modules
- **Optimized production builds**: Better than traditional bundlers
- **Great React support**: Official React plugin

### Why React Router?
- **Client-side routing**: Navigate without page reloads
- **Dynamic routes**: Easy to handle `/attempt/:id` patterns
- **Programmatic navigation**: Navigate from code using `useNavigate()`

## 🗄️ Database Schema

### Assignment Model

```javascript
{
  title: String,           // Assignment title
  difficulty: String,      // "Easy", "Medium", or "Hard"
  question: String,        // Assignment question/description
  sampleTables: [{
    tableName: String,
    columns: [{
      columnName: String,
      dataType: String
    }],
    rows: Array            // Sample data rows
  }],
  expectedOutput: Mixed,   // Expected query output
  createdAt: Date,
  updatedAt: Date
}
```

## 🚀 Development Workflow

1. **Start MongoDB**: Ensure MongoDB is running
2. **Start Backend**: `cd app/backend && npm run dev`
3. **Start Frontend**: `cd app/frontend && npm run dev`
4. **Seed Database**: Run `node src/seedAssignment.js` if needed
5. **Access App**: Open `http://localhost:5173`

## 📝 Available Scripts

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon (auto-reload)

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod --version`
- Check connection string in `server.js`
- Verify MongoDB is listening on port 27017

### Port Already in Use
- Backend (5000): Kill process using `netstat -ano | findstr :5000` then `taskkill /PID <pid> /F`
- Frontend (5173): Vite will automatically use the next available port

### CORS Errors
- Ensure backend CORS is enabled (already configured)
- Check that frontend is calling the correct API URL

### Module Not Found
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

## 🔮 Future Enhancements

- [ ] User authentication and profiles
- [ ] Save user progress and submissions
- [ ] Query validation against expected output
- [ ] Leaderboard and scoring system
- [ ] Real PostgreSQL database integration
- [ ] Advanced SQL query parsing
- [ ] More assignment categories and difficulty levels
- [ ] Export query results to CSV/JSON

## 📄 License

This project is part of a CipherSchool assignment.

## 👥 Contributing

This is an assignment project. For questions or issues, please contact the project maintainer.

---

**Happy Coding! 🎉**

