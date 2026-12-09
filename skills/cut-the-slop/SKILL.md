---
name: cut-the-slop
description: Audit and cut LLM UI smells and unmotivated visual clutter from immediate changes or broader UI surfaces. Use when the user invokes /cut-the-slop, asks to cut UI slop, clean up AI-looking interfaces, audit UI smells, or strip decorative eyebrows, fake telemetry, leaked copy, emojis, and hype text.
---

# Cut The Slop

Audit a target UI scope against the motivated-move rule and the UI smell catalog in the `design` skill, then remove clear slop directly in code. This workflow focuses strictly on unmotivated flourish and generated UI smells.

Here, `design` means `bun "$SKILL_DIR/../design/scripts/design"`, where `$SKILL_DIR` is the folder of this file. If `design` is installed globally, use `bun ~/.agents/skills/design/scripts/design`.

## Step 1: Load Authoritative Rules And Context

1. Read the smell catalog from the `design` skill:

```bash
design read ai-slop-test
```

2. If `DESIGN.md` exists at the repository root, read it to preserve the product voice, visual tokens, and deliberate domain signature elements (`design read signature-elements`).
3. Keep all design rules in the `design` skill. Before you change code for a smell, run `design read <id>#<section>` for the linked rule.

## Step 2: Resolve Scope And Mode

### Mode

- **Default (action):** Audit the scope, cut clear UI smells directly, and verify the edits.
- **Audit-only:** If the user asks for an audit only, a report only, or no file edits, report findings without modifying code.

### Scope

| User input | Target files |
| --- | --- |
| Empty, "immediate", "my changes", "uncommitted" | UI, style, and copy files in `git diff`, `git diff --staged`, and untracked files. If the working tree is clean, inspect `git diff main...HEAD` (or the default branch). |
| "this branch", "branch" | UI, style, and copy files in `git diff main...HEAD`. |
| "PR #N" | UI, style, and copy files in `gh pr diff N`. |
| Specific file, directory, route, or "whole app" | All UI components, pages, stylesheets, and copy or i18n files under the requested path or repository. |

- If a broad scope exceeds 15 UI files, group the audit by route or run parallel read-only subagent lanes (Copy and Leakage, Visual and Effects, Layout and Telemetry) before you make coordinated edits.
- If a dev or preview server is running (or the user passes a URL) and `agent-browser` (`ab snapshot`, `ab screenshot`) or another browser tool is available, inspect the rendered page to catch visual smells hidden behind utility classes or wrapper components.

## Step 3: Scan Every Smell Category

Inspect every in-scope file (and rendered page when available) against the motivated-move rule and every smell family from `ai-slop-test`:

1. **Unmotivated flourishes** (`design read finishing-details#decoration`): Remove any animation, gradient, blur, border, or badge that fails to orient the user, communicate state, or guide attention.
2. **Monospace eyebrows and tactical furniture** (`design read font-selection#invisible-defaults`): Remove uppercase wide-tracked monospace tags and `01 // MODULE` prefixes above headings or cards.
3. **Context and implementation leakage** (`design read ux-writing#no-implementation-leakage`): Remove copy that exposes frameworks, build tools, prompt constraints, executive briefs, server queues, or raw database field names.
4. **Pulsing badges and fake telemetry** (`design read dashboards#status`): Remove static `ACTIVE`, `VERIFIED`, `LIVE`, and `SYSTEM READY` pills and pulsing dots on permanent normal states. Keep status indicators for dynamic, critical, or non-default states only.
5. **Purple or aurora monoculture and gratuitous effects** (`design read color#accent-and-semantic-color`, `design read depth#elevation-scale`): Replace unprovoked indigo or violet gradients, blurry aurora blobs, neon glows, gradient text, and decorative glassmorphism with grounded project tokens and flat solid colors.
6. **Fingernail accents and card inception** (`design read edge-accents`, `design read spacing#containers-and-cards`): Remove contrasting left or top edge strips, card notches, nested cards, and rigid identical card grids. Separate groups with spacing, typography, and subtle dividers.
7. **Emoji and icon over-decoration** (`design read icons#avoid`): Remove emojis from controls, navigation, headings, and feature bullets. Keep icons from the project icon set only where they clarify meaning.
8. **Performative marketing copy and redundant chrome** (`design read ux-writing#plain-language`, `design read ux-writing#say-it-one-time`, `design read ux-writing#button-labels`): Replace startup hype verbs, empty taglines, slogan stacks, button-repeating hints, and instruction-labelled disabled buttons with literal user-task labels.
9. **Second-order "tasteful AI" trap** (`design read visual-direction#do-not-repeat-a-direction-by-habit`): Flag mismatched indie-hacker boilerplate (warm oatmeal `#FBF9F5`, editorial serif paired with JetBrains Mono, terracotta or sage accents, decorative `//` slashes) when it clashes with the domain.

## Step 4: Cut Clear Slop And Confirm Broad Refactors

- Cut clear, localized smells directly in code while you keep semantic HTML, accessibility, keyboard behavior, existing design tokens, and deliberate domain signature elements (`design read signature-elements`) intact.
- If fixing a smell requires restructuring page layout architecture or changing visual direction across multiple screens, leave those broader refactors untouched and list them for user confirmation.
- After you edit files, run the lint, typecheck, and build commands of the repository. If the repository uses the design kit, run `design check`.

## Step 5: Report Results

Read `design read review#findings-format`. Report every cut (or finding in audit-only mode) in one Markdown table:

| Location | Smell | Before | After | Why |
| --- | --- | --- | --- | --- |
| `src/Settings.tsx:14` | Eyebrow | `// 02 — CONFIGURATION` | Removed | The heading already names the section. |

- Quote the exact offending code or string in `Before`.
- State the concrete code, string, or removal in `After`.
- Give one short sentence explaining the reason in `Why`.
- State the exact scope inspected, list any deferred broad refactors that need approval, and report verification command results.
- If you find no smells, state that plainly with the scope inspected.
