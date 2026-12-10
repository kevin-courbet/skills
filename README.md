# Agent Skills

Standalone agent skills published for use with the `skills` CLI.

## Full Design System

Install the full design system globally (`design`, `internal-app`, `cut-the-slop`, and `create-data-visualizations`):

```sh
npx skills add kevin-courbet/skills --skill design internal-app cut-the-slop create-data-visualizations -g -y
```

Omit `-g` inside a repository to install the bundle at project scope for a team. To install every skill in this repository globally:

```sh
npx skills add kevin-courbet/skills --all -g
```

## Design

The design skill is the hub of the design system. It covers project context,
visual direction, layout, typography, color, dark themes, forms, tables,
dashboards, overlays, responsive behavior, motion, UX writing, reviews, and
proposal previews.

Load the skill for one session:

```sh
npx skills use kevin-courbet/skills@design
```

Install it for later sessions:

```sh
npx skills add kevin-courbet/skills --skill design -y
```

The skill has a CLI that searches and reads its design notes:

```sh
bun skills/design/scripts/design search "error summary"
bun skills/design/scripts/design read forms
```

## Internal App

Load the internal-app stack skill (TanStack Start, Effect 4, StyleX,
react-aria-components, Aperture) for one session:

```sh
npx skills use kevin-courbet/skills@internal-app
```

Install it for later sessions:

```sh
npx skills add kevin-courbet/skills --skill internal-app -y
```

## Data Visualizations

Load the Aperture visualization skill for one session:

```sh
npx skills use kevin-courbet/skills@create-data-visualizations
```

Install it for later sessions:

```sh
npx skills add kevin-courbet/skills --skill create-data-visualizations -y
```

## Cut The Slop

Audit and remove LLM UI smells and unmotivated visual clutter by reading the canonical smell catalog from the `design` skill.

Load the skill for one session:

```sh
npx skills use kevin-courbet/skills@cut-the-slop
```

Install it for later sessions:

```sh
npx skills add kevin-courbet/skills --skill cut-the-slop -y
```

## Earn The Context

Audit agent-facing Markdown instructions, replace enforceable prose with code, types, lints, and tests, and run a blinded ablation evaluation to prune remaining text.

Load the skill for one session:

```sh
npx skills use kevin-courbet/skills@earn-the-context
```

Install it for later sessions:

```sh
npx skills add kevin-courbet/skills --skill earn-the-context -y
```

## Close Out (`co`)

Close out a session before closing tabs by committing, merging, and pushing all in-scope work and flagging any blocker.

Load the skill for one session:

```sh
npx skills use kevin-courbet/skills@co
```

Install it for later sessions:

```sh
npx skills add kevin-courbet/skills --skill co -y
```

`design`, `internal-app`, `cut-the-slop`, `earn-the-context`, and `co` are developed in this repository.
`create-data-visualizations` is developed in
[Aperture](https://github.com/kevin-courbet/aperture) and is published here by
automation. Do not edit its generated distribution copy.

## Validation

Run:

```sh
bash scripts/validate-skills
```
