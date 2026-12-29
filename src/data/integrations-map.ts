// The first 12 tools and their links come from ube-platform's attribution
// graph, in its order, without BigQuery. TikTok Ads, Clarity, Creatify and
// Sett come from the site's own copy.
export const tools = [
  { id: "ube_sdk", label: "Ube Attribution SDK" },
  { id: "revenuecat", label: "RevenueCat" },
  { id: "firebase", label: "Firebase" },
  { id: "appsflyer", label: "AppsFlyer" },
  { id: "amplitude", label: "Amplitude" },
  { id: "posthog", label: "PostHog" },
  { id: "app_store_connect", label: "App Store Connect" },
  { id: "google_play", label: "Google Play" },
  { id: "admob", label: "AdMob" },
  { id: "github", label: "GitHub" },
  { id: "meta_ads", label: "Meta Ads" },
  { id: "google_ads", label: "Google Ads" },
  { id: "tiktok_ads", label: "TikTok Ads" },
  { id: "clarity", label: "Clarity" },
  { id: "creatify", label: "Creatify" },
  { id: "sett", label: "Sett" },
] as const satisfies readonly { id: string; label: string }[]

export type ToolId = (typeof tools)[number]["id"]
export type NodeId = ToolId | "ube"
type Handoff = { source: ToolId; target: ToolId }
type Spine = { source: ToolId; label: string; twoWay?: boolean }
export type Point = { x: number; y: number }

// Every tool is drawn the same size, and Ube larger.
export const HUB_RADIUS = 56
const TOOL_RADIUS = 26

// Links to Ube; a two-way link is one Ube also writes to. The last three come
// from the site's own copy.
export const spines: Spine[] = [
  { source: "revenuecat", label: "Revenue" },
  { source: "firebase", label: "Analytics" },
  { source: "appsflyer", label: "Attribution" },
  { source: "amplitude", label: "Events" },
  { source: "posthog", label: "Events" },
  { source: "admob", label: "Ad revenue" },
  { source: "github", label: "Source" },
  { source: "meta_ads", label: "Campaigns & metrics", twoWay: true },
  { source: "google_ads", label: "Campaigns & metrics", twoWay: true },
  { source: "tiktok_ads", label: "Campaigns & metrics", twoWay: true },
  { source: "creatify", label: "Ad creatives" },
  { source: "sett", label: "Ad creatives" },
]

// Links between tools, set up in a vendor's dashboard or wired by the Ube
// SDK. The last two come from the site's own copy.
export const handoffs: Handoff[] = [
  { source: "ube_sdk", target: "appsflyer" },
  { source: "ube_sdk", target: "firebase" },
  { source: "revenuecat", target: "amplitude" },
  { source: "revenuecat", target: "posthog" },
  { source: "app_store_connect", target: "revenuecat" },
  { source: "google_play", target: "firebase" },
  { source: "google_play", target: "google_ads" },
  { source: "revenuecat", target: "firebase" },
  { source: "revenuecat", target: "appsflyer" },
  { source: "appsflyer", target: "amplitude" },
  { source: "appsflyer", target: "meta_ads" },
  { source: "appsflyer", target: "google_ads" },
  { source: "appsflyer", target: "admob" },
  { source: "firebase", target: "admob" },
  { source: "firebase", target: "google_ads" },
  { source: "admob", target: "google_ads" },
  { source: "appsflyer", target: "tiktok_ads" },
  { source: "ube_sdk", target: "clarity" },
]

export const linkKinds = ["handoff", "spine"] as const
export type LinkKind = (typeof linkKinds)[number]
export type Link = {
  source: NodeId
  target: NodeId
  kind: LinkKind
  twoWay: boolean
}

// Every link the map draws: the handoffs, then the links to Ube.
export const links: Link[] = [
  ...handoffs.map((handoff) => ({
    ...handoff,
    kind: "handoff" as const,
    twoWay: false,
  })),
  ...spines.map((spine) => ({
    source: spine.source,
    target: "ube" as const,
    kind: "spine" as const,
    twoWay: spine.twoWay ?? false,
  })),
]

