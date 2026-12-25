# ApplyTrack — Job Application Tracker

ApplyTrack is a MERN application for organising a job search. Users can add, view,
edit, search, filter and delete job applications, track their status, and see a
dashboard summary of their progress.

## Features

- Record company, role, location, job type, status, dates, job link and notes.
- Search applications by company, role or location and filter by status.
- View application counts and a chart summarised by status.
- Store application records in MongoDB.

## Technology

- **Frontend:** React 18, Vite, Axios, Recharts
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose

## Architecture

The frontend is in `client/` and the Express API is in `server/`. React components
render the application form, table and dashboard. The frontend service in
`client/src/services/applicationService.js` uses Axios to send JSON requests to
the API URL configured by `VITE_API_URL`.

Express accepts requests under `/api`, applies JSON parsing and CORS, then passes
application requests through `server/routes/applicationRoutes.js` to the
controllers. The controllers use the Mongoose `Application` model to read or
change MongoDB records. The API returns JSON, which the React app uses to update
the table and dashboard.

The backend connects to MongoDB before it starts listening. `CLIENT_ORIGIN`
controls which frontend origin is allowed by CORS. This starter is single-user:
it has no login or per-user data separation.

## Project structure

```text
ApplyTrack/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Application form, table and stat card
│   │   ├── pages/          # Dashboard
│   │   ├── services/       # Axios API calls
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   └── package.json
├── server/                 # Express API
│   ├── config/             # MongoDB connection
│   ├── controllers/        # API request handlers
│   ├── middleware/         # Not-found and error handling
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API routes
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

Copy `.env.example` to `.env` in the `server/` directory and set `MONGODB_URI`
to your MongoDB connection string. For a local database, use a value such as
`mongodb://127.0.0.1:27017/applytrack`.

Start the API:

```bash
npm run dev
```

By default, the API runs at `http://localhost:5000`.

### 2. Frontend

Open a second terminal:

```bash
cd client
npm install
```

Copy `.env.example` to `.env` in the `client/` directory if you need to set a
different API address. Start the frontend:

```bash
npm run dev
```

Vite prints the local frontend address, usually `http://localhost:5173`.

### Environment variables

The example files contain placeholders or local development values. Create local
`.env` files from them and replace values as needed. Do not commit secrets.

| Variable | Used by | Example | Purpose |
|---|---|---|---|
| `PORT` | Backend | `5000` | Port used by the Express API. Defaults to `5000` if omitted. |
| `MONGODB_URI` | Backend | `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/applytrack?retryWrites=true&w=majority` | MongoDB connection string. Use a real, private credential locally; the value above is only a placeholder. |
| `CLIENT_ORIGIN` | Backend | `http://localhost:5173` | Frontend origin allowed by CORS. |
| `NODE_ENV` | Backend | `development` | Runtime environment; production error responses hide internal error details. |
| `VITE_API_URL` | Frontend | `http://localhost:5000/api` | Base URL used by Axios for API requests. Defaults to this local URL if omitted. |

## API endpoints

The API base path is `/api`. Successful responses are JSON.

| Method | Endpoint | Purpose | Successful response |
|---|---|---|---|
| `GET` | `/api/health` | Check that the API is running. | `200 OK` |
| `GET` | `/api/applications` | List applications, newest first. | `200 OK` with an array |
| `GET` | `/api/applications/:id` | Retrieve one application by MongoDB ID. | `200 OK` with an application |
| `POST` | `/api/applications` | Create an application. | `201 Created` with the saved application |
| `PUT` | `/api/applications/:id` | Update an application. | `200 OK` with the updated application |
| `DELETE` | `/api/applications/:id` | Delete an application. | `200 OK` with a confirmation message |

`GET /api/applications` accepts optional `search` and `status` query parameters.
Search checks company, role and location without case sensitivity. `status`
values are `Applied`, `Interview`, `Selected`, `Rejected` and `On Hold`.

For example:

```text
GET /api/applications?search=engineer&status=Interview
```

Create and update requests use JSON. The required fields are `company`, `role`
and `appliedDate`; optional fields are `location`, `jobType`, `status`,
`interviewDate`, `jobLink` and `notes`. Job types are `Full-time`, `Internship`,
`Part-time` and `Contract`.

Example request body:

```json
{
  "company": "Example Company",
  "role": "Software Engineer",
  "location": "Remote",
  "jobType": "Full-time",
  "status": "Applied",
  "appliedDate": "2026-12-25",
  "interviewDate": null,
  "jobLink": "https://example.com/jobs/123",
  "notes": "Applied through the company website."
}
```

Invalid IDs return `400 Bad Request`; valid IDs with no matching application
return `404 Not Found`. Schema validation errors return `400 Bad Request`.

## Manual testing

The following manual checks were performed successfully: CRUD operations, status
changes, dashboard statistics and MongoDB persistence. No automated test results
are claimed.

| Check | Steps | Expected result |
|---|---|---|
| Add | Add an application with company, role and applied date; leave optional fields blank. | The application appears once in the table and is saved in MongoDB. |
| Read and reload | Refresh the page after adding an application. | The application is loaded again from MongoDB. |
| Edit | Change an application’s details and save. | The existing row reflects the changes; no duplicate is created. |
| Delete | Delete an application and confirm the prompt. | The row disappears and remains absent after refresh. |
| Cancel delete | Choose Delete, then cancel the confirmation. | The application remains unchanged. |
| Change status | Edit an application and select each available status. | The saved badge and dashboard counts/chart reflect the new status. |
| Dashboard | Compare counts with a known set of applications in different statuses. | Total, Interviews, Selected and Awaiting response counts match the records. Awaiting response counts Applied plus On Hold. |
| Invalid form | Submit with a required field missing. | Browser validation prevents submission; no record is saved. |
| API validation | Send an invalid status or malformed date directly to the API. | The API returns a validation error and does not save the invalid record. |

## CodeZero usage

The following genuine CodeZero activities were completed for this assessment:

1. **Frontend and backend code review:** Reviewed the React interface and
   Express/Mongoose implementation for potential bugs, validation gaps and
   improvement areas.
2. **Testing scenario analysis:** Identified manual scenarios and expected
   outcomes for adding, editing and deleting applications, changing statuses,
   dashboard statistics, MongoDB persistence and invalid submissions.
3. **README documentation review:** Compared the existing README with the
   assessment requirements and identified documentation gaps before updating
   this guide.

## Before publishing

- Do not commit `.env` files or database credentials.
- Configure production environment variables, including the MongoDB URI,
  frontend origin and API URL.
- This starter version has no login or user-specific data separation. Do not
  store sensitive personal information in a public deployment.
- Add your own screenshots to the `screenshots/` folder if required. No
  screenshots are included or claimed here.
