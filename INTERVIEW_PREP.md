# Interview Preparation Notes

## 1. Project Explanation for Interview (2 minutes)
Smart Task Management System is a full-stack MERN application that helps users manage daily tasks through authentication, CRUD operations, dashboards, search, filters, and profile management. The frontend uses React with React Router and Axios, while the backend uses Node.js and Express with MongoDB and Mongoose. Users can register, log in, create tasks, update their progress, and track pending or completed work. The project is beginner-friendly but structured in a professional way that demonstrates clean architecture, state management, API integration, and security practices such as JWT and password hashing.

## 2. Architecture Explanation
The application follows a simple MVC-style structure:
- Frontend: React components, pages, and routes
- Backend: routes, controllers, models, middleware, and utilities
- Database: MongoDB collections for users and tasks
- Authentication: JWT tokens passed in the Authorization header

The frontend sends HTTP requests to the backend, the backend validates the request, interacts with the database, and returns the response to the React UI.

## 3. Database Explanation
The project uses MongoDB with Mongoose models:
- User model stores name, email, password, and timestamps
- Task model stores userId, title, description, priority, deadline, status, and timestamps

This design supports one-to-many relationships where each user can have many tasks.

## 4. Authentication Explanation
Authentication is implemented with JWT and bcrypt:
- Users register with a hashed password
- Users log in with email and password
- A JWT token is issued on successful login
- The token is stored in local storage on the client side
- Protected routes check the token using middleware before allowing access

This ensures secure access and protects private user data.

## 5. 20 Interview Questions with Answers

1. What is this project about?
   Answer: It is a task management web application that allows users to create, update, delete, and track tasks with priorities and deadlines.

2. What is MERN stack?
   Answer: MERN stands for MongoDB, Express.js, React.js, and Node.js.

3. Why use React Router?
   Answer: It enables navigation between pages like Login, Register, Dashboard, Tasks, and Profile.

4. What is Axios used for?
   Answer: Axios is used to make HTTP requests from the frontend to the backend API.

5. What is JWT?
   Answer: JWT is a token-based authentication method used to verify a user’s identity.

6. Why is bcrypt used?
   Answer: bcrypt hashes passwords so they are stored securely instead of in plain text.

7. What is middleware in Express?
   Answer: Middleware is code that runs between the request and response cycle, such as authentication checks.

8. What is the role of Mongoose?
   Answer: Mongoose provides schema-based modeling and validation for MongoDB data.

9. What are the main entities in the database?
   Answer: Users and Tasks.

10. What is the difference between frontend and backend?
    Answer: The frontend handles UI and interaction, while the backend handles logic, database operations, and authentication.

11. What is CRUD?
    Answer: CRUD stands for Create, Read, Update, and Delete.

12. How do protected routes work?
    Answer: They check for a valid JWT token before granting access to a page.

13. Why is local storage used for the token?
    Answer: It stores the token client-side so the user stays logged in until they logout.

14. What is the purpose of the dashboard?
    Answer: It provides quick statistics such as total tasks, completed, pending, high priority, and overdue tasks.

15. How do you filter tasks?
    Answer: Tasks can be filtered by title search, status, and priority.

16. What is the benefit of MVC architecture?
    Answer: It keeps the project organized by separating models, views, and controllers.

17. What happens if the user enters invalid login credentials?
    Answer: The backend returns an authentication error and the user stays on the login page.

18. How would you improve this project in the future?
    Answer: I would add notifications, charts, drag-and-drop boards, and role-based access control.

19. What is the difference between a schema and a model?
    Answer: A schema defines the structure of a document, while a model provides methods to interact with the collection.

20. How would you explain this project in a real interview?
    Answer: I would explain the user flow, architecture, authentication, CRUD operations, and how the app connects React to Express and MongoDB.
