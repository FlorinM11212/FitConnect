# Sprint 1 Board - Authentication

**Sprint goal:** A user can register and log in, and the session persists across visits.
**Capacity:** 7 story points.

## Board snapshot (end of sprint)

| Backlog | To Do | In Progress | Done |
|---------|-------|-------------|------|
| US-17 (icebox) | | | US-01 Registration (3 pts) |
| US-18 (icebox) | | | US-02 Login (2 pts) |
| US-19 (icebox) | | | US-03 Session persistence (2 pts) |

## Sprint tasks

- [x] Design `users` schema (id, name, email, password_hash, created_at)
- [x] Implement `POST /api/auth/register` with bcrypt hashing and validation
- [x] Implement `POST /api/auth/login` issuing a signed JWT
- [x] Implement `GET /api/auth/me` for session verification
- [x] Write Jest tests for register/login/me (happy path + validation + auth failures)
- [x] Write BDD scenarios: successful registration, duplicate email rejected
- [x] Frontend: API client, auth context, protected routes, login/register pages, nav bar

**Outcome:** All planned stories completed. Velocity: 7/7 points.
