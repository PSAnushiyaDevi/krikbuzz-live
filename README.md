# Krikbuzz Live
## Setup
`npm install`, copy `.env.example` to `.env`, then `node --env-file=.env server.js` (Node 20.6+). Tests: `npm test`.

Deploy: an always-on Node host (start `npm start`) plus hosted Postgres in `DATABASE_URL`. A host that sleeps will fail the live-link rule.
## Test logins
Admin: from ADMIN_EMAIL / ADMIN_PASSWORD (add the values you deploy with). Fan: sign up.
## Feature status
Done: M1-M7, G1 (set REDIS_URL and a shared DATABASE_URL), G2, offline last score (PWA), voice ask (supported browsers). Not done: push notifications. Load test: `node test/load.js https://your-link`. Contract tests: `BASE_URL=https://your-link npm test`. Overs are numbered from 1.
## AI usage log
- Claude generated the first version of the server, UI, tests and docs.
- (Add your own changes and checks here.)
