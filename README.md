# Krikbuzz Live
Live: https://krikbuzz-live-1-q2rv.onrender.com

## Setup
Node 20.6+. `npm install`, copy `.env.example` to `.env`, fill it in, then `node --env-file=.env server.js`.
Tests: `npm test`

## Test logins
Admin: YOUR_ADMIN_EMAIL / YOUR_ADMIN_PASSWORD
Fan: use "Create an account"

## Feature status
Built: M1-M7, innings summary, Redis scaling, last score offline, voice Ask.
Not built: push notifications.
Not yet verified: Redis with two instances, voice, offline mode.
Overs are numbered from 1.

## AI usage log
Claude wrote most of the code, tests and docs, and guided setup.
I ran the project, set up GitHub, Supabase and Render, and deployed it.
