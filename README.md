# ApplyTrack – Job Application Tracker

ApplyTrack is a small full-stack application for keeping job applications organised.
You can add, update, search, filter and delete applications, and see a quick summary
of your application progress.

## Technology
- React + Vite
- Node.js + Express
- MongoDB + Mongoose
- Axios
- Recharts

## Project structure
```text
ApplyTrack/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   └── package.json
├── server/                 # Express API
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
└── README.md
```

## Requirements
- Node.js (current LTS recommended)
- npm
- A MongoDB Atlas database or local MongoDB instance

## Setup

### 1. Backend
```bash
cd server
npm install
```
Copy `.env.example` to `.env` and set `MONGODB_URI`.
For a local database, a connection string can look like:
`mongodb://127.0.0.1:27017/applytrack`

Start the API:
```bash
npm run dev
```
The API runs at `http://localhost:5000`.

### 2. Frontend
Open a second terminal:
```bash
cd client
npm install
```
Copy `.env.example` to `.env` if needed. The default API address is
`http://localhost:5000/api`.

Start React:
```bash
npm run dev
```
Vite prints the local frontend address, usually `http://localhost:5173`.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/applications` | List applications; supports `search` and `status` query parameters |
| GET | `/api/applications/:id` | Get one application |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |
| GET | `/api/health` | API health check |

## Application fields
Company, role, location, job type, application status, applied date, interview date,
job link and notes.

## Before publishing
- Do not commit `.env` files or database credentials.
- Test create, read, update, delete, search and filtering.
- Add your own screenshots to the `screenshots/` folder.
- Document your real Code0 usage: prompt/task, what you accepted or changed,
  how you tested the result, and the outcome. Do not claim activities you did not do.

## Current scope and limitations
This starter version is a single-user tracker without login or user-specific data
separation. Do not store sensitive personal information in a public deployment.
