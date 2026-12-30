// Tweaks panel mount (spec 0008). Pre-slice, the panel was rendered from
// inside LandingPageApp; spec 0008 hoists the mount up to BaseLayout so the
// per-page app islands can be deleted. BaseLayout gates this with
// `import.meta.env.DEV && <TweaksPanelMount client:only="react" />`, so the
// entire module is excluded from production bundles (Vite tree-shakes
// dev-only imports under `import.meta.env.DEV` branches).
//
// What lives here: the `useTweaks` hook + the CSS-variable side effects
// that translate tweak values into `:root` custom properties. These side
// effects are what give the in-page panel its live preview.
//
// Production note: the production code path never instantiates this
// component, so production reads its initial accent / cardTone from the
// inline `<style>` block in
// `src/pages/index.astro` (also derived from `TWEAK_DEFAULTS`). Spec 0009
// will wire the EDITMODE writeback so panel mutations persist to source.
import React from "react"

import {
  type AccentValue,
  type CardTone,
  type HeroCopy,
  type HeroVariant,
  TWEAK_DEFAULTS,
} from "@/data/tweak-defaults"
import { getAccentShades, getCardTone } from "@/lib/palette"
import { UbeHuePicker } from "./tweaks-config"
import {
  TweakRadio,
  TweakSection,
  TweakSelect,
  TweaksPanel,
  useTweaks,
} from "./tweaks-panel"

export const TweaksPanelMount = () => {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS)

  // Apply the chosen swatch's accent shades.
  React.useEffect(() => {
    const { accent, accentHover, accentSoft, accentTint } = getAccentShades(
      tweaks.accent,
    )
    const r = document.documentElement.style
    r.setProperty("--accent", accent)
    r.setProperty("--accent-hover", accentHover)
    r.setProperty("--accent-soft", accentSoft)
    r.setProperty("--accent-tint", accentTint)
  }, [tweaks.accent])

  React.useEffect(() => {
    const t = getCardTone(tweaks.cardTone)
    const r = document.documentElement.style
    r.setProperty("--card-bg", t.bg)
    r.setProperty("--card-border", t.border)
  }, [tweaks.cardTone])

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection title="Brand">
        <UbeHuePicker
          value={tweaks.accent}
          onChange={(v) => setTweak("accent", v as AccentValue)}
        />
      </TweakSection>
      <TweakSection title="Hero">
        <TweakRadio
          label="Hero visual"
          value={tweaks.heroVariant}
          onChange={(v) => setTweak("heroVariant", v as HeroVariant)}
          options={[
            { value: "pr", label: "PR + crash" },
            { value: "minimal", label: "Minimal" },
            { value: "split", label: "Split" },
          ]}
        />
        <TweakSelect
          label="Headline"
          value={tweaks.heroCopy}
          onChange={(v) => setTweak("heroCopy", v as HeroCopy)}
          options={[
            { value: "agent", label: "An agent that maintains your app…" },
            { value: "autopilot", label: "App maintenance, on autopilot." },
          ]}
        />
      </TweakSection>
      <TweakSection title="Cards">
        <TweakSelect
          label="Card tone"
          value={tweaks.cardTone}
          onChange={(v) => setTweak("cardTone", v as CardTone)}
          options={[
            { value: "charcoal", label: "Charcoal — design system" },
            { value: "warm", label: "Warm — brown (Cursor)" },
            { value: "neutral", label: "Neutral — near-black" },
            { value: "slate", label: "Slate — cool blue" },
            { value: "plum", label: "Plum — violet (matches accent)" },
            { value: "forest", label: "Forest — deep green" },
          ]}
        />
      </TweakSection>
    </TweaksPanel>
  )
}
