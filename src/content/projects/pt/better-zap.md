---
title: Better Zap
summary: Conecte o WhatsApp à sua aplicação TypeScript
year: "2026"
group: now
order: 2
color: "#DCFCE7"
logo: ../../../assets/logos/better-zap.png
glyph: chat
stack: [TypeScript, Hono, React, Changesets, pnpm]
links:
  - { label: Site, href: "http://better-zap.com/" }
  - { label: npm, href: "https://www.npmjs.com/package/better-zap" }
  - { label: Código, href: "https://github.com/Dosbodoke/better-zap" }
---

O Better Zap é um monorepo em TypeScript que publica um kit de integração com o WhatsApp, construído sobre a Graph API da Meta.

<!-- TODO: qual problema te levou a construir isso? -->

## Os pacotes

- `better-zap`: núcleo independente de framework, com tipos, registro de templates, o client e o serviço de envio
- `@better-zap/react`: componentes de UI em React
- `@better-zap/hono`: adaptador para Hono e runtime de webhooks
- `@better-zap/cli`: gerador de templates
- `@better-zap/fixtures`: fixtures de webhook para testes

## Versionamento que acompanha a Meta

As versões dos pacotes seguem a linha da Graph API da Meta: a Graph API `v25.0` corresponde a `25.0.x`, e o último número é o patch do pacote. Todo merge na `main` com um changeset pendente publica uma prévia na tag `next` do npm.

## Em produção

O Better Zap cuida das confirmações e lembretes pelo WhatsApp no [Cuide-se Mais](/pt/projects/cuide-se), o software que gerencia os atendimentos de eventos de saúde gratuitos no DF.
