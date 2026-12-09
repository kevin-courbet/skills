import * as stylex from "@stylexjs/stylex";
import { darkBrand, lightBrand } from "./brand.stylex";
import { darkPalette, lightPalette } from "./palette.stylex";
import { color, font, shadow, size, touchFont, touchSize } from "./tokens.stylex";

/**
 * Explicit themes for a light or dark choice, saved by the person or set as the app's
 * defaultTheme. For "system" the tokens follow prefers-color-scheme, so the server
 * never renders the wrong theme.
 */
const lightColor = stylex.createTheme(color, {
  scheme: lightPalette.scheme,
  frame: lightBrand.frame,
  frameHover: lightBrand.frameHover,
  frameSelected: lightBrand.frameSelected,
  page: lightBrand.page,
  subtle: lightBrand.subtle,
  raised: lightBrand.raised,
  overlay: lightBrand.overlay,
  inset: lightBrand.inset,
  text: lightBrand.text,
  textMuted: lightBrand.textMuted,
  textFaint: lightBrand.textFaint,
  textInverse: lightBrand.textInverse,
  borderSubtle: lightBrand.borderSubtle,
  border: lightBrand.border,
  borderStrong: lightBrand.borderStrong,
  accent: lightBrand.accent,
  accentHover: lightBrand.accentHover,
  accentStrong: lightBrand.accentStrong,
  accentText: lightBrand.accentText,
  accentMuted: lightBrand.accentMuted,
  accentBorder: lightBrand.accentBorder,
  onAccent: lightBrand.onAccent,
  selected: lightBrand.selected,
  focus: lightBrand.focus,
  success: lightPalette.success,
  successMuted: lightPalette.successMuted,
  successBorder: lightPalette.successBorder,
  warning: lightPalette.warning,
  warningMuted: lightPalette.warningMuted,
  warningBorder: lightPalette.warningBorder,
  danger: lightPalette.danger,
  dangerMuted: lightPalette.dangerMuted,
  dangerBorder: lightPalette.dangerBorder,
  info: lightPalette.info,
  infoMuted: lightPalette.infoMuted,
  infoBorder: lightPalette.infoBorder,
  backdrop: `color-mix(in oklab, ${lightBrand.shadow} 40%, transparent)`,
});

const lightShadow = stylex.createTheme(shadow, {
  sm: `0 1px 2px color-mix(in oklab, ${lightBrand.shadow} 6%, transparent)`,
  md: `0 2px 6px -1px color-mix(in oklab, ${lightBrand.shadow} 10%, transparent), 0 1px 2px color-mix(in oklab, ${lightBrand.shadow} 6%, transparent)`,
  lg: `0 12px 32px -8px color-mix(in oklab, ${lightBrand.shadow} 18%, transparent), 0 2px 6px color-mix(in oklab, ${lightBrand.shadow} 8%, transparent)`,
  xl: `0 28px 64px -18px color-mix(in oklab, ${lightBrand.shadow} 30%, transparent), 0 4px 12px color-mix(in oklab, ${lightBrand.shadow} 8%, transparent)`,
  frame: `0 1px 2px color-mix(in oklab, ${lightBrand.shadow} 5%, transparent)`,
});

export const lightTheme = [lightColor, lightShadow] as const;

