import type { DiagramLabels, RegressionLabels } from "@/lib/content";

/** Architecture of the Memo project, drawn instead of confidential screenshots. */
export function ArchitectureDiagram({ l }: { l: DiagramLabels }) {
  const box = (x: number, y: number, w: number, label: string, kind: "plain" | "strong" | "soft" = "plain") => (
    <g>
      <rect x={x} y={y} width={w} height={44} rx={6} className={`d-box d-${kind}`} />
      <text x={x + w / 2} y={y + 27} textAnchor="middle" className="d-label">
        {label}
      </text>
    </g>
  );
  return (
    <figure className="figure">
      <svg viewBox="0 0 520 330" role="img" aria-label={l.caption}>
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="d-arrowhead" />
          </marker>
        </defs>
        <text x="20" y="26" className="d-group">{l.clients}</text>
        {box(20, 40, 140, l.web)}
        {box(20, 96, 140, l.apps)}

        {box(200, 40, 150, l.dashboard, "strong")}
        {box(200, 96, 150, l.portal, "strong")}

        {box(200, 186, 150, l.api, "strong")}
        {box(390, 186, 110, l.auth, "soft")}
        {box(200, 268, 150, l.db, "soft")}
        {box(20, 186, 140, l.callcenter, "soft")}

        <path d="M160 62 H198" className="d-line" markerEnd="url(#arr)" />
        <path d="M160 118 H198" className="d-line" markerEnd="url(#arr)" />
        <path d="M275 140 V184" className="d-line" markerEnd="url(#arr)" markerStart="url(#arr)" />
        <path d="M350 208 H388" className="d-line" markerEnd="url(#arr)" />
        <path d="M275 230 V266" className="d-line" markerEnd="url(#arr)" markerStart="url(#arr)" />
        <path d="M160 208 H198" className="d-line" markerEnd="url(#arr)" />
      </svg>
      <figcaption>{l.caption}</figcaption>
    </figure>
  );
}

/** Before/after of the visual regression test pass at MeetMatch (≈60 min vs <3 min). */
export function RegressionBars({ l }: { l: RegressionLabels }) {
  const full = 400;
  const after = (3 / 60) * full;
  return (
    <figure className="figure">
      <svg viewBox="0 0 520 170" role="img" aria-label={`${l.before} ${l.beforeValue}, ${l.after} ${l.afterValue}`}>
        <text x="0" y="34" className="d-label-left">{l.before}</text>
        <rect x="0" y="44" width={full} height="30" rx="4" className="bar-before" />
        <text x={full + 12} y="65" className="d-value">{l.beforeValue}</text>

        <text x="0" y="118" className="d-label-left">{l.after}</text>
        <rect x="0" y="128" width={after} height="30" rx="4" className="bar-after" />
        <text x={after + 12} y="149" className="d-value d-value-strong">{l.afterValue}</text>
      </svg>
      <figcaption>{l.caption}</figcaption>
    </figure>
  );
}
