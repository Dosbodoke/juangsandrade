---
title: Cuide-se Mais
summary: Gestão de atendimentos com fila em tempo real
year: "2026"
group: now
order: 3
color: "#5987C6"
logo: ../../../assets/logos/cuide-se.png
glyph: heart
stack: [Next.js, Cloudflare Workers, Durable Objects, WebSockets, Hono, Cloudflare D1, Drizzle, Better Zap, Turborepo]
links:
  - { label: Site, href: "https://cuidesemais.com" }
---

O Cuide-se Mais é um programa de saúde que realiza 24 edições de eventos gratuitos em diferentes regiões do Distrito Federal, com práticas integrativas como acupuntura, reiki, yoga e nutrição, além de serviços de bem-estar como corte de cabelo e massagens. Eu construí o software que a equipe usa para conduzir cada evento: fazer o check-in das pessoas, gerenciar a fila de cada serviço e chamá-las para o atendimento.

<!-- TODO: seu papel, o tamanho da equipe, e o que mudou nos dias de evento. -->

## A fila em tempo real

- O check-in coloca cada pessoa na fila dos serviços que ela veio buscar, com tratamento de prioridade.
- A equipe chama a próxima pessoa a partir de uma grade de estações, e inicia e finaliza cada atendimento.
- Sessões em grupo, para atividades como yoga, rodam junto com os atendimentos individuais.
- Um painel público mantém quem está esperando atualizado.

## Todas as telas sincronizadas

Cada evento tem seu próprio Durable Object, que é a autoridade em tempo real da sua fila. O D1 continua sendo a fonte da verdade: a sala lê a fila, carimba uma revisão persistida e sempre crescente, e envia para todas as telas conectadas via WebSockets. Como as revisões são atribuídas em um só lugar, uma atualização antiga nunca sobrescreve um estado mais novo na tela da equipe. A sala usa a WebSocket Hibernation API, então pode sair da memória enquanto as conexões continuam abertas.

As telas reconectam com backoff aleatório e só recorrem a polling quando a entrega em tempo real não está saudável, e um teste end-to-end verifica que todos os clientes convergem para a mesma fila.

## Em volta da fila

- Agendamento online, com confirmações e lembretes no dia anterior pelo WhatsApp via [Better Zap](/pt/projects/better-zap)
- Gestão da equipe e de convites
- Auditoria de mensagens para conformidade com a LGPD

É um monorepo com Turborepo que roda inteiramente na Cloudflare: um app Next.js com deploy via OpenNext, um worker Hono para o WhatsApp e um schema Drizzle compartilhado no D1.
