# To-Do Application (MERN Stack)

This is a full-stack task management web application built using MongoDB, Express, React, and Node.js. It allows users to create an account, log in, and manage their personal tasks with features such as filtering, search, pagination, and due date tracking.

The project is focused on understanding full-stack development, REST API design, authentication flow, and state management in React.

---

## Features

### User Authentication
- Users can sign up and log in using a username and password
- Basic session persistence using localStorage
- Each user has their own isolated task list

Note: Authentication is basic and not production-ready. Passwords are stored in plain text and no token-based authentication is implemented.

### Task Management (CRUD)
- Add new tasks with title and due date
- Edit existing tasks
- Mark tasks as completed or pending
- Delete tasks

### Dashboard Summary
- Displays total number of tasks
- Shows number of completed tasks
- Shows number of tasks due today

### Task Filtering
Tasks can be filtered by:
- All
- Today
- Upcoming
- Overdue
- Completed
- Pending

### Search Functionality
- Search tasks by title with case-insensitive matching
- Works together with filters

### Pagination
- Tasks are displayed 5 per page
- Includes next and previous navigation
- Page resets automatically when filter or search changes

---

## Tech Stack

Frontend:
- React (Vite)
- JavaScript (JSX)
- Inline CSS styling

Backend:
- Node.js
- Express.js

Database:
- MongoDB (local instance)

ORM:
- Mongoose

---

## Project Structure

```text
TODO-APP/
├── backend/
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── App.css
    │   ├── App.jsx
    │   ├── index.css
    │   ├── loginPage.jsx
    │   ├── main.jsx
    │   └── taskPage.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## API Endpoints

Authentication:
- POST /signup → Create a new user
- POST /login → Authenticate user

Tasks:
- GET /tasks?userId=ID → Get all tasks for a user
- POST /tasks → Add a new task
- PUT /tasks/:id → Toggle task completion status (completed / not completed)
- PUT /tasks/:id/edit → Edit task title and due date
- DELETE /tasks/:id → Delete a task

---

## Setup Instructions

### Requirements
- Node.js installed
- MongoDB running locally at mongodb://127.0.0.1:27017/todoapp

---

### Installation Steps

1. Clone the repository
git clone <your-repo-link>
cd TODO-APP


2. Install backend dependencies
cd backend
npm install


3. Install frontend dependencies   
cd ../frontend
npm install

---

### Running the Project

Start backend server:
cd backend
node server.js
Backend runs on:
http://localhost:5000

Start frontend:
cd frontend
npm run dev

Frontend runs on:
http://localhost:5173

---

## Key Learnings

- Building REST APIs using Express
- Connecting React frontend with backend APIs
- Managing state using React hooks
- Implementing filtering, search, and pagination logic
- Working with MongoDB and Mongoose schemas
- Handling user-based data separation

---

## Future Improvements

- Add password encryption using bcrypt
- Implement JWT authentication
- Improve UI styling using CSS framework
- Deploy frontend and backend
- Add better error handling and loading states
- Improve input validation and security

---

## Project Status
Completed as a learning project to understand full-stack development concepts.
Currently not deployed.