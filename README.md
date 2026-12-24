# My Knowledge Base

My learning knowledge base: what I study, kept in one place so I can find it, review it and build on it.

## How I learn here

Classes are interactive and written. The method is in [`.claude/skills/interactive-learning/SKILL.md`](.claude/skills/interactive-learning/SKILL.md):

Understand → Think → Try → Receive Feedback → Check Understanding → Review

## Choices

| What | Choice |
| --- | --- |
| Site name | My Knowledge Base |
| Framework | Astro |
| Styling | Tailwind CSS v4 |
| Fonts | Gentium Book Plus, Hack (mono) |
| Colors | Ink blue, see [`design/DESIGN.md`](design/DESIGN.md) |
| Icons | Lucide, plus our own concept-state marks |
| Lessons | MDX |
| Search | Pagefind |
| Package manager | Bun |
| Layout | topics first |
| Design system | [`design/DESIGN.md`](design/DESIGN.md) |
| Stylesheet | migrate to Tailwind |
| Dependencies | `astro`, `@astrojs/mdx`, `pagefind`, `tailwindcss`, `@tailwindcss/vite`, `@lucide/astro`, `@fontsource/gentium-book-plus`, `hack-font` (Fontsource has no Hack) |
| Dev dependencies | `prettier`, `prettier-plugin-astro`, `prettier-plugin-tailwindcss` |

## Run it

Needs [Bun](https://bun.sh) and Node.

```sh
bun install
bun run dev      # local server
bun run build    # static site and search index in dist/
bun run preview  # serve the built site
bun run format   # Prettier
bun run format:check
bun run test
```

## Layout

```
src/pages/        one file per page (.astro, .md or .mdx)
src/layouts/      shared page shell
src/styles/       Tailwind v4 and the design tokens
public/           files copied as they are
design/           brief, wireframes, design system, screens
.claude/skills/   how classes are taught
```

Built with Astro and Tailwind CSS v4. Every pull request is checked for format, tests and build. A push to `main` deploys to GitHub Pages only if all checks pass.

## Branches

A merged pull request's branch is deleted once it has had no commit for three months, which is when [GitHub lists a branch as stale](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/viewing-branches-in-your-repository). This is done by hand. A deleted branch can be restored from its pull request. A branch with unmerged commits is kept until someone decides about it.

`main` is protected: changes go through a pull request that passes the `build` check.

## License

[MIT](LICENSE).
