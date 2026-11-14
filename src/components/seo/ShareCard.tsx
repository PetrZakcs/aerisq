/** Shared 1200×630 layout for generated share images (opengraph-image routes). */
export const SHARE_SIZE = { width: 1200, height: 630 };

export function ShareCard({ eyebrow, title, sub, pill }: { eyebrow: string; title: string; sub?: string; pill?: string }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background: "radial-gradient(120% 120% at 85% 0%, #0f2a1f 0%, #070a09 55%, #050706 100%)",
        color: "#fafafa",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 34, letterSpacing: -1 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#34d399", display: "flex" }} />
          <span>Aeris</span>
          <span style={{ color: "#34d399", marginLeft: -14 }}>Q</span>
        </div>
        <div style={{ display: "flex", fontSize: 22, color: "#34d399", border: "2px solid rgba(52,211,153,.5)", borderRadius: 999, padding: "8px 20px", letterSpacing: 2 }}>
          {eyebrow}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ display: "flex", fontSize: 64, lineHeight: 1.08, letterSpacing: -2, maxWidth: 1040 }}>{title}</div>
        {sub && <div style={{ display: "flex", fontSize: 28, lineHeight: 1.35, color: "#a1a1aa", maxWidth: 980 }}>{sub}</div>}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", fontSize: 24, color: "#8e8e98" }}>aerisq.cz</div>
        {pill && (
          <div style={{ display: "flex", fontSize: 28, color: "#04130c", background: "#34d399", borderRadius: 999, padding: "14px 30px" }}>{pill}</div>
        )}
      </div>
    </div>
  );
}
