# Sprint 2 Board - Event Management

**Sprint goal:** An organiser can create, edit and cancel events; any user can browse upcoming events.
**Capacity:** 14 story points.

## Board snapshot (end of sprint)

| To Do | In Progress | Done |
|-------|-------------|------|
| | | US-04 Create event (5 pts) |
| | | US-05 Edit event (3 pts) |
| | | US-06 Cancel event (3 pts) |
| | | US-07 Browse/filter by category (3 pts) |

## Sprint tasks

- [x] Design `events` schema (title, description, category, location, start_time, capacity, created_by)
- [x] Implement `POST /api/events` with payload validation
- [x] Implement `GET /api/events` (upcoming only, sorted) and `GET /api/events/:id`
- [x] Implement `PUT /api/events/:id` and `DELETE /api/events/:id`, organiser-only
- [x] Jest tests: create/list/edit/delete, authorisation checks
- [x] Frontend: events list with category filter, shared create/edit form

**Outcome:** All planned stories completed. Velocity: 14/14 points.

**Carried learning:** organiser-only edit/delete authorisation was originally checked only in the
route handler; the team agreed in sprint planning to keep this logic close to the data layer
rather than duplicating it in the frontend, trusting the API as the source of truth.
