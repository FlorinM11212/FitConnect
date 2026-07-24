# FitConnect Product Backlog

Exported from the team's Trello board (`FitConnect MVP`). Prioritised using MoSCoW; sized in
story points (Fibonacci-like scale: 1, 2, 3, 5, 8). Total scope: **52 points across 4 sprints**.

| ID | Epic | User Story | Priority | Points | Sprint | Status |
|----|------|------------|----------|--------|--------|--------|
| US-01 | Account Management | As a new user, I want to register an account so that I can create and join events. | Must | 3 | Sprint 1 | Done |
| US-02 | Account Management | As a returning user, I want to log in so that I can access my dashboard. | Must | 2 | Sprint 1 | Done |
| US-03 | Account Management | As a user, I want my session to stay active so I don't have to log in on every visit. | Should | 2 | Sprint 1 | Done |
| US-04 | Event Management | As an organiser, I want to create an event with a title, location, time and capacity so that others can find and join it. | Must | 5 | Sprint 2 | Done |
| US-05 | Event Management | As an organiser, I want to edit my event's details so I can correct mistakes or update plans. | Must | 3 | Sprint 2 | Done |
| US-06 | Event Management | As an organiser, I want to cancel an event so attendees are informed it's no longer happening. | Must | 3 | Sprint 2 | Done |
| US-07 | Event Management | As a user, I want to browse upcoming events by category so I can find ones that interest me. | Should | 3 | Sprint 2 | Done |
| US-08 | RSVP | As a user, I want to RSVP "going" to an event so the organiser knows I'm attending. | Must | 3 | Sprint 3 | Done |
| US-09 | RSVP | As a user, I want to cancel my RSVP if my plans change. | Must | 2 | Sprint 3 | Done |
| US-10 | RSVP | As an organiser, I want RSVPs capped at the capacity I set so events don't get overbooked. | Must | 3 | Sprint 3 | Done |
| US-11 | Notifications | As an attendee, I want to be notified if an event I'm attending is updated or cancelled. | Must | 5 | Sprint 3 | Done |
| US-12 | Dashboard | As a user, I want a dashboard showing what I'm organising vs. attending so I can plan my week. | Must | 5 | Sprint 3 | Done |
| US-13 | Quality | As a developer, I want automated unit/integration tests for the core flows so regressions are caught early. | Must | 5 | Sprint 4 | Done |
| US-14 | Quality | As a developer, I want BDD acceptance scenarios for registration and RSVP so business rules are verifiable in plain language. | Should | 3 | Sprint 4 | Done |
| US-15 | UI/UX | As a user, I want a clean, responsive interface so the product feels credible to early adopters and sponsors. | Should | 3 | Sprint 4 | Done |
| US-16 | Quality | As an organiser/attendee, I want the event list to immediately show my own RSVP/ownership state without extra clicks. | Must | 2 | Sprint 4 | Done |
| US-17 | Future / Icebox | As a user, I want email reminders (not just in-app) before an event starts. | Could | 5 | Icebox | Not started |
| US-18 | Future / Icebox | As an organiser, I want to see a waitlist when an event is full. | Could | 3 | Icebox | Not started |
| US-19 | Future / Icebox | As a user, I want to search events by keyword. | Could | 2 | Icebox | Not started |

## Sprint scope summary

| Sprint | Focus | Points planned | Points delivered |
|--------|-------|-----------------|------------------|
| Sprint 1 | Authentication | 7 | 7 |
| Sprint 2 | Event management | 14 | 14 |
| Sprint 3 | RSVP, notifications, dashboard | 18 | 18 |
| Sprint 4 | Testing, hardening, UI polish | 13 | 13 |
| **Total** | | **52** | **52** |

US-17 to US-19 were deliberately descoped to the icebox at Sprint 0 planning to protect the
8-week MVP deadline (see [`risk-register.md`](risk-register.md), R-01), in line with the client's
instruction to prioritise the five core MVP features over optional extras.
