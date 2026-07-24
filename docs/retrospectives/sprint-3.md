# Sprint 3 Retrospective - RSVP, Notifications & Dashboard

**Format used:** Start / Stop / Continue

## What went well
- This was the most interdependent sprint (RSVP feeds notifications, notifications and RSVP both
  feed the dashboard) and it still landed at full velocity, because Sprint 2's validation-first
  habit carried over: capacity enforcement was tested before the RSVP endpoint was wired to the UI.
- Splitting "organising" vs. "attending" into two dashboard queries, rather than one query with a
  role flag, kept each query simple and easy to reason about independently.

## What didn't go well
- Notifications were only tested for the "attendee gets notified" direction; nobody thought to
  check what happens to notifications for an event that gets deleted entirely (do stale
  notifications reference a dead event?). This was flagged but not fully explored until Sprint 4's
  exploratory testing session.

## Adaptation for next sprint
- Continue: vertical feature slices (schema -> API -> tests -> UI) per story, which is what let
  three interlocking features ship in one sprint without integration surprises.
- Start: an explicit "what breaks if X is deleted?" checklist item for any feature that creates
  cross-references between records (events, RSVPs, notifications).

**Velocity:** 18/18 points delivered.
