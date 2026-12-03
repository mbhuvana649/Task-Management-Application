Task Management Application

About the Project

Task Management Application is a full-stack web application that allows users to manage their daily tasks efficiently. Users can register, log in, create tasks, view tasks, update task details, and delete tasks.

Key Features

- User Registration and Login
- JWT Authentication and Authorization
- Protected Task Routes
- Create, Read, Update and Delete Tasks (CRUD)
- View Individual Tasks
- Update Task Status
- Input Validation
- Error Handling
- User-specific Authentication

Technologies Used

Frontend

- HTML
- CSS
- JavaScript

Backend

- Node.js
- Express.js

Authentication

- JSON Web Token (JWT)
- bcryptjs

Storage

- In-memory JavaScript arrays

API Testing

- Postman

Installation and Setup

1. Clone the repository:
   
   git clone https://github.com/mbhuvana649/Task-Management-Application.git

2. Navigate to the project folder.

3. Install the dependencies:
   
   npm install

4. Start the backend server:
   
   npm start

5. Open the frontend in your browser using the project's HTML file or Live Server.

API Endpoints

Method| Endpoint| Description
POST| /api/auth/register| Register a new user
POST| /api/auth/login| Login user
GET| /api/tasks| Get all tasks
GET| /api/tasks/:id| Get a task by ID
POST| /api/tasks| Create a new task
PUT| /api/tasks/:id| Update a task
DELETE| /api/tasks/:id| Delete a task

Note: Task API endpoints require JWT Bearer Token authentication.

Testing

The following functionalities were tested using Postman and the web application:

- User registration
- User login
- Multiple user account registration and login
- JWT authentication and authorization
- Create, Read, Update and Delete operations
- Task status updates
- Invalid login credentials
- Missing authentication token
- Invalid JWT token
- Input validation

Project Status

The core features of the Task Management Application have been implemented and tested successfully.

Limitations

- Data is stored in in-memory JavaScript arrays.
- Data will not persist after restarting the backend server.
- A database can be integrated in the future.

Author

Developed as a Full Stack Development Project.