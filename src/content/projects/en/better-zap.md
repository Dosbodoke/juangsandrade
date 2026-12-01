---
title: Better Zap
summary: Plug WhatsApp into your TypeScript app
year: "2026"
group: now
order: 2
color: "#DCFCE7"
logo: ../../../assets/logos/better-zap.png
glyph: chat
stack: [TypeScript, Hono, React, Changesets, pnpm]
links:
  - { label: Website, href: "http://better-zap.com/" }
  - { label: npm, href: "https://www.npmjs.com/package/better-zap" }
  - { label: Source, href: "https://github.com/Dosbodoke/better-zap" }
---

Better Zap is a TypeScript monorepo that publishes a WhatsApp integration suite built on Meta's Graph API.

<!-- TODO: what problem pushed you to build it? -->

## The packages

- `better-zap`: framework-agnostic core with types, a template registry, the client, and the send service
- `@better-zap/react`: React UI components
- `@better-zap/hono`: a Hono adapter and webhook runtime
- `@better-zap/cli`: a template generator
- `@better-zap/fixtures`: webhook fixtures for tests

## Versioning that follows Meta

Package versions track the Meta Graph API line: Graph API `v25.0` maps to `25.0.x`, and the last number is the package patch. Every merge to `main` with a pending changeset publishes a preview under npm's `next` tag.

## In production

Better Zap powers the WhatsApp confirmations and reminders in [Cuide-se Mais](/projects/cuide-se), the software that runs attendance at free health events in the Federal District.
