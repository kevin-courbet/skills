---
id: kit-brand-colors
topic: kit
summary: Apply the colors of a brand to an app on the kit in brand.stylex.ts only, with tinted neutrals and shadows of low chroma, the brand color on the accent, the contrast of the accent text, and a default theme.
keywords: [brand colors, apply a brand, brand.stylex.ts, lightBrand, darkBrand, brand accent, accent color, OKLCH, tinted neutrals, neutral chroma, tinted shadows, shadow tint, backdrop, green brand, onAccent contrast, defaultTheme, company colors]
specializes: [color]
related: [kit-tokens, kit-themes, contrast, palettes]
---

# Kit Brand Colors

To apply a brand, change only `src/styles/brand.stylex.ts` in the app. The other token files belong to the kit. [[color]] gives the general method for roles and scales.

## Steps

1. Convert the brand colors to OKLCH. Keep the lightness and the hue of the brand. The steps around them follow from the rules below.
2. Tint the neutrals toward the warm or cool base of the brand. Use one hue for each frame, surface, text, border, and shadow role. Keep surface chroma low: 0.004 to 0.02 on light surfaces, and less than 0.012 on dark surfaces. Set `lightBrand.shadow` near lightness 0.18 and chroma 0.02 in that hue, and `darkBrand.shadow` near lightness 0.09 and chroma 0.01. The kit derives `color.backdrop` and every `shadow` step from those two values. [[depth#elevation-scale]] gives the shadow rule.
3. Keep the surface order and its gaps in the two themes. Run `design read kit-tokens#surface-depth`.
4. Put the main brand color on `accent`. Make `accentHover` and `accentStrong` darker in the light theme and lighter in the dark theme.
5. Give `onAccent` text 4.5:1 contrast against `accent`. Give `accentText` 4.5:1 contrast against `raised`. [[contrast]] gives the limits.
6. If the brand is green, make the accent different from `success` in hue or chroma. Thus a primary button does not look like a status.
7. If the brand starts in one theme, set `defaultTheme` in `src/lib/brand.ts`. Run `design read kit-themes#theme-choice`.
8. Examine each page in the two themes, as for all color changes.
