# Commits, pull requests and comments

## Commits

Conventional commits ([cheatsheet](https://gist.github.com/qoomon/5dfcdf8eec66a051ecd85625518cfd13)):

```
<type>(<optional scope>): <description>

<optional body>

<optional footer>
```

- Types: `feat` (add, change or remove a UI or API feature), `fix`, `refactor`, `perf`, `style` (formatting only), `test`, `docs`, `build`, `ops` (deploy, CI/CD), `chore`.
- Scope: a part of this project, never an issue id.
- Description: imperative present tense, no capital first letter, no period.
- Body: why, and how it differs from before.
- Footer: issue references (`Closes #123`) and breaking changes. A breaking change also gets `!` before the `:`.
- Keep git's default merge and revert messages.
- Commit or push only when asked.

## Identity

- Commit, push and comment only as the repo owner's account, `ahmedsomaa`. Check `git config user.name`, `git config user.email` and `gh auth status` first.
- No Claude attribution anywhere: no `Co-Authored-By`, no "Generated with" line.

## Pull requests

- Title `type(scope): summary`. Types: `fix`, `feat`, `build`, `chore`, `docs`, `test`, `refactor`, `ci`, `localize`, `bump`, `revert`. Scope optional, never an issue id.
- Say what changed and what was checked, nothing else. No "Not checked" section.
- Use `.github/pull_request_template.md`.
- Assign `ahmedsomaa` and add labels when opening it: `gh pr create --draft --assignee ahmedsomaa --label enhancement`.
- Labels: `enhancement` (new or better feature), `bug` (fix), `documentation`, `lesson` (lesson content), `design` (design docs, looks), `accessibility`, `breaking change` (old pages, links or saved data stop working). Add every one that fits.
- Open every pull request as a **draft** first. Push step by step. Mark it ready only when the work is done and checks pass.

## Step comments

After each push to a draft pull request, add one comment about that push:

````markdown
<table>
<tr><td><b>Title</b></td><td>Add the volumes lesson</td></tr>
<tr><td><b>Type</b></td><td>Feat</td></tr>
<tr><td><b>Commit</b></td><td><a href="https://github.com/ahmedsomaa/knowledge-base/commit/1a2b3c4"><code>1a2b3c4</code></a></td></tr>
<tr><td><b>CI</b></td><td>✅ <a href="link to the run">passed</a></td></tr>
<tr><td colspan="2">

Details, in normal Markdown. Keep the blank line before and after.

</td></tr>
</table>
````

- Type is the commit type. If a push mixes types, use the main one.
- Commit: the short hash, linked. A push with several commits lists each one. Read the hashes from `git log`, never type them from memory.
- CI: the result of the workflow run for that commit, linked. Wait for it to finish; never guess it. A failure is ❌ with the reason.
- Details are the last row, across both columns: what changed and how it differs from before. Use whatever helps: a paragraph, bullet points, code, a table, a Mermaid diagram, a screenshot.

## Changelog

[Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) in `CHANGELOG.md`: notable changes for people, newest first, `## [Unreleased]` on top, grouped as Added, Changed, Deprecated, Removed, Fixed, Security. Add a line with every change.

The site builds `/changelog/` from this file. At a release, put a title line and a one-line summary between the version heading and its first group.
