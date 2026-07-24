# Sprint 3 Board - RSVP, Notifications & Dashboard

**Sprint goal:** Users can RSVP to events within capacity, get notified of changes, and see a
personal dashboard of what they're organising vs. attending.
**Capacity:** 18 story points.

## Board snapshot (end of sprint)

| To Do | In Progress | Done |
|-------|-------------|------|
| | | US-08 RSVP going (3 pts) |
| | | US-09 Cancel RSVP (2 pts) |
| | | US-10 Capacity enforcement (3 pts) |
| | | US-11 In-app notifications (5 pts) |
| | | US-12 Dashboard (5 pts) |

## Sprint tasks

- [x] Design `rsvps` and `notifications` schemas
- [x] Implement `POST/DELETE /api/events/:id/rsvp` with capacity check
- [x] Implement notification side-effects on event update/cancel and on new RSVP
- [x] Implement `GET/POST /api/notifications` (list, mark-as-read)
- [x] Implement `GET /api/dashboard` (organising vs. attending split)
- [x] Jest tests: RSVP join/cancel, capacity rejection, dashboard segregation, notification triggers
- [x] Frontend: dashboard page, notification bell with polling + unread badge

**Outcome:** All planned stories completed. Velocity: 18/18 points - the highest-risk sprint
(most interdependent features) landed on schedule; see retrospective for how the team managed load.
