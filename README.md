# FitConnect

A web platform that helps users organise fitness meetups and wellness events (running clubs,
yoga classes, group hikes). Built as an 8-week MVP for a startup client operating on a tight
budget, using Agile delivery practices (Scrum-based sprints, TDD, BDD acceptance criteria).

## Core MVP features

- User registration and login
- Event/meetup creation and editing
- RSVP system (join or cancel participation)
- Dashboard showing upcoming sessions (organising vs attending)
- In-app notifications (event updates and cancellations)

## Project structure

```
backend/   Express REST API + JSON file persistence
frontend/  React (Vite) single-page app
docs/      Agile project management artefacts (backlog, sprints, risk, testing, retros)
```

## Running locally

Backend:

```bash
cd backend
npm install
cp .env.example .env
npm start        # http://localhost:4000
```

Frontend:

```bash
cd frontend
npm install
npm run dev       # http://localhost:5173
```

## Testing

```bash
cd backend
npm test          # Jest unit + integration tests
npm run test:bdd   # Cucumber BDD acceptance tests
```

## Agile documentation

See [`docs/`](docs/) for the product backlog, sprint boards, burndown data, risk register,
testing strategy and sprint retrospectives.
