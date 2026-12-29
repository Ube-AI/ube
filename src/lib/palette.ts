// Ube — Brand palette: the lavender accent, OKLCH swatches sampled from the ube
// flesh photo, and the card-tone presets. Both ship to production: each page
// bakes the chosen swatch into its CSS variables at build time.
//
// The photo is entirely ube interior, so its hue barely moves (319°–331°) but
// lightness spans rim-light highlights down to shadow cores. Each swatch
// carries its own L/C/H so the picker reflects the real range of the tuber.

export type AccentShades = {
  accent: string
  accentHover: string
  accentSoft: string
  accentTint: string
}

export type UbeHue = {
  value: string
  H: number
  L: number
  C: number
  name: string
  note: string
  // Hand-picked shades. A swatch without them derives its own.
  shades?: AccentShades
}

export const UBE_HUES: UbeHue[] = [
  {
    // The design system's accent; the same values as the tokens in styles.css.
    value: "lavender",
    H: 299,
    L: 0.717,
    C: 0.137,
    name: "Lavender",
    note: "the design system's accent",
    shades: {
      accent: "#b08fed",
      accentHover: "#c9b3f5",
      accentSoft: "#4f3d7a",
      accentTint: "rgba(176, 143, 237, 0.14)",
    },
  },
  {
    value: "lift",
    H: 319,
    L: 0.62,
    C: 0.2,
    name: "Lifted Flesh",
    note: "rim-lit highlight",
  },
  {
    value: "flesh",
    H: 321,
    L: 0.56,
    C: 0.21,
    name: "Ube Flesh",
    note: "the iconic vivid violet",
  },
  {
    value: "heart",
    H: 322,
    L: 0.48,
    C: 0.2,
    name: "Tuber Heart",
    note: "rich saturated mid",
  },
  {
    value: "deep",
    H: 324,
    L: 0.4,
    C: 0.17,
    name: "Deep Ube",
    note: "flesh in shade",
  },
  {
    value: "core",
    H: 325,
    L: 0.33,
    C: 0.14,
    name: "Plum Core",
    note: "shadow plum",
  },
  {
    value: "wine",
    H: 327,
    L: 0.24,
    C: 0.1,
    name: "Wine Edge",
    note: "darkest cavity",
  },
]
const UBE_DEFAULT_KEY = "lavender"
export const getUbe = (key: string): UbeHue => {
  const found =
    UBE_HUES.find((u) => u.value === key) ||
    UBE_HUES.find((u) => u.value === UBE_DEFAULT_KEY)
  // UBE_HUES is non-empty and includes the default — found is always defined.
  // biome-ignore lint/style/noNonNullAssertion: see comment above
  return found!
}

export const getAccentShades = (key: string): AccentShades => {
  const { L, C, H, shades } = getUbe(key)
  return (
    shades ?? {
      accent: `oklch(${L} ${C} ${H})`,
      accentHover: `oklch(${Math.min(0.72, L + 0.1)} ${C} ${H})`,
      accentSoft: `oklch(${Math.max(0.18, L - 0.26)} ${Math.max(0.06, C - 0.08)} ${H})`,
      accentTint: `oklch(${L} ${C} ${H} / 0.14)`,
    }
  )
}

export type CardTone = { bg: string; border: string }
const CHARCOAL: CardTone = {
  bg: "#323138",
  border: "rgba(255, 255, 255, 0.07)",
}
const CARD_TONES: Record<string, CardTone> = {
  charcoal: CHARCOAL, // the design system's card surface
  warm: { bg: "#1D1B15", border: "#2A2720" }, // Cursor-style warm brown
  neutral: { bg: "#161617", border: "#23232A" }, // near-black, no hue
  slate: { bg: "#13151B", border: "#21242E" }, // cool blue-slate
  plum: { bg: "#181320", border: "#251E33" }, // violet, ties to accent
  forest: { bg: "#121814", border: "#1F2A23" }, // deep green
}
export const getCardTone = (key: string): CardTone =>
  CARD_TONES[key] ?? CHARCOAL
