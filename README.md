# CodeSaga execution engine

The [HTTP server](src/server.ts) starts a Bun worker and exposes `GET /health`. Submissions arrive through Redis Streams, independently of that HTTP route.

## Follow a submission

1. The [consumer](src/index.ts) initializes the group selected by `CONSUMER_GROUP` on `STREAM_KEY`.
2. It asks for up to two new entries per read and blocks for up to 3,000 ms when idle.
3. It awaits the [processor](src/processor.ts) for each message, acknowledges the ID and deletes the stream entry.

## Diagnose a healthy but idle engine

A response of `Healthy` on `PORT` confirms that Express is reachable. Check [Redis configuration](src/config/redis.ts) and compare the producer’s stream with `STREAM_KEY`. Inspect group lag and pending entries separately. The consumer reads with `>`, so a restart alone does not replay entries already delivered to a consumer.

Build with `bun install --frozen-lockfile` and `bun run build`. Reserve `bun run start` for an isolated runner configured with a dedicated test stream. Never run untrusted submissions on a developer workstation.
