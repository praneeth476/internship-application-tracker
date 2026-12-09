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

## AI Tool Usage – CodeZero Experience

I used CodeZero AI IDE by Frigga Labs with Codex CLI as the selected coding agent during the development of this project.

CodeZero helped me understand the project structure, plan implementation tasks, and review the code. I independently implemented and tested the changes.

### Specific Development Tasks

**1. Project Structure and Architecture Analysis**
- Used CodeZero to inspect the React frontend and Express backend structure.
- It helped me understand the relationship between frontend services, backend routes, controllers, models, and MongoDB.
- I independently verified the project files and understood the request flow.

**2. Backend CRUD Implementation Planning**
- Asked CodeZero to review the backend and suggest an implementation plan for CRUD operations.
- It helped identify the required model, controller, and route structure.
- CodeZero's file-writing operation encountered an environment error, so I implemented the files manually.
- I independently tested Create, Read, Update, and Delete operations using PowerShell requests.

**3. Code Review and Backend Improvements**
- Used CodeZero for a read-only review of the backend implementation.
- It identified improvement areas involving request validation, error handling, update-field restrictions, and environment configuration.
- I manually implemented these improvements and verified them using valid and invalid API requests.

**4. Testing Strategy and Validation**
- Used CodeZero's review to identify gaps in automated backend testing.
- Added tests using Node.js's built-in test runner and Mongoose model validation.
- Independently ran `npm test` and confirmed that all three tests passed.

### What I Learned

CodeZero helped me understand the application architecture, identify implementation improvements, and plan testing activities. I also learned to verify AI-generated suggestions independently rather than accepting them without testing.

Not all file-writing operations through CodeZero succeeded, so I manually implemented the required code and verified the final application.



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