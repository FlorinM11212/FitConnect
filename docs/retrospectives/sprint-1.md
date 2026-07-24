# Sprint 1 Retrospective - Authentication

**Format used:** Start / Stop / Continue

## What went well
- Choosing JWT over session cookies early avoided a rework later, since the frontend is a
  separate single-page app hitting a stateless API.
- Writing the Jest tests for `/api/auth` alongside the routes (not after) made the validation
  rules (email format, password length, duplicate email) explicit and easy to verify.

## What didn't go well
- The `better-sqlite3` native dependency failed to install (missing Python for `node-gyp`) partway
  through the sprint, costing time that had been planned for the login endpoint.

## Adaptation for next sprint
- Switched persistence to a dependency-free JSON file store (see [`risk-register.md`](../risk-register.md)
  R-02) rather than spending further sprint time fixing the local build toolchain. This is a
  deliberate MVP trade-off: acceptable for an 8-week client prototype on a tight budget, revisited
  if FitConnect commissions further work post-MVP.
- Agreed to timebox environment/tooling problems to 30 minutes before escalating to a workaround,
  rather than letting a blocked task silently eat sprint capacity.

**Velocity:** 7/7 points delivered.
