# Lab 14: Full-Stack Integration & Deployment

This lab connects the React frontend, Express + Sequelize backend, and SQLite database into a working full-stack application, covering CORS, environment variables, full CRUD operations, loading/error states, and deployment guidelines.

## Structure
- `walkthrough/`: Contains the complete implementation for Tasks 1 and 2 (Fetching books & Adding books via form).
- `practice/`: Contains solutions for Practice Tasks 1 (Full CRUD in React), 2 (Loading & Error States), and 3 (Deployment setup instructions).

## How to Run Locally

1. **Backend Setup:**
   - Navigate to the backend directory (or use your Lab 13 backend setup).
   - Run `npm install express cors sequelize sqlite3`
   - Ensure `server.js` includes `app.use(cors());`
   - Run `node server.js` (runs on port 3000).

2. **Frontend Setup:**
   - Navigate to the frontend directory (`walkthrough/frontend` or `practice/frontend`).
   - Run `npm install`
   - Create a `.env` file containing:
     ```env
     VITE_API_URL=http://localhost:3000
     ```
   - Run `npm run dev` and press `o + enter` to open in browser (runs on port 5173).
