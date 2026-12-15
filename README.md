# Full Stack App with React and a REST API

## Project Overview

This full-stack web application allows users to browse, create, update, and delete educational courses through a course management directory.

The application integrates a React frontend with a REST API built using Node.js, Express, Sequelize, and SQLite. It incorporates user authentication, protected routes, conditional rendering, and form validation to provide a functional and user-friendly experience.

This project was developed as the final project for the Treehouse Full Stack JavaScript Techdegree.

## Features

- Browse available courses.
- View individual course details.
- Create a new user account.
- Sign in and sign out.
- Create, update, and delete courses.
- Conditionally display course management buttons based on ownership.
- Protect routes from unauthenticated users.
- Display form validation and error messages.
- Render course descriptions and materials using Markdown.
- Confirm course deletion before permanently removing a course.
- Communicate with a REST API using asynchronous HTTP requests.

## Technologies Used

### Frontend

- React
- React Router
- React Context API
- React Markdown
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite

### Backend

- Node.js
- Express.js
- Sequelize ORM
- SQLite
- REST API
- Basic Authentication
- bcrypt
- CORS

### Development Tools

- Visual Studio Code
- Postman
- Git
- GitHub
- npm

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/fabi01a/full_stack_app_with_react_and_a_rest_api.git
cd full_stack_app_with_react_and_a_rest_api
```

### 2. Set up the REST API

Navigate to the API directory and install the dependencies:

```bash
cd api
npm install
npm start
```

The API runs at:

```text
http://localhost:5000
```

### 3. Set up the React client

Open a separate terminal from the project's root directory:

```bash
cd client
npm install
npm run dev
```

The React application is typically available at:

```text
http://localhost:5173
```

Both the API and React development servers must be running simultaneously.

## REST API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/users | Retrieve the authenticated user |
| POST | /api/users | Create a new user |
| GET | /api/courses | Retrieve all courses |
| GET | /api/courses/:id | Retrieve a specific course |
| POST | /api/courses | Create a new course |
| PUT | /api/courses/:id | Update an existing course |
| DELETE | /api/courses/:id | Delete an existing course |

## Authentication and Authorization

The application uses HTTP Basic Authentication and the React Context API to manage user authentication.

- Passwords are hashed using bcrypt.
- Authentication state is shared across React components.
- Private routes restrict access to course creation and update pages.
- Course management buttons are displayed only to the authenticated course owner.
- Authenticated requests are sent to the API when creating, updating, or deleting courses.
