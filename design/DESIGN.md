# Design system: My Knowledge Base

The visual language of the site.

## Principles

1. **Reading first.** A page looks like a good book, not a dashboard.
2. **One main action** per screen.
3. **State is never color alone.** Always a shape or a word too.
4. **Lines, not shadows.** Flat, white, no gradients. No dark mode.

## Color

Ink blue.

| Token | Value | Use |
| --- | --- | --- |
| `--color-ink` | `#222222` | text |
| `--color-muted` | `#5f6368` | small text, hints |
| `--color-line` | `#d6d6d6` | borders, dividers |
| `--color-surface` | `#f6f7f9` | panels, code |
| `--color-accent` | `#3b5284` | links, primary button, focus, “developing” |
| `--color-understood` | `#2e6b3f` | understood |
| `--color-review` | `#8a5a00` | needs review |
| `--color-missed` | `#a8321f` | missed, errors |

The page is white. Text colors have a contrast of 4.5 or more on white and on surface.

## Type

Gentium Book Plus for all text, headings included. Hack for code, ids and labels.

| Role | Size | Use |
| --- | --- | --- |
| Page title | 34px | one per page |
| Section | 28px | lesson parts |
| Subsection | 21px | inside a part |
| Body | 18px, line height 1.6 | everything read |
| Table, caption | 16px | dense content |
| Meta, code | 13–14px Hack | code, ids, labels |

Headings are regular weight, line height 1.25. Italic is for subtitles.

## Space and shape

- Spacing steps of 4px: 4, 8, 12, 16, 24, 32, 48, 64.
- Radius: 4px for controls, 6px for cards.
- Borders and dividers: 1px, dotted.

## Layout

| Width | Value | For |
| --- | --- | --- |
| reading | 40rem | lesson, topic, path |
| wide | 64rem | home, lesson with side rail |

Below 768px: one column, the side rail becomes a menu, body is 16px.

## Components

| Component | Rule |
| --- | --- |
| Button | Primary is filled accent; secondary is white with an accent border; disabled is surface with muted text. 40px or more high. One filled button per screen. |
| Navigation | Site name left, links right. Current page has a 2px accent underline. |
| Input | 1px muted border, 4px radius, always with a label. |
| Card | Surface fill, 1px line border, 6px radius, 12px by 16px padding. |
| List row | State mark, title, small label; 1px line between rows. |
| Progress | 8px segments, one per lesson: understood, developing (accent), rest in line. A text count goes with it. |
| Think block | Surface card: question, answer box, “Show answer”. The answer stays closed until asked, then shows the model answer and the likely wrong one. |
| Callout | 4px left border: accent for a note, review color for a warning. |
| Code block | Surface fill, 1px line border, 6px radius, Hack 14px. Header with language or file name and a Copy button. Highlighted: keywords accent, strings understood, comments muted, the rest ink. |
| Phone header and menu | Below 768px. Site name, search and menu buttons; the menu is a list of 44px rows with icon and word. |
| Breadcrumb | Hack, muted, chevrons between; the last item is the current page. |
| Page tabs | Current has a 2px accent underline; each tab is its own URL. |
| Previous and next | Next is primary once the lesson is done. |
| Rating group | Got it, Partly, Missed: three equal secondary buttons with icon and word. “Copy for Claude” beside them. |
| Table | Surface header, 1px lines, scrolls inside its box on a phone. |
| Figure | Next to the words it explains, with caption and alt text. |
| Part rail | Lesson parts: done, current, locked. A part switcher on a phone. |
| Locked part | Dotted box saying what opens it, with Skip. |
| Checklist and build log | Projects: real checkboxes saved at once; dated log entries. |
| Empty and error state | Say what is true and what did not change, then one action. |
| Search overlay | Field, results, keyboard hints. Esc closes and returns focus. |
| Confirm dialog | Name what will be lost; Cancel is always there. |
| Footer | Every page: made with love by @ahmedsomaa, copyright, license, Changelog link. Centered, muted, at the bottom. |
| Change tag | Added, Changed, Fixed, Removed, Security: word in capitals with a light tint. |
| Release | Version, date, tags and lists, newest first, all open; version links on top. |

### Concept states

A 16px circle with a 2px line, always with the word.

| State | Mark | Color |
| --- | --- | --- |
| not introduced | faded ring | muted |
| introduced | ring | ink |
| developing | half filled | accent |
| understood | filled | understood |
| needs review | dashed ring | review |

## Icons

[Lucide](https://lucide.dev) (ISC). The five concept-state marks are our own.

- 24px grid, 2px line, shown at 16 or 20px.
- Color follows the text.
- Icon plus word. An icon alone only for search, menu, close and settings, with a label.

The icons in use and where are listed in [`design-system.html`](design-system.html).

## Elevation and motion

- Flat. A shadow only for search, menu and dialog: `0 8px 24px rgb(0 0 0 / .14)`.
- 150ms fade for overlays and revealed answers. Nothing else moves. Off with reduced motion.

## Accessibility

- Text contrast 4.5 or more.
- Every control works by keyboard, with a visible 2px accent focus ring.
- Icon-only buttons have a label.
- No motion that carries meaning. Respect reduced motion.

## Voice

Plain words. Second person. Say what to do next: “Answer before you look”.

## Tailwind v4 tokens

```css
@theme {
  --color-ink: #222222;
  --color-muted: #5f6368;
  --color-line: #d6d6d6;
  --color-surface: #f6f7f9;
  --color-accent: #3b5284;
  --color-understood: #2e6b3f;
  --color-review: #8a5a00;
  --color-missed: #a8321f;
  --font-serif: 'Gentium Book Plus', serif;
  --font-mono: Hack, monospace;
  --radius-sm: 4px;
  --radius-md: 6px;
  --container-reading: 40rem;
  --container-wide: 64rem;
}
```

## Logo

A sprout growing from a book: Ink blue book, green leaves (`--color-understood`). One color in ink; white on Ink blue. At 48px and under, use the drawing with bigger leaves. Files: `public/favicon.svg`, `favicon.ico`, `apple-touch-icon.png` and `public/logos/`. How it was chosen: [`logo.html`](logo.html).
