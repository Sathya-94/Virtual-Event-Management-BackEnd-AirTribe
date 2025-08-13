# Virtual Event Management API

A Node.js/Express backend for managing virtual events with secure authentication, role-based authorization, event CRUD, and attendee registrations. Uses in-memory data structures and sends registration emails (SMTP or Ethereal fallback in development).

## Features
- Secure authentication with bcrypt (password hashing) and JWT (sessions)
- Roles: organizer and attendee
- Events: create, read, update, delete (organizers only; owner checks for updates/deletes)
- Registrations: attendees register for events; view their registrations
- In-memory models for users and events (no external DB required)
- Email on successful registration (Ethereal preview links in dev)
- Automated tests (tap + supertest) and a Windows CMD end-to-end script

## Tech Stack
- Node.js (JavaScript), Express
- bcryptjs, jsonwebtoken, nodemailer
- tap, supertest

## Project Structure
```
.
├─ server.js                # App entry; exports Express app for tests
├─ src/
│  ├─ routes/               # API routes
│  ├─ controllers/          # Business logic per route
│  ├─ models/               # In-memory data stores
│  ├─ middleware/           # Auth and role guards
│  └─ utils/                # JWT + email helpers
├─ test-cases/
│  └─ server.test.js        # Automated tests (tap + supertest)
├─ scripts/                 # (removed; tests use tap/supertest)
├─ example.env              # Environment template
└─ package.json
```

## Requirements
- Node.js 18+ (LTS recommended)

## Setup
1) Install dependencies
```bash
npm install
```

2) Create environment file
```bash
# PowerShell
Copy-Item example.env .env
# or Command Prompt
copy example.env .env
```

## Run
- Development (with nodemon):
```bash
npm run dev
```
- Production:
```bash
npm start
```
- Health check: GET http://localhost:3000/health → `{ "status": "ok" }`

## Environment Variables
- PORT: server port (default 3000)
- JWT_SECRET: secret used to sign JWTs
- JWT_EXPIRES_IN: token TTL (e.g., `1h`)
- BCRYPT_SALT_ROUNDS: bcrypt cost factor (e.g., `10`)
- SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM: SMTP settings
  - If SMTP is not provided, an Ethereal account is used and a preview URL is printed to the console

See `example.env` for a template.

## REST API Summary
- POST `/register` — Register user; body: `{ name, email, password, role: 'organizer'|'attendee' }`
- POST `/login` — Login; body: `{ email, password }`
- GET `/events` — List events (auth)
- GET `/events/:id` — Get event (auth)
- POST `/events` — Create event (auth: organizer)
- PUT `/events/:id` — Update event (auth: organizer + owner)
- DELETE `/events/:id` — Delete event (auth: organizer + owner)
- POST `/events/:id/register` — Register current user for event (auth)
- GET `/me/events` — List events owned by or registered to current user (auth)

Authorization header for protected endpoints:
```
Authorization: Bearer <JWT>
```

## Testing
- Run tests (tap + supertest):
```bash
npm run test
```

## Data Storage
- All data (users, events, participants) is stored in memory and resets on server restart.

## Security Notes
- Use a strong `JWT_SECRET` in production
- Configure a real SMTP provider for production email
- Consider replacing in-memory models with a persistent database

## License
MIT (add a LICENSE file if publishing publicly)
