# Sprint 4 Retrospective - Testing, Hardening & Polish

**Format used:** Start / Stop / Continue

## What went well
- Writing Jest tests and Cucumber BDD scenarios in the same sprint surfaced the `is_owner`/
  `is_attending` gap (R-04) immediately during frontend integration, rather than at the live demo.
- The fix was small (add two derived fields to one serialiser function) precisely because the
  event data already flowed through a single function - a payoff from the "one function, tested
  once" approach used since Sprint 2.

## What didn't go well
- Exploratory testing (see [`testing-strategy.md`](../testing-strategy.md)) found that a
  notification created before its event is deleted keeps referencing the deleted event's ID. The
  UI still renders the notification text correctly (the message is a static string captured at
  creation time), so it is not user-facing, but it is a known data-integrity gap.

## Adaptation for next sprint (post-MVP backlog)
- Log the gap above as a new backlog item for any future work beyond the MVP: either cascade-clean
  notifications on event deletion, or accept it as permanent history ("this event you attended was
  cancelled") - a product decision for FitConnect, not just a technical one.
- Continue: running a short, unscripted exploratory testing pass at the end of every sprint in
  addition to the automated suite - it is what caught this, and Sprint 3's notification-lifecycle
  gap before it.

**Velocity:** 13/13 points delivered. MVP feature-complete, tested, and ready for the sprint
review / client demo.
