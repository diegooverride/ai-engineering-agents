# ADR 0002 — HITL pause + prompt-injection heuristic gate

## Status

Accepted (MVP)

## Context

Agent demos that silently execute every prompt are unsafe teaching tools. Reviewers also expect an explicit human-in-the-loop path.

## Decision

1. Run a heuristic prompt-injection gate before agent steps.
2. When flagged, set run status to `awaiting_hitl` and expose `POST /runs/:id/hitl` for `approve` / `reject`.
3. Document that the gate is heuristic-only — not a production safety stack.

## Consequences

- Clear demo of pause/resume without needing a real LLM safety layer.
- False positives/negatives are expected; patterns are intentionally simple.
- Approve resumes the same in-memory run; no durable audit log yet.
