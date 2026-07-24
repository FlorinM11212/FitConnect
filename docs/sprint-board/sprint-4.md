# Sprint 4 Board - Testing, Hardening & Polish

**Sprint goal:** Harden the MVP with automated tests, fix integration bugs found while wiring the
UI to the API, and polish the interface ahead of the client demo.
**Capacity:** 13 story points.

## Board snapshot (end of sprint)

| To Do | In Progress | Done |
|-------|-------------|------|
| | | US-13 Jest unit/integration suite (5 pts) |
| | | US-14 Cucumber BDD scenarios (3 pts) |
| | | US-16 Fix missing is_owner/is_attending flags (2 pts) |
| | | US-15 UI/UX polish (3 pts) |

## Sprint tasks

- [x] Write Jest suites for auth, events, RSVP, dashboard, notifications (16 tests)
- [x] Write Cucumber feature files + step definitions for registration and RSVP (5 scenarios)
- [x] Bug found during frontend integration: event API did not tell the frontend whether the
      viewer owned the event or had RSVP'd, so the UI could not decide which action button to
      render. Fixed by adding `is_owner`/`is_attending` to the event serialiser.
- [x] Full regression pass: 16/16 Jest tests, 5/5 Cucumber scenarios green after the fix
- [x] Manual exploratory testing session (see `testing-strategy.md`)
- [x] UI pass: consistent card layout, category filter, responsive grid, dark-mode support

**Outcome:** All planned stories completed. Velocity: 13/13 points. MVP feature-complete and
demo-ready.
