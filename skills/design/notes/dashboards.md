---
id: dashboards
topic: data
summary: Organize data by user task, with overview values at a glance, readable values, and status that does not depend on color.
keywords: [dashboard, kpi dashboard, kpi, metrics, overview, stats, stat tile, data presentation, status badge, status badge color, badge, pulsing dot, pulsing badge, fake telemetry, live badge, relative dates, summary, analytics]
requires: [hierarchy]
related: [grouped-values, tables, charts, color]
---

# Dashboards And Data

Organize data by user task, not by database fields.

## Overview

- Put overview values where users can read them at a glance.
- Let labels support values. Labels must not compete with values.
- Use recent or important records for a rich summary. Add a denser table for deeper inspection only when the two views serve different tasks.
- To show several facts on one line, use [[grouped-values]].

## Values That Reduce Work

- Convert raw values into forms that reduce mental work. An example is a relative or human-readable date when the exact date is not necessary.
- Consolidate secondary fields when users do not sort or scan them independently.
- Keep identifiers, important values, and high-severity states visible when space is limited.

## Status

- Use color to enrich status. Pair color with text, an icon, or a shape.
- Prefer dark text on a soft status background when a saturated badge would overpower the page.
- In a dark theme, use the status color for text or an icon and its soft color for the surface. [[graphite#usage-rules]] gives the pairs.
- Show a status badge only for a dynamic, critical, or non-default state, such as `Disconnected`, `Error`, or `Syncing (3 left)`.
- Omit status badges for normal permanent states, such as `Active` on a signed-in profile, `Verified` on an internal app, or `System ready` on a static page.
- Never animate or pulse a status dot unless it represents an active in-flight background process.

## Charts

For a chart, use [[charts]].
