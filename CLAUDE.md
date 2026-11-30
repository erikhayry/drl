# drl

A web app where the player guesses a car from a pixel-art render. Built with
Effect UI (https://ui.effect.website), tested with Playwright and Bombadil.
Issues are worked through peppeli's agent pipeline: see `docs/rules/`.

## Vendored Repositories

This project vendors external repositories under @repos/

- Use vendored repositories as read-only reference material when working with related libraries
- Prefer examples and patterns from the vendored source code over generated guesses or web search results
- Do not edit files under @repos/ unless explicitly asked
- Do not import from @repos/ - application code should continue importing from normal package dependencies

When writing Effect UI code, inspect @repos/effect-ui/ (its `examples/`, `packages/ui`
and tests), and read @repos/effect-ui/LLMS.md first. When writing Effect code, inspect
@repos/effect/ and read @repos/effect/LLMS.md first. Treat them as the source of truth
for Effect and Effect UI patterns.
