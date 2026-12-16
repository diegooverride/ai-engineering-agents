# ADR 0003 — Stack choices

## Status

Accepted (MVP)

## Context

Keep the showcase aligned with the other NestJS portfolio repo (`event-driven-order-platform`) so reviewers see a consistent engineering bar.

## Decision

- TypeScript (strict) + NestJS 11 + `nestjs-pino`
- Deterministic stub LLM (no vendor API keys in CI)
- Jest unit + integration + evals smoke suites
- Docker Compose for the API only
- GitHub Actions: lint, unit, evals, integration, build

## Consequences

- Offline-friendly demos and reproducible CI.
- Real provider integration is an explicit next step behind `LlmClient`.
- In-memory run store is enough for MVP; durable storage is deferred.
