# Agile Testing Strategy

FitConnect follows a three-layer testing pyramid appropriate for an 8-week MVP: fast unit/
integration tests (Jest + Supertest) as the base, BDD acceptance scenarios (Cucumber) as the
executable specification layer, and time-boxed manual exploratory testing at the end of each
sprint to catch what automation doesn't.

## 1. Unit / integration testing (TDD-influenced)

Tests live in [`backend/src/__tests__/`](../backend/src/__tests__/) and run with `npm test`
(16 tests, 4 suites, all green - see Sprint 4 board). Red-Green-Refactor was applied story by
story rather than line by line; the RSVP capacity rule is a representative example:

**Red** - a failing test was written first, describing the rule before the code existed:

```js
it('rejects RSVP once the event is at capacity', async () => {
  // ...create an event with capacity: 1, one attendee RSVPs...
  const secondAttempt = await request(app)
    .post(`/api/events/${eventId}/rsvp`)
    .set('Authorization', `Bearer ${a2}`);

  expect(secondAttempt.status).toBe(409);
});
```

At this point `POST /:id/rsvp` had no capacity check, so the test failed with `200` instead of
`409`.

**Green** - the minimum code to pass was added in
[`backend/src/routes/events.js`](../backend/src/routes/events.js):

```js
if (event.capacity > 0) {
  const going = attendeeCount(event.id);
  const alreadyGoing = existing && existing.status === 'going';
  if (going >= event.capacity && !alreadyGoing) {
    return res.status(409).json({ error: 'This event is at full capacity' });
  }
}
```

**Refactor** - `attendeeCount()` was extracted as a shared helper so the same capacity logic used
by the RSVP route also powers the `attendee_count` field returned by the event list/detail
endpoints, instead of two separate counting implementations drifting apart.

The same cycle was used for: registration validation, duplicate-email rejection, organiser-only
edit/delete authorisation, and dashboard organising/attending segregation.

## 2. Acceptance testing (ATDD / BDD)

Executable Given-When-Then scenarios live in [`backend/features/`](../backend/features/) and run
with `npm run test:bdd` (Cucumber.js, 5 scenarios, all green):

```gherkin
Scenario: Event at capacity rejects new RSVPs
  Given "Small Studio Class" has capacity 1 and is fully booked
  When another user tries to RSVP "going" to "Small Studio Class"
  Then the RSVP should be rejected as full
```

These scenarios exist specifically so the *business rule* (an event cannot be overbooked) is
readable and verifiable by a non-technical stakeholder (the client), independent of the unit
tests that verify the same rule at the code level. Registration and duplicate-account rejection
are covered the same way in `registration.feature`.

## 3. Exploratory testing

A 30-45 minute unscripted session was run at the end of Sprints 3 and 4, using the running app
rather than the test suite, with notes kept in the sprint retrospective.

**Findings:**

| Finding | Sprint found | Severity | Outcome |
|---------|:---:|:---:|---------|
| Event API did not tell the frontend whether the viewer owned the event or had RSVP'd (`is_owner`/`is_attending` missing), so the UI couldn't pick the right action button | 4 | Medium | Fixed same sprint - see Sprint 4 board and [`risk-register.md`](risk-register.md) R-04 |
| A notification created before its event is deleted still references the deleted event's ID; not user-facing today (the message is a static string), but a latent data-integrity gap | 3 | Low | Logged as a post-MVP backlog item (see Sprint 4 retrospective) rather than fixed under deadline pressure |
| `capacity: 0` is used to mean "unlimited" - discovered this was undocumented in the UI (the form just says "0 = unlimited" as a hint) and could confuse an organiser typing a real capacity of zero (e.g., a cancelled-but-not-deleted placeholder) | 4 | Low | Accepted for MVP; flagged as a UX copy improvement for future work |

Exploratory testing findings that were not fixed under the 8-week deadline were deliberately
**not** hidden from this documentation - the assessment brief and the client both value an honest
account of trade-offs over the appearance of a defect-free build.
