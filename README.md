# Student Result System

A full-stack student result management application for storing, managing, and viewing academic results. The project includes role-based login, an admin dashboard for result management, student result lookup, GPA tools, analytics views, and a responsive React interface backed by an Express and MongoDB API.

## Features

- Role-based access for admins and students
- Admin result creation, editing, deletion, and dashboard management
- Student result lookup by assigned roll number
- Subject-wise marks, grades, semester, and GPA tracking
- GPA trend, rank percentile, GPA calculator, subject analytics, and bulk marks tools
- Light and dark theme support
- Toast notifications, loading states, and accessible navigation helpers
- Demo mode with seeded credentials when MongoDB is unavailable
- REST API with health check and MongoDB connection status

## Tech Stack

**Frontend**
- React 19
- Vite
- Tailwind CSS
- Lucide React
- Vitest and Testing Library

**Backend**
- Node.js
- Express
- MongoDB
- Mongoose
- bcryptjs
- CORS

## Project Structure

```text
student-result-system/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/     # App pages, analytics, and reusable UI
│   │   ├── api.js          # API base URL configuration
│   │   ├── App.jsx         # Main application shell
│   │   └── main.jsx
│   └── package.json
├── server/                 # Express API
│   ├── models/             # Mongoose models
│   ├── routes/             # Auth and result routes
│   ├── demoData.js         # Demo users/results
│   ├── server.js           # API entrypoint
│   └── package.json
└── package.json            # Root scripts
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- MongoDB running locally, or a MongoDB connection string

### Installation

Install dependencies from the project root:

```bash
npm install
npm --prefix client install
npm --prefix server install
```

The included `node_modules` folders may already be present in the downloaded project, but running the install commands is recommended when setting up on a new machine.

### Environment Variables

The backend uses a local MongoDB database by default:

```text
mongodb://127.0.0.1:27017/resultDB
```

To use a custom database, set `MONGO_URI` before starting the server:

```bash
MONGO_URI="mongodb://127.0.0.1:27017/resultDB" npm start
```

The frontend proxies `/api` requests to the backend during development. For a deployed frontend, set:

```text
VITE_API_URL=https://your-api-domain.com
```

## Running the App

Start both the backend and frontend from the root directory:

```bash
npm start
```

The app runs at:

- Frontend: `http://127.0.0.1:3000`
- Backend: `http://localhost:5002`
- Health check: `http://localhost:5002/api/health`

You can also run each service separately:

```bash
npm run start:server
npm run start:client
```

## Demo Accounts

When MongoDB is connected, the server seeds the demo users and one demo result if they do not already exist. If MongoDB is unavailable, the app falls back to read-only demo mode.

| Role | Username | Password | Notes |
| --- | --- | --- | --- |
| Admin | `admin` | `admin123` | Can manage results when MongoDB is connected |
| Student | `student` | `student123` | Assigned to roll number `ST001` |

## Available Scripts

Run these from the root directory:

| Command | Description |
| --- | --- |
| `npm start` | Starts the Express API and Vite frontend together |
| `npm run start:server` | Starts only the backend API |
| `npm run start:client` | Starts only the frontend app |
| `npm run build` | Builds the frontend for production |
| `npm test` | Runs the frontend test suite |

Client-only scripts are also available from `client/`:

```bash
npm run dev
npm run build
npm test
```

## API Overview

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Returns API and database status |
| `POST` | `/api/auth/login` | Logs in an admin or student |
| `POST` | `/api/auth/register` | Registers a user when MongoDB is connected |
| `GET` | `/api/results` | Lists all results |
| `GET` | `/api/results/:roll` | Fetches a result by roll number |
| `POST` | `/api/results/add` | Creates a new result |
| `PUT` | `/api/results/:id` | Updates result metadata |
| `DELETE` | `/api/results/:id` | Deletes a result |

## Testing and Build

Run the test suite:

```bash
npm test
```

Create a production frontend build:

```bash
npm run build
```

The production build is written to `client/dist/`.

## Notes

- Demo mode is read-only for result creation, updates, deletion, and registration.
- The Vite development server is configured to run on `127.0.0.1:3000`.
- The Express API listens on port `5002` unless `PORT` is set.
- Student sessions are stored in browser `localStorage`.

## License

This project is currently marked as `ISC` in the server package metadata.
