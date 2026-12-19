# After action record: slop pack

Date: December 19, 2026. Branch: `slop-pack`.

## What was asked

Add the slop pack (rules, profile and reference module) to Prosekeep.

## What shipped

- SLOP-01 through SLOP-09 in `src/check.mjs`, as given in the pack.
- `profiles/slop.json` and `skills/prosekeep/references/standards/ai-slop-patterns.md`, registered as the `ai-slop-patterns` standard.
- The `slop` profile in the CLI usage text and the MCP tool schemas; README, skill and changelog entries; version 0.4.0.
- A test for each rule, for the profile, and for the rules staying off elsewhere (61 tests pass).

## Revision

The slop profile now carries the 18F content, federal plain language and accessible content standards as well as AI writing and AI slop patterns. Register rules alone passed strings that still failed plain language review.

## Judgment calls

- The SLOP rules are opt-in. The existing rules run unless a profile turns them off; the SLOP rules run only when a profile turns them on, so the `default`, `vloora` and `public-service` profiles behave as before.
- The reference module gained one source line, because every module must cite a URL.

## First run

The slop profile flagged 28 lines, all in Lottery Lab's real seasons notes (`src/data/historicalSeasons.ts`). Checking those notes against published records showed wrong facts in the notes and in the standings data itself; that correction is recorded in the Lottery Lab repo.
