---
name: earn-the-context
description: Audit unstructured agent-facing text in a repository, replace enforceable prose with code, types, lints, and tests, and run a blinded ablation eval to prune remaining docs. Run only when the user explicitly invokes /earn-the-context or asks to audit and empirically ablate agent instructions.
---

# Earn The Context

Audit all unstructured agent-facing text in the target repository (`AGENTS.md`, skills, cursor rules, and architecture or spec Markdown docs). Replace enforceable prose with executable code, types, lints, and tests, then prove empirically which remaining text earns its context window.

## Step 1: Inventory

List every agent-facing doc, rule, and skill file with its byte size. Classify each claim into one of three buckets:

- **Restates code or types:** Remove the text.
- **Mechanically enforceable:** Convert the rule into a linter, compiler check, typed API, or test, then remove the prose.
- **Irreducible judgment call:** Keep as a candidate only when concise.

## Step 2: Prune And Enforce

1. Move mechanically enforceable rules into CI, lints, types, or tests first.
2. Remove all dead prose (restatements and newly enforced rules).
3. Shrink root instructions to only the rules that automated checks cannot catch.

## Step 3: Blinded Ablation Eval

Before you keep any remaining instructions or skills, run a blinded ablation evaluation:

1. Pick 1 to 2 representative real tasks from the repository with an objective rubric and automated stress tests.
2. Pre-register a prune rule before you run any evals (for example: drop the larger text set unless its median score beats the smaller set by at least 2 points).
3. Run 3 fresh isolated replicates per condition on clean commits that differ strictly in the text under test:
   - **A:** Full current instructions and skills.
   - **B:** Domain-only instructions.
   - **C:** Minimal root instructions only (0 skills and 0 extra docs).
4. Audit transcripts for leaks. Verify which files agents opened compared to which files only sat in the system prompt.
5. Grade blinded diffs and built artifacts only (strip branch names, commit SHAs, and notes) with a separate judge model and automated probe tests.

## Step 4: Report And Final Prune

1. Report the scorecard across conditions, list every doc and skill that agents never opened, and summarize where extra text helped or hurt.
2. Remove every doc, rule, or skill that fails the pre-registered prune rule.
3. Convert recurring failure modes into automated tests or lints, and avoid adding new prose.
