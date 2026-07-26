# Smart Task Management System

A beginner-friendly MERN stack project for managing daily tasks with authentication, CRUD operations, dashboards, and profile management.

## Features
- User registration and login
- JWT-based authentication
- Protected routes
- Task creation, editing, viewing, and deletion
- Priority and deadline tracking
- Dashboard summary cards
- Search and filter controls
- Profile management

## Tech Stack
- Frontend: React, React Router DOM, Axios, CSS
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Authentication: JWT, bcrypt

## Installation
### Backend
```bash
cd server
npm install
npm run dev
```

### Frontend
```bash
cd client
npm install
npm run dev
```

## Environment Variables
Create a `.env` file in the server folder with:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smart-task-management
JWT_SECRET=smart-task-management-secret-key
```

## API Endpoints
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/profile
- GET /api/tasks
- POST /api/tasks
- PUT /api/tasks/:id
- DELETE /api/tasks/:id

## Folder Structure
```text
server/
  config/
  controllers/
  middleware/
  models/
  routes/
  utils/
  server.js
client/
  src/
  public/
```

## Future Improvements
- Add reminders and notifications
- Include drag-and-drop task boards
- Add role-based access control
- Add charts and analytics
