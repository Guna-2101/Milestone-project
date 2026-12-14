Task Management System

Project Description

The Task Management System is a backend application developed using Node.js, Express.js and MongoDB.

This project helps users create, view, update, delete, search and manage tasks easily. It also provides task filtering, sorting and pagination features.

Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- Postman
- Visual Studio Code

Project Features

- Create new tasks
- View all tasks
- View a single task
- Update existing tasks
- Delete tasks
- Search tasks by title and description
- Filter tasks by status
- Filter tasks by priority
- Sort tasks
- Pagination
- Task summary
- Input validation
- Error handling
- MongoDB database connection

Task Details

Each task contains:

- Title
- Description
- Status
- Priority
- Due Date
- Created Date
- Updated Date

Task Status

- Pending
- In Progress
- Completed

Task Priority

- Low
- Medium
- High

Project Folder Structure

Task Management System/
│
├── config/
│   └── database.js
│
├── controllers/
│   └── task controllers.js
│
├── models/
│   └── task.js
│
├── routes/
│   └── taskroutes.js
│
├── node_modules/
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js

Installation and Setup

1. Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_URL

2. Navigate to Project Folder

cd "Task Management System"

3. Install Dependencies

npm install

4. Configure Environment Variables

Create a ".env" file in the main project folder.

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task_management

You can also use your MongoDB Atlas connection string.

5. Start the Application

npm run dev

The server will run at:

http://localhost:5000

API Endpoints

Base URL:

http://localhost:5000/api/tasks

Method| Endpoint| Description
POST| /api/tasks| Create a task
GET| /api/tasks| Get all tasks
GET| /api/tasks/:id| Get a single task
PUT| /api/tasks/:id| Update a task
DELETE| /api/tasks/:id| Delete a task
GET| /api/tasks/summary| Get task summary

Search and Filtering

Search Tasks

GET /api/tasks?search=Node

Filter by Status

GET /api/tasks?status=Pending

Filter by Priority

GET /api/tasks?priority=High

Sort Tasks

GET /api/tasks?sort=createdAt&order=desc

Pagination

GET /api/tasks?page=1&limit=5

Testing

All API operations can be tested using Postman.

Test the following operations:

- Create Task (POST)
- Get Tasks (GET)
- Get Single Task (GET)
- Update Task (PUT)
- Delete Task (DELETE)
- Search and Filter Tasks (GET)

Database

MongoDB is used to store task information.

Mongoose is used to define the task schema and communicate with the MongoDB database.

Future Improvements

- User authentication
- User registration and login
- Role-based access
- Frontend integration using React.js
- Task reminders and notifications

Author

Developed as a Task Management System project using Node.js, Express.js and MongoDB.

License

This project is created for educational purposes.
