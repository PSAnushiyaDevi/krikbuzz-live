# Architecture
```mermaid
flowchart LR
 Sim[Ball simulator] --> DB[(Postgres)] --> Hub[WebSocket hub] --> Web
 Web -->|REST| API --> DB
 API --> LLM
```
## Data model
users; balls(match_id, seq, data JSON with score and state); preds (unique per game, innings, over, user); chat.
## Missed balls
Client sends its last seq. The server registers it with a buffer, replays `seq > since` from the DB, flushes the buffer without duplicates, then goes live.
## No invented stats
Code computes every answer; the LLM only picks a question type. Commentary with digits is replaced by a template. Limit: wording without digits is not fact-checked.
## At 100,000 fans
The single Node process breaks first (fan-out CPU and sockets). With REDIS_URL, hubs share balls and rate limits; one instance simulates. Next: automatic simulator failover and paginated replay.
## Trade-offs
Only the last 20 or so demo games are kept, to bound database size.
One process and one writer: simple and ordered, but no horizontal scaling. Scoring is not transactional, so a crash mid-scoring can leave predictions unscored.