export const radiusOf = (id: NodeId) =>
  id === "ube" ? HUB_RADIUS : TOOL_RADIUS

function towards(point: Point, target: Point, distance: number): Point {
  const ux = target.x - point.x
  const uy = target.y - point.y
  const span = Math.max(1, Math.hypot(ux, uy))
  return {
    x: point.x + (ux / span) * distance,
    y: point.y + (uy / span) * distance,
  }
}

// Each kind's arrowhead size, in map units. The hero's marker draws a head in
// an 8 by 8 box with its base on the line's end and its tip 7 box units on, so
// the tip reaches 7/8 of the size past the line.
export const arrowSize: Record<LinkKind, number> = { handoff: 6, spine: 7 }
const arrowReach = (kind: LinkKind) => (arrowSize[kind] * 7) / 8

// How far, in map units, both ends of a bent link must stay short of the point
// its bend pulls towards. Closer, the line hooks just before its arrowhead;
// past that point it folds back and the head points away from the circle.
const MIN_BEND_ROOM = 12

// A link bends to the same side of its direction as on the panel, and stops
// short of the rims of its two circles: 4 map units at a plain end and 6 at an
// end with an arrowhead. There the line also stops short by the head's length,
// so the tip lands 6 short of the rim. A two-way link has a head at both ends.
// A link too short to bend without hooking runs straight.
export function linkCurve(
  from: Point,
  to: Point,
  fromRadius: number,
  toRadius: number,
  { twoWay, kind }: Pick<Link, "twoWay" | "kind">,
) {
  const dx = to.x - from.x
  const dy = to.y - from.y
  const length = Math.max(1, Math.hypot(dx, dy))
  const bend = Math.min(90, length * 0.2)
  const control = {
    x: (from.x + to.x) / 2 - (dy / length) * bend,
    y: (from.y + to.y) / 2 + (dx / length) * bend,
  }
  const reach = arrowReach(kind)
  const startsAt = fromRadius + (twoWay ? 6 + reach : 4)
  const endsAt = toRadius + 6 + reach
  const room = Math.min(
    Math.hypot(control.x - from.x, control.y - from.y) - startsAt,
    Math.hypot(control.x - to.x, control.y - to.y) - endsAt,
  )
  if (room < MIN_BEND_ROOM) {
    const start = towards(from, to, startsAt)
    const end = towards(to, from, endsAt)
    return {
      start,
      control: { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 },
      end,
    }
  }
  return {
    start: towards(from, control, startsAt),
    control,
    end: towards(to, control, endsAt),
  }
}

// The hero's drawing: 4:5, so on a phone it stands a little taller than it is
// wide. The positions come from scripts/layout-integrations-map.ts: after
// changing the tools or links, run `npm run layout-map` and it rewrites them.
export const heroLayout = {
  width: 520,
  height: 650,
  positions: {
    ube: { x: 268, y: 333 },
    ube_sdk: { x: 103, y: 588 },
    revenuecat: { x: 487.1, y: 128.2 },
    firebase: { x: 488, y: 581.6 },
    appsflyer: { x: 32, y: 147.3 },
    amplitude: { x: 297.2, y: 127.3 },
    posthog: { x: 409.7, y: 243.7 },
    app_store_connect: { x: 409.4, y: 43.7 },
    google_play: { x: 342.1, y: 588 },
    admob: { x: 216.8, y: 489.2 },
    github: { x: 398.3, y: 356.3 },
    meta_ads: { x: 154.4, y: 335.6 },
    google_ads: { x: 228.3, y: 580.8 },
    tiktok_ads: { x: 128.7, y: 208.4 },
    clarity: { x: 75.9, y: 453.1 },
    creatify: { x: 342.3, y: 456.9 },
    sett: { x: 218.9, y: 200.3 },
  },
} as const satisfies {
  width: number
  height: number
  positions: Record<NodeId, Point>
}

export const nodeIds: NodeId[] = ["ube", ...tools.map((tool) => tool.id)]
