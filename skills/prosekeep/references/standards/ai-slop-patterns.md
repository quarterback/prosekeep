# AI slop patterns: register-level review

Companion to `ai-writing.md`. Source: strings reviewed in [Cap Buffet and Lottery Lab](https://github.com/quarterback/caponomics); rules SLOP-01 through SLOP-09 in Prosekeep's `src/check.mjs`. That file covers structure. This one covers register: the phrases that make generated prose read as generated even when it is short, active, and grammatical. Every example below is a real string that shipped in a production tool.

## The patterns

### 1. Hype labels (SLOP-01)

Adjectives that assert excitement instead of supplying information.

> 2025 Draft: Cooper Flagg was the most anticipated Duke prospect in years.

Fix: state the fact the hype refers to. "Duke's Cooper Flagg was the consensus No. 1 pick" says something. "Most anticipated in years" says nothing.

### 2. Empty outcome verdicts (SLOP-02)

A claim about what a pick or event meant, with no evidence and no way to verify it.

> Flagg is expected to revitalize the franchise.
> Oden went first; Seattle selected Durant at No. 2, the pick that launched a dynasty.

Fix: state what happened next, in past tense, or end the sentence. "Seattle picked second and took Kevin Durant" is complete. The dynasty claim is also wrong, which is typical of this pattern: verdicts invented to close a paragraph tend to invent facts.

### 3. Vague authority (SLOP-03)

> Davis became arguably the most physically gifted big man of his generation.
> The draft is considered one of the best in recent memory.

Considered by whom? Fix: attribute, measure, or delete.

### 4. Outcome editorializing (SLOP-04)

> The Detroit Pistons finished empty-handed despite 14.0% odds.
> Atlanta stunned the lottery, beating long odds.

The table already shows where Detroit picked. Fix: "Detroit, with the worst record, picked fifth."

### 5. Superlative filler (SLOP-05)

> Wall became one of the fastest point guards of his generation.

"One of the" plus an unmeasurable adjective is a waiver on saying anything. Fix: measure it or cut it.

### 6. Stock transitions (SLOP-08)

> Houston jumped from sixth-worst to win the lottery, an early sign that odds don't guarantee outcomes.

The sentence taught the lesson; the tag restates it. Fix: delete the tag.

## The meta-rule

Slop in content bodies is usually a fact problem wearing a style problem's clothes. When a blurb says "jumped from 8th-worst" and the team actually had the worst record, the fix is not a rewrite, it is a correction. Review slop-flagged strings against the underlying data before rewording them.

## What this pack does not catch

Triads, identical sentence openings, and cadence patterns need a reader, not a regex. The line-based rules flag vocabulary and constructions. Judgment patterns stay in this document for the reviewing agent to apply with before/after pairs.
