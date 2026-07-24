# Sprint 2 Retrospective - Event Management

**Format used:** Start / Stop / Continue

## What went well
- Reusing a single `EventForm` component/route for both create and edit (rather than two separate
  forms) kept the frontend smaller and meant a bug fix to one flow automatically fixed the other.
- Server-side payload validation (title/location/start_time required, capacity non-negative) was
  written as a single reusable function and unit-tested directly, rather than duplicated per route.

## What didn't go well
- The organiser-only edit/delete rule (403 if you're not the creator) was only decided during
  implementation, not during planning - it should have been an explicit acceptance criterion on
  US-05/US-06 from the start.

## Adaptation for next sprint
- Continue: writing acceptance criteria as Given-When-Then before coding starts, not just for
  "headline" features but for authorisation edge cases too - this was the gap this sprint.
- Stop: starting a story's implementation before its acceptance criteria are written on the card.

**Velocity:** 14/14 points delivered.
