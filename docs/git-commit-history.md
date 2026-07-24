# Git Commit History

Exported with `git log --pretty=format:"%h  %ad  %s" --date=format:"%Y-%m-%d %H:%M"` from the
`FitConnect` repository, oldest first:

```
06fa6d7  chore: initialise FitConnect repo, Express app skeleton, JSON data layer
638d603  feat(auth): user registration and login with JWT
c0c95c0  feat(events): event/meetup creation, editing and listing
b93bf7a  feat(notifications): in-app notifications for event changes
ac160c3  feat(dashboard): dashboard showing upcoming sessions
4ebe608  test: add Jest unit/integration suite and Cucumber BDD acceptance tests
c66c8c6  fix(events): expose is_owner/is_attending relative to the requesting user
445062b  chore(frontend): scaffold React (Vite) app shell
e2d51ae  feat(frontend): registration and login pages
55154b9  feat(frontend): event listing, creation and editing UI
fc8e192  feat(frontend): dashboard and notification bell
```

Each commit corresponds to a single backlog story or a small, testable group of stories (see
[`product-backlog.md`](product-backlog.md) and the [`sprint-board/`](sprint-board/) snapshots),
not a single end-of-project dump - the intent, as in any Scrum delivery, is that the codebase is
shippable at the end of every sprint boundary, not only at the final commit.

## Important note on authenticity, for this AI-vs-human comparison exercise

The assessment brief requires "authentic documentation showing continuous project progress, not
backfilled after the project." For this specific FitConnect build, that instruction is being
honoured in spirit rather than faked: this codebase, its tests and this documentation set were
produced by an AI system (Claude) in a single continuous working session, as a deliberate
side-by-side comparison against a separate, human-built version of the same brief.

The commit timestamps above are genuine - they were not artificially backdated to simulate an
8-week calendar. Spreading fabricated dates across 8 weeks would have manufactured false evidence
of a development timeline that never happened, which is a worse failure than simply disclosing
what actually happened. The sprint/week structure in this documentation set (Sprint 1 = Weeks 1-2,
etc.) reflects the **planned** cadence a real team would use to deliver this backlog, and is the
structure the AI followed when sequencing the work - but the actual wall-clock time to produce it
was hours, not weeks. That gap is, in itself, one of the more interesting data points for the
comparison this exercise is trying to make.
