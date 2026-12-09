# Internship Application Tracker

A full-stack MERN application that helps students manage and track their internship applications in one place.

## Features

- Add, view, edit, and delete internship applications.
- Track application status: Applied, Interview, Selected, and Rejected.
- Search applications by company name and job role.
- Filter applications by status.
- Dashboard statistics for application progress.
- Responsive user interface.
- MongoDB database integration.
- Backend validation and error handling.

## Technologies Used

**Frontend**
- React
- Vite
- JavaScript
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Development and Testing**
- Git and GitHub
- CodeZero
- Codex CLI
- Node.js built-in test runner

## Project Architecture

```text
Internship Application Tracker/
│
├── client/
│   ├── screenshots/
│   ├── src/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the repository

```bash
git clone https://github.com/praneeth476/internship-application-tracker
cd internship-application-tracker
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

### 3. Configure the frontend

Create `client/.env` using `client/.env.example` as a reference.

Configure:

```env
VITE_API_URL=http://localhost:5000/api/applications
```

Install frontend dependencies:

```bash
cd ../client
npm install
```

### 4. Run the application

Start the backend in one terminal:

```bash
cd server
npm run dev
```

Start the frontend in another terminal:

```bash
cd client
npm run dev
```

Open:

http://localhost:5173

## API Endpoints

| Method | Endpoint                | Description           |
|--------|-------------------------|-----------------------|
| GET    | `/api/applications`     | Get all applications  |
| GET    | `/api/applications/:id` | Get one application   |
| POST   | `/api/applications`     | Create an application |
| PUT    | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Testing

Run backend model validation tests:

```bash
cd server
npm test
```

The automated tests cover:
- Required field validation.
- Invalid application status.
- Valid application data.

Build the frontend:

```bash
cd client
npm run build
```

## AI Tool Usage

CodeZero was used to:
- Explore the project structure and understand the application architecture.
- Review the implementation and identify potential improvements.
- Examine backend validation, error handling, and configuration.

Codex CLI was made available as the coding agent in the CodeZero environment. Some file-writing operations through that environment failed, so the application code and fixes were implemented manually and verified by running the application and tests.

## Limitations

- Authentication and user-specific accounts are not implemented.
- The current application is intended as a demonstration project.
- The backend API should be secured before public production deployment.

## GitHub Repository

[View Source Code on GitHub](https://github.com/praneeth476/internship-application-tracker)

## Screenshots and Demo

### Dashboard
![Internship Tracker Dashboard](client/screenshots/dashboard.png)

### Add Application Form
![Add Application Form](client/screenshots/add-application.png)

### Application List
![Application List](client/screenshots/application-list.png)

### Search and Filtering
![Search and Filtering](client/screenshots/search-filter.png)

### Live Demo
Not deployed yet. A live demo link will be added after deployment.

## Author

Developed as a MERN stack internship assessment project.