const darkColor = stylex.createTheme(color, {
  scheme: darkPalette.scheme,
  frame: darkBrand.frame,
  frameHover: darkBrand.frameHover,
  frameSelected: darkBrand.frameSelected,
  page: darkBrand.page,
  subtle: darkBrand.subtle,
  raised: darkBrand.raised,
  overlay: darkBrand.overlay,
  inset: darkBrand.inset,
  text: darkBrand.text,
  textMuted: darkBrand.textMuted,
  textFaint: darkBrand.textFaint,
  textInverse: darkBrand.textInverse,
  borderSubtle: darkBrand.borderSubtle,
  border: darkBrand.border,
  borderStrong: darkBrand.borderStrong,
  accent: darkBrand.accent,
  accentHover: darkBrand.accentHover,
  accentStrong: darkBrand.accentStrong,
  accentText: darkBrand.accentText,
  accentMuted: darkBrand.accentMuted,
  accentBorder: darkBrand.accentBorder,
  onAccent: darkBrand.onAccent,
  selected: darkBrand.selected,
  focus: darkBrand.focus,
  success: darkPalette.success,
  successMuted: darkPalette.successMuted,
  successBorder: darkPalette.successBorder,
  warning: darkPalette.warning,
  warningMuted: darkPalette.warningMuted,
  warningBorder: darkPalette.warningBorder,
  danger: darkPalette.danger,
  dangerMuted: darkPalette.dangerMuted,
  dangerBorder: darkPalette.dangerBorder,
  info: darkPalette.info,
  infoMuted: darkPalette.infoMuted,
  infoBorder: darkPalette.infoBorder,
  backdrop: `color-mix(in oklab, ${darkBrand.shadow} 60%, transparent)`,
});

const darkShadow = stylex.createTheme(shadow, {
  sm: `0 1px 2px color-mix(in oklab, ${darkBrand.shadow} 40%, transparent)`,
  md: `0 2px 6px -1px color-mix(in oklab, ${darkBrand.shadow} 50%, transparent), 0 1px 2px color-mix(in oklab, ${darkBrand.shadow} 40%, transparent)`,
  lg: `0 4px 40px color-mix(in oklab, ${darkBrand.shadow} 10%, transparent), 0 3px 20px color-mix(in oklab, ${darkBrand.shadow} 12.5%, transparent), 0 3px 12px color-mix(in oklab, ${darkBrand.shadow} 12.5%, transparent), 0 2px 8px color-mix(in oklab, ${darkBrand.shadow} 12.5%, transparent), 0 1px 1px color-mix(in oklab, ${darkBrand.shadow} 12.5%, transparent)`,
  xl: `0 32px 72px -18px color-mix(in oklab, ${darkBrand.shadow} 60%, transparent), 0 6px 16px color-mix(in oklab, ${darkBrand.shadow} 35%, transparent)`,
  frame: `0 0.5px 1px 1px color-mix(in oklab, ${darkBrand.shadow} 30%, transparent)`,
});

export const darkTheme = [darkColor, darkShadow] as const;

const touchSizeTheme = stylex.createTheme(size, {
  controlSm: touchSize.controlSm,
  controlMd: touchSize.controlMd,
  controlLg: touchSize.controlLg,
  iconSm: touchSize.iconSm,
  icon: touchSize.icon,
  iconLg: touchSize.iconLg,
  toggle: touchSize.toggle,
  toggleMark: touchSize.toggleMark,
  switchWidth: touchSize.switchWidth,
  switchHeight: touchSize.switchHeight,
  sliderThumb: touchSize.sliderThumb,
  sliderTrack: touchSize.sliderTrack,
  togglePadding: touchSize.togglePadding,
  topbar: touchSize.topbar,
  fieldXs: touchSize.fieldXs,
  fieldSm: touchSize.fieldSm,
  fieldMd: touchSize.fieldMd,
  fieldLg: touchSize.fieldLg,
});

const touchFontTheme = stylex.createTheme(font, {
  xs: touchFont.xs,
  sm: touchFont.sm,
  md: touchFont.md,
  lg: touchFont.lg,
  xl: touchFont.xl,
  xxl: touchFont.xxl,
  xxxl: touchFont.xxxl,
  display: touchFont.display,
  displayLg: touchFont.displayLg,
});

/**
 * Touch density for a page on a shared tablet or kiosk that people tap and read
 * from arm's length. The smallest control reaches 44px, the minimum touch target,
 * and text grows one step. Checkboxes, radios, switches, and sliders grow with it.
 * `Page density="touch"` applies it to the page region, and `useOverlayDensity`
 * applies it to the overlays that the page opens.
 */
export const touchDensity = [touchSizeTheme, touchFontTheme] as const;
