// PostHog — web analytics, session replay and heatmaps for ube.dev.
//
// This is the same PostHog project as the app at app.ube.dev, on purpose: the
// two share an identity cookie on `.ube.dev`, so a visit here, the signup and
// the use of the app are one person's timeline. `environment` keeps staging of
// the app out of the charts.
//
// Mirrors Amplitude.astro: nothing loads off ube.dev. Escape hatch for local
// verification: ?posthog=1.
import type { PostHog } from "posthog-js"

// Public and write-only.
const PROJECT_TOKEN = "phc_xxh2fJvoEVsx9UKG6wvA4FobXH96j3JuUt9voBp7YVa2"

// Null where nothing is tracked, or where the visitor's browser blocks it.
let client: Promise<PostHog | null> = Promise.resolve(null)

export const initPostHog = (): void => {
  const isLive =
    location.hostname === "ube.dev" || location.hostname.endsWith(".ube.dev")
  if (!isLive && !location.search.includes("posthog=1")) return
  client = Promise.all([
    import("posthog-js"),
    // Bundled, because ad blockers list these files by name on any domain.
    import("posthog-js/dist/posthog-recorder"),
    import("posthog-js/dist/dead-clicks-autocapture"),
    import("posthog-js/dist/web-vitals-with-attribution"),
  ])
    .then(([{ default: posthog }]) => {
      posthog.init(PROJECT_TOKEN, {
        // PostHog's proxy on our own domain, because ad blockers list PostHog's.
        // They block `/i/v0/e/` on any domain too; PostHog also takes events at `/e/`.
        api_host: "https://u.ube.dev",
        rewriteRequestPath: (url) => {
          if (url.pathname === "/i/v0/e/") url.pathname = "/e/"
          return url
        },
        ui_host: "https://us.posthog.com",
        defaults: "2026-08-30",
        person_profiles: "always",
        capture_heatmaps: true,
        capture_dead_clicks: true,
        capture_performance: { web_vitals: true, network_timing: true },
        session_recording: {
          // Replays show what visitors type, passwords excepted.
          maskAllInputs: false,
          maskInputOptions: { password: true },
        },
        before_send: (event) =>
          event && {
            ...event,
            properties: {
              ...event.properties,
              environment: isLive ? "production" : "local",
            },
          },
      })
      return posthog
    })
    .catch(() => null)
}

export const captureInPostHog = (
  name: string,
  props?: Record<string, unknown>,
): void => {
  void client.then((posthog) => {
    if (!posthog) return
    // A property rather than `identify`: the app identifies people by their
    // user id, and PostHog will not merge someone who already has another id.
    const email = props?.["email"]
    if (name === "request_access_submitted" && typeof email === "string") {
      posthog.setPersonProperties({ email })
    }
    posthog.capture(name, props)
  })
}
