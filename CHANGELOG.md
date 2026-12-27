# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- A Copy button on every code block, with the language name beside it.

### Changed

- The range exercise in the third structured output lesson shows field descriptions that work, and wording that lost the minimum.
- Lessons 1 to 3 are ticked in the job post reader checklist.
- The job post reader runs from `src/` with `bun run read`, and reads posts from `src/samples/`.

### Fixed

- Type errors on `Bun` in the job post reader project.

## [0.4.1] - 2026-12-24

Version in the footer

See which version of the site you are reading, and jump to what changed in it.

### Added

- The current version in the footer, linked to its changelog entry.

## [0.4.0] - 2026-12-24

The first topic

Something to study: structured output, with a project to build on a free local model, and progress saved as you go.

### Added

- A first topic, structured output: five lessons and a wrap-up project that build a job post reader on a free local model, with answers closed until opened and a source list on every page.
- A Settings page to export, import and reset the progress saved in this browser.
- Career path pages link the topics that teach their skills.
- A setup section on the AI Engineer path.
- A button to mark a lesson done, saved in the browser. The home and topic pages show what is done.
- A `projects/` folder, one per topic, whose checklist the topic page shows.

### Changed

- The Topics page lists the topics.
- The home page shows the next lesson, the topics and the recommended career path.

## [0.3.0] - 2026-12-24

Career paths and a logo

Four career paths to compare, and a mark for the site: a sprout growing from a book.

### Added

- Career path overviews for AI Engineer, Data Engineer, Forward Deployed Engineer and Product Designer, each with job posts, named skills, a fit score, a verdict and its sources.
- A logo, a sprout growing from a book, with SVG and PNG files, a favicon and an iPhone icon.
- A logo page in the design docs that shows how the mark was chosen.
- A logo design skill in `.claude/skills/logo`.
- Project settings that allow the test, build and format checks to run without a prompt.
- A README note on protecting `main` and when merged branches are deleted.

### Changed

- The Paths page lists the career paths, best fit first, with AI Engineer recommended.
- The header shows the logo beside the site name.

### Security

- Git ignores `.env` files, so API keys are not committed by accident.

## [0.2.0] - 2026-12-24

A new start as a knowledge base

The repo is rebuilt with Astro to study by topic, career path and project.

### Added

- The Astro site: Tailwind CSS v4, MDX, code highlighting, Pagefind indexing, a header, a footer, Home, placeholder section pages and a 404 page.
- A changelog page at `/changelog/`, built from this file.
- Design docs in `design/`: index, brief, wireframes, design system, high-fidelity screens and `DESIGN.md`, all approved.
- Lesson, module, project and career path templates, and figures in the lesson skill.
- Product briefing, wireframing and high-fidelity skills.
- Project rules in `.claude/rules/`, including commits, draft pull requests, assignee, labels and step comments.
- A pull request template.
- Format, test and build checks on pull requests and before every deploy.

### Changed

- **Breaking:** the site is served from `/knowledge-base/` and is built with Astro, instead of uploading `site/`. Old page addresses no longer work.
- The repo and site are now named My Knowledge Base.

### Removed

- **Breaking:** the old Study Desk site, its lessons, docs and agent rules. They remain in git history up to the `v0.1.0` tag and the `main` history.

## [0.1.0] - 2026-12-07

### Added

- Four paths and 13 roads, 260 lessons planned: AI (FND, AGT, AIE), Backend & Systems (BKE, NJS, DBS, SYS), Frontend & Design (PRF, UXD, DSE, DSY, MOT) and Business (BIZ).
- Lessons FND.01 to FND.11 written, each with its sources, three checks and a done tick.
- Typed checks inside lessons: the next part opens after you answer, and answered checks come back for review on a later day.
- Home page: continue learning, your pace, one progress bar for all lessons, and a card per road.
- Paths page with a card per road, the reviews that are due, and the order of the paths.
- The AI timeline, reached from the AI cards.
- About page: what the site is, why it exists, how to use it and how the pace works.
- The date of each tick is stored, so the home page can show a pace.
- Docs: goals, progress, resources, design and the lesson contract in `docs/`, plus `AGENTS.md` for agents working in the repo.
- Copyright footer on every page, MIT `LICENSE`, `.gitignore` and this changelog.

[Unreleased]: https://github.com/ahmedsomaa/knowledge-base/compare/v0.4.1...HEAD
[0.4.1]: https://github.com/ahmedsomaa/knowledge-base/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/ahmedsomaa/knowledge-base/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/ahmedsomaa/knowledge-base/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/ahmedsomaa/knowledge-base/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/ahmedsomaa/knowledge-base/releases/tag/v0.1.0
