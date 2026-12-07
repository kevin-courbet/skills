---
id: ai-slop-test
topic: process
summary: The motivated-move rule, why models emit UI slop, and the smells that mark generated interfaces, each linked to its fix.
keywords: [ai slop, ai slop test, ui smells, llm ui smells, cut the slop, motivated move, unmotivated flourish, generic ai design, looks ai generated, ai aesthetic, template look, generic design, cliche, purple gradient, aurora, gradient text, glassmorphism, glow, neon on dark, hero metric, identical card grid, centered everything, monospace eyebrow, tactical furniture, context leakage, pulsing badge, pulsing dot, fake telemetry, fingernail card, card inception, emoji ui, performative copy, study-group slop, tasteful ai, oatmeal terracotta]
related: [visual-direction, review, hierarchy, spacing, finishing-details, dashboards, ux-writing]
---

# AI Slop Test

Show the interface to a person and say "AI made this." If they believe it at once, the design has failed. A distinctive interface makes people ask "how was this made?" instead of "which AI made this?"

Apply the motivated-move rule: every animation, gradient, border, badge, and flourish must orient the user, communicate state, or guide attention to a priority action. If a design choice exists only to announce craft or fill empty space, delete it. [[finishing-details#decoration]] gives the rule.

## Why Models Emit Slop

Models default to visual noise for three reasons:

- **Distributional convergence.** Unconstrained choices converge on the average template: indigo gradients, rounded bordered cards, Inter, and uniform three-column grids.
- **Flamboyance bias.** Flashy badges, decorative blurs, and startup hype copy look elaborate at a glance, so models prefer them over quiet restraint.
- **Context leakage.** Internal prompt details, architecture notes, executive briefs, and schema names bleed directly into visible headings and labels.

## Run The Test

1. Inspect the screen as a first-time user who wants to finish one task.
2. Scan every category below for unmotivated elements and generated patterns.
3. Delete each unmotivated element, or replace it by following the linked note.

## Type, Eyebrows, And Icons

- An overused font when the direction must be distinctive. [[font-selection#invisible-defaults]] gives the rule.
- Monospace eyebrows and tactical furniture above headings or cards, such as `01 // OVERVIEW` or `// SYSTEM STATUS: OPTIMAL`. [[font-selection#invisible-defaults]] gives the rule.
- Emojis in controls, navigation, headings, or bullets, or a large rounded icon above every heading. [[icons#avoid]] gives the rule.

## Color, Telemetry, And Effects

- Indigo and violet monoculture (`#6366f1`, `#8b5cf6`), unmotivated diagonal gradients, blurry aurora background blobs, cyan or neon on dark, and gradient text. [[color#accent-and-semantic-color]] gives the rule.
- Pulsing radar dots and fake telemetry badges (`ACTIVE`, `VERIFIED`, `LIVE`, `SYSTEM READY`) on normal permanent states. [[dashboards#status]] gives the rule.
- Dark theme with glowing accents as an unmotivated default, or decorative glassmorphism and glowing borders.
- Generic drop shadows instead of one elevation scale. [[depth#elevation-scale]] gives the rule.
- Fingernail cards with a contrasting strip, curved notch, or colored tab on one edge. [[edge-accents]] gives the rule.

## Layout And Containers

- Card inception (cards inside cards) and bordered containers wrapped around every section. [[spacing#containers-and-cards]] gives the rule.
- A rigid uniform grid of identical cards with an icon, a heading, and text. Make the primary workspace asymmetric and keep secondary details compact.
- The hero metric template: a giant number, tiny label, supporting stats, and a gradient accent.
- Everything centered with flat, monotonous spacing. [[visual-direction#apply-it-inside-the-house-rules]] and [[spacing#proximity]] give the rules.

## Copy And Controls

- Context and implementation leakage: mentioning frameworks, browser execution, server queues, briefs, or raw database field names in UI text. [[ux-writing#no-implementation-leakage]] gives the rule.
- Performative marketing copy: startup hype verbs ("elevate", "supercharge", "unleash", "seamless"), empty taglines, and slogan stacks on sign-in screens. [[ux-writing#plain-language]] gives the rule.
- Redundant hints beside buttons, subtitles that restate headings, and disabled buttons labelled with instructions. [[ux-writing#say-it-one-time]] and [[ux-writing#button-labels]] give the rules.
- Decorative sparklines, unnecessary modals, and every button styled as primary. [[charts]], [[overlays#modals]], and [[hierarchy#actions]] give the rules.

## Second-Order Tasteful Slop

- Replacing generic purple templates with the predictable "indie-hacker" look: warm oatmeal paper (`#FBF9F5`), high-contrast editorial serif paired with JetBrains Mono, terracotta or sage accents, and `//` slashes on headings regardless of domain. [[visual-direction#do-not-repeat-a-direction-by-habit]] gives the rule.
