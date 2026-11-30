# Pipeline notes

Project-specific steps for peppeli's role skills
(https://github.com/erikhayry/peppeli). Each role reads its own section; the
general rules are peppeli's protocol, and the commands are in
`peppeli.config.json`. Delete a section that has nothing to add.

## Planner

<Extra ticket sections, e.g. a table of new copy per language.>

## Tester

- No unit tests. Acceptance criteria are proven by Playwright e2e tests, and visual
  changes by Playwright screenshots (`toHaveScreenshot`).
- Tests sit next to the feature as `src/**/<feature>.e2e.ts`. Put the requirement
  tag in the test title: `test('shows the next car after a correct guess @REQ-12-1', …)`.
- A visual test covers one view per test, named after the view in the ticket's
  "Views affected" (e.g. `landing`). Fix randomness (the car shown, the seed) so the
  screenshots are stable.
- Invariants that must hold whatever the player does go in Bombadil properties in
  `bombadil/specification.ts`. Examples: the score is never negative, and the
  guess count never goes up after a win. Add one when a ticket introduces a new
  game rule. Properties aren't tagged with requirement ids.
- Bombadil runs only on `main`, not in PR CI, so a PR's checks don't prove its
  properties. Check that a new property type-checks, and say in your comment
  which properties the ticket added.

## Developer

- Effect UI and Effect are vendored as read-only source under `repos/`
  (`repos/effect-ui`, `repos/effect`). Before writing Effect or Effect UI code,
  look there for idiomatic usage, tests, module structure and API design, and
  follow those patterns over guesses or web search results. If
  `repos/effect/LLMS.md` exists, read it first.
- Never edit files under `repos/`, and never import from them: application code
  imports from the normal package dependencies.
- If the vendored source doesn't match the installed package version, follow the
  installed version and say so in your comment. Updating `repos/` is the
  maintainer's job.

## Reviewer

<Subagents in .claude/agents/ to apply, for which paths, and which findings block.
Project-specific security checks.>
