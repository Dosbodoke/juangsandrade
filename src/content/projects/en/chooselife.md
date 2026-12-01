---
title: Chooselife
summary: Web and mobile apps for the highline community
year: "2022 – now"
group: now
order: 1
color: "#ffffff"
logo: ../../../assets/logos/chooselife.png
glyph: highline
stack: [Expo, React Native, Next.js, Supabase, Postgres, TypeScript]
links:
  - { label: Website, href: "https://chooselife.club" }
  - { label: App Store, href: "https://apps.apple.com/br/app/choose-life-highline/id6745024708" }
  - { label: Google Play, href: "https://play.google.com/store/apps/details?id=com.bodok.chooselife&hl=pt_BR" }
  - { label: Source, href: "https://github.com/Dosbodoke/chooselife" }
---

Chooselife is an open source app made for highliners. It started as a website for the Chooselife festival and grew into a monorepo with a Next.js web app, an Expo mobile app on the App Store and Google Play, and a shared Supabase backend.

<!-- TODO: tell the story. Why highlining? Who uses it? What was the hardest part? -->

## How it's built

- `expo/`: the mobile app, where most of the work happens now
- `next/`: the web app where it all started
- `supabase/`: Postgres, auth, and storage, run locally during development
- `packages/`: code shared between the two clients

<!-- TODO: add a "What I learned" section: maps, offline, shipping to the stores, running an open source project. -->
