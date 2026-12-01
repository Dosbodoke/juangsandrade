---
title: Chooselife
summary: Apps web e mobile para a comunidade do highline
year: "2022 – hoje"
group: now
order: 1
color: "#ffffff"
logo: ../../../assets/logos/chooselife.png
glyph: highline
stack: [Expo, React Native, Next.js, Supabase, Postgres, TypeScript]
links:
  - { label: Site, href: "https://chooselife.club" }
  - { label: App Store, href: "https://apps.apple.com/br/app/choose-life-highline/id6745024708" }
  - { label: Google Play, href: "https://play.google.com/store/apps/details?id=com.bodok.chooselife&hl=pt_BR" }
  - { label: Código, href: "https://github.com/Dosbodoke/chooselife" }
---

O Chooselife é um app open source feito para highliners. Começou como o site do festival Chooselife e virou um monorepo com um app web em Next.js, um app mobile em Expo na App Store e no Google Play, e um backend compartilhado no Supabase.

<!-- TODO: conte a história. Por que highline? Quem usa? Qual foi a parte mais difícil? -->

## Como é feito

- `expo/`: o app mobile, onde a maior parte do trabalho acontece hoje
- `next/`: o app web onde tudo começou
- `supabase/`: Postgres, autenticação e storage, rodando localmente no desenvolvimento
- `packages/`: código compartilhado entre os dois clientes

<!-- TODO: adicione uma seção "O que aprendi": mapas, offline, publicar nas lojas, manter um projeto open source. -->
