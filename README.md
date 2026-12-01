<img src="assets/icon.svg" width="64" height="64" alt="">

# juangsandrade

My portfolio. Built with Astro and Tailwind, with styling inspired by [agentiquette.dev](https://www.agentiquette.dev/).

## Develop

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static site in dist/
```

## Where things live

| What | File |
| --- | --- |
| Name, bio, social links, toolbox, experience | `src/data/profile.ts` |
| Interface text in English and Portuguese | `src/i18n/ui.ts` |
| Projects (one Markdown file per language) | `src/content/projects/{en,pt}/*.md` |
| Blog posts | `src/content/writing/{en,pt}/*.md` (`draft: true` hides a post in production) |
| Colors, fonts, motion | `src/styles/global.css` |
| Project tile icons | `src/components/Glyph.astro` |

## Languages

English lives at `/` and Portuguese at `/pt/`. The EN/PT switch in the nav keeps you on the same page and saves the choice. A first-time visitor whose browser is set to Portuguese is sent to `/pt/`.

A project or post appears in a language only when it has a file in that language's folder. Give both files the same name so the switch links them.

Frontmatter fields for projects are defined in `src/content.config.ts`. A project's `group` picks its section on the home page, and `order` sets where it sits within that section.
