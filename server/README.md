# Tasks Manager API

The backend behind the Tasks Manager app: **Node.js, Express and MongoDB (Mongoose)**.
It stores the tasks, the lists (categories) and the sticky notes that the front
end used to keep in `localStorage`.

```
src/
  index.js              entry point for Vercel (exports the Express app)
  local.js              local server: npm start
  app.js                express app: middleware, routes, error handling
  config/db.js          mongoose connection (cached between requests)
  models/               Task, Note, List schemas
  controllers/          request handlers, one file per resource
  routes/               URL -> controller mapping
  utils/validators.js   input validation, returns readable error messages
  middleware/           central error handler
```

## Endpoints

| Method | Path | What it does |
| --- | --- | --- |
| GET | `/api/health` | Service and database status |
| GET | `/api/tasks` | All tasks. Optional `?category=work`, `?completed=true` |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks/:id` | One task |
| PATCH | `/api/tasks/:id` | Update any of `title`, `category`, `priority`, `dueDate`, `completed` |
| PATCH | `/api/tasks/:id/toggle` | Flip a task between done and not done |
| DELETE | `/api/tasks/:id` | Delete one task |
| DELETE | `/api/tasks` | Delete every task. Optional `?category=work` |
| GET | `/api/notes` | All sticky notes |
| POST | `/api/notes` | Create a sticky note |
| GET | `/api/notes/:id` | One sticky note |
| PATCH | `/api/notes/:id` | Update `header`, `description` or `color` |
| DELETE | `/api/notes/:id` | Delete one sticky note |
| DELETE | `/api/notes` | Delete every sticky note |
| GET | `/api/lists` | All lists |
| POST | `/api/lists` | Create a list |
| DELETE | `/api/lists/:id` | Delete one list |

A task looks like this:

```json
{
  "id": "6758a1c2f0b3d4e5a6b7c8d9",
  "title": "Write the API",
  "category": "work",
  "priority": "medium",
  "dueDate": "2026-12-20T00:00:00.000Z",
  "completed": false,
  "createdAt": "2026-12-09T19:46:30.558Z",
  "updatedAt": "2026-12-09T19:46:30.558Z"
}
```

`priority` is one of `low`, `medium`, `high`. `dueDate` is a date or `null`.
Invalid input returns `400` with `{ "errors": ["..."] }`, a missing record
returns `404`, and a successful create returns `201`.

Example request:

```bash
curl -X POST https://YOUR-API-URL/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Write the API", "category": "work", "priority": "high"}'
```

## Run it locally

```bash
cd server
npm install
cp .env.example .env      # then put your MongoDB connection string in it
npm start                 # http://localhost:4000
```

For the front end, set `API_BASE_URL` at the top of `js/index.js` to
`http://localhost:4000/api` while developing locally.

## Environment variables

| Name | Required | What it is |
| --- | --- | --- |
| `MONGODB_URI` | yes | MongoDB connection string (a free Atlas cluster works) |
| `PORT` | no | Port for the local server, default `4000` |
| `CLIENT_ORIGIN` | no | Allowed origin for CORS, default `*` (fine for a demo) |

`.env` is git ignored. On Vercel the same values are set as project
environment variables, and the file `src/index.js` is what Vercel runs as a
single serverless function.
