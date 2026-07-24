# Agile Risk Board - FitConnect MVP

Reviewed at the start of every sprint (part of Sprint Planning) and revisited in each Retrospective.
Likelihood and Impact scored 1 (low) - 5 (high); Exposure = Likelihood x Impact.

| ID | Risk | Likelihood | Impact | Exposure | Mitigation | Owner | Status |
|----|------|:---:|:---:|:---:|------------|-------|--------|
| R-01 | 8-week deadline is too tight to deliver all desired features | 4 | 5 | 20 | Strict MoSCoW prioritisation at Sprint 0; optional features (US-17/18/19) pushed to icebox; scope frozen after Sprint 0 | Whole team | Mitigated - scope held, 0 stories descoped mid-project |
| R-02 | Native database driver (`better-sqlite3`) fails to build on a team member's machine (missing Python/build tools) | 3 | 3 | 9 | Discovered in Sprint 0 spike; switched to a dependency-free JSON file store for the MVP, removing the native build step entirely | Backend dev | Realised in Sprint 0, mitigated same day |
| R-03 | Capacity-limited events could be overbooked under concurrent RSVPs (race condition) | 2 | 4 | 8 | Server-side capacity check on every RSVP request (never trust the client count); covered by a dedicated Jest test | Backend dev | Mitigated |
| R-04 | Frontend and backend contracts drift (frontend expects fields the API doesn't return) | 3 | 3 | 9 | Discovered in Sprint 4 integration testing (missing `is_owner`/`is_attending`); fixed immediately, full regression re-run | Both devs | Realised in Sprint 4, mitigated |
| R-05 | Two-person team means a single absence stalls a sprint | 2 | 4 | 8 | Daily async stand-up notes in the team channel; tasks split by vertical feature slice so either dev can pick up the other's area | Whole team | Monitored, did not materialise |
| R-06 | Client (FitConnect) changes requirements mid-sprint | 2 | 3 | 6 | Sprint Review after every sprint to confirm direction with the "client" (module tutor/marking brief) before the next sprint starts | Product owner role | Monitored, did not materialise |
| R-07 | Notification volume becomes noisy/spammy as event popularity grows | 2 | 2 | 4 | Deferred - flagged as a Sprint 5+ concern (post-MVP), not addressed in this delivery | Backend dev | Accepted (out of MVP scope) |
| R-08 | No password reset flow if a user is locked out | 3 | 2 | 6 | Accepted for MVP; documented as a known gap, not a core client requirement | Backend dev | Accepted (out of MVP scope) |

## How this board was used

- Reviewed risk-by-risk at the top of each Sprint Planning session, before pulling in new backlog
  items - a risk with rising exposure could pull mitigation work ahead of a feature.
- R-02 is the clearest example of the board doing its job: it converted an environment risk found
  in a five-minute Sprint 0 spike into a same-day architecture decision, instead of losing a full
  sprint to a broken toolchain mid-project.
- R-04 shows the same pattern one sprint later: an integration risk was caught by testing before
  the demo, not after it.
