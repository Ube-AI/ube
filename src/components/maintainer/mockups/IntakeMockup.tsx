// =====================================================================
//  STEP 1: Intake — multi-source inbox
// =====================================================================
import { EnvelopeIcon, TrayIcon } from "@phosphor-icons/react"
import { Term } from "@/components/Term"
import { Logo } from "@/lib/logo"
import styles from "./intake-mockup.module.css"

export const IntakeMockup = () => {
  const items = [
    {
      src: "crashlytics",
      logo: <Logo name="firebase" size={16} />,
      label: "Crashlytics",
      title: "java.lang.NullPointerException",
      meta: "WidgetUnmount.dispose:42 · 2,184 users",
      badge: <span className="pill pill-error">CRASH</span>,
      tag: "REGRESSION",
    },
    {
      src: "sentry",
      logo: <Logo name="sentry" size={16} />,
      label: "Sentry",
      title: "TypeError: cannot read 'items' of undefined",
      meta: "RecipeList.tsx · 14 events · 8 users",
      badge: <span className="pill pill-error">ERROR</span>,
      tag: "NEW",
    },
    {
      src: "play",
      logo: <Logo name="googlePlay" size={16} />,
      label: "Play Console",
      title: (
        <>
          <Term term="anr" />: Input dispatching timed out
        </>
      ),
      meta: "0.4% of sessions · Pixel 7, Galaxy S22",
      badge: <span className="pill pill-warning">ANR</span>,
      tag: "SPIKE",
    },
    {
      src: "appstore",
      logo: <Logo name="apple" size={16} />,
      label: "App Store",
      title: "“It crashes when I open my saved recipes”",
      meta: "★ · @marisol_22 · v2.4.1",
      badge: <span className="pill pill-warning">★ 1</span>,
      tag: "NEW",
    },
    {
      src: "support",
      logo: <EnvelopeIcon size={16} color="var(--body)" aria-hidden="true" />,
      label: "Support",
      title: "Camera freezes on iPhone 15",
      meta: "tara@hey.com · 2 replies",
      badge: <span className="pill pill-muted">EMAIL</span>,
      tag: "REGRESSION",
    },
    {
      src: "deps",
      logo: <Logo name="react" size={16} />,
      label: "react-native",
      title: "0.76.3 → 0.77.0 available",
      meta: "minor · 3 breaking notes",
      badge: <span className="pill pill-muted">DEP</span>,
      tag: "UPGRADE",
    },
  ]

  return (
    <div className="mockup-chrome" style={{ width: "100%" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "12px 16px",
          borderBottom: "1px solid var(--hairline)",
          background: "var(--surface-elevated)",
        }}
      >
        <TrayIcon size={14} aria-hidden="true" />
        <span
          className="mono"
          style={{
            fontSize: 11,
            color: "var(--ink)",
            letterSpacing: 0.6,
          }}
        >
          Intake
        </span>
        <span style={{ flex: 1 }} />
        <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
          6 new · last sync 12s ago
        </span>
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "var(--accent)",
            boxShadow: "0 0 0 4px rgba(107, 63, 160, 0.18)",
          }}
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {items.map((it, i) => (
          <div
            key={i}
            className={styles["intake-row"]}
            style={{
              borderTop: i > 0 ? "1px solid var(--hairline-soft)" : "none",
            }}
          >
            <div className={styles["intake-logo"]}>{it.logo}</div>
            <div className={styles["intake-body"]}>
              <div className={`mono ${styles["intake-title"]}`}>{it.title}</div>
              <div className={`mono ${styles["intake-meta"]}`}>
                <span style={{ color: "var(--body)" }}>{it.label}</span> ·{" "}
                {it.meta}
              </div>
            </div>
            <div className={styles["intake-tags"]}>
              {it.badge}
              <span className="pill pill-accent" style={{ padding: "2px 7px" }}>
                <span
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: "var(--accent)",
                  }}
                />
                {it.tag}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
