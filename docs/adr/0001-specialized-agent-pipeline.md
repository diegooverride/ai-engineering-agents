# ADR 0001 — Specialized agent pipeline

## Status

Accepted (MVP)

## Context

Portfolio showcase for AI-assisted engineering needs a runnable orchestration slice that is honest about scope: tools, structured outputs, human gates, and evals — not a claim of production LLM tenure.

## Decision

Model the MVP as a fixed multi-agent pipeline (`architect` → `security` → `qa` → `reviewer` → `docs`) behind `POST /runs`, with each agent calling a stub tool registry and a deterministic stub LLM.

## Consequences

- Interview-defensible architecture without vendor lock-in in CI.
- Easy to swap the LLM client later behind the existing interface.
- Not a general agent framework; roles and order are hardcoded for clarity.
