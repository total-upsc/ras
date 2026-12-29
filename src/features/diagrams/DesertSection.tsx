import { useState } from "react";
import { DiagramFrame, type DiagramProps, usePhone } from "./Frame";

type Part = "dhora" | "talli" | "thali" | "khadin" | "rann";

const PARTS: Record<Part, { name: string; note: string }> = {
  dhora: { name: "Dhora (Dhori)", note: "A sand dune. Wave-like ones = DHORE; shifting ones = DHARIYAN (mostly Jaisalmer)." },
  talli: { name: "Talli / Playa", note: "The low bottom between dunes; rain collects as a short-lived salty lake. Mostly Jaisalmer." },
  thali: { name: "Thali", note: "Sandy upland with no river - Bikaner-Churu." },
  khadin: {
    name: "Khadin",
    note: "Earthen bund across a slope holds monsoon run-off; when the water dries, crops grow on the wet bed. Paliwal Brahmins, 15th century, north Jaisalmer.",
  },
  rann: {
    name: "Rann / Tat",
    note: "Salty, marshy, infertile low land. Salty ground water (old Tethys) rises by CAPILLARY action, the sun evaporates it and the salt crust stays. Hard rock below stops it draining.",
  },
};

/** A walk through desert landforms: dune, playa, upland, khadin and rann, with how each works. */
export default function DesertSection({ props }: DiagramProps) {
  const [sel, setSel] = useState<Part | null>((props?.show as Part) ?? null);
  const phone = usePhone();
  const on = (p: Part) => (sel === null || sel === p ? 1 : 0.35);
  const hit = (p: Part) => ({ className: "hot", onClick: () => setSel((s) => (s === p ? null : p)) });

  return (
    <DiagramFrame
      title="Desert landforms in one cross-section"
      hint="Tap a part"
      info={
        sel ? (
          <span>
            <strong>{PARTS[sel].name}</strong> - {PARTS[sel].note}
          </span>
        ) : (
          <span className="muted">Dhora - Talli - Thali - Khadin - Rann.</span>
        )
      }
    >
      <svg viewBox="0 84 640 170" role="img" aria-label="Cross-section of desert landforms">
        <rect x={0} y={200} width={640} height={50} fill="#c9b796" />
        {/* Thali: raised sandy upland, far left */}
        <g {...hit("thali")} opacity={on("thali")}>
          <path d="M0,200 L0,120 C30,116 80,116 110,122 L130,200Z" fill="#e6c98a" stroke="#a87a2c" />
          <text x={55} y={phone ? 110 : 112} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 22 : undefined }}>
            Thali
          </text>
        </g>
        {/* Dhora + Talli */}
        <g {...hit("dhora")} opacity={on("dhora")}>
          <path d="M130,200 C150,150 175,110 195,110 C215,112 230,160 245,200Z" fill="#e3b765" stroke="#a87a2c" />
          <path d="M275,200 C290,160 310,130 325,128 C345,130 355,170 365,200Z" fill="#e3b765" stroke="#a87a2c" />
          <text x={195} y={phone ? 104 : 102} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 22 : undefined }}>
            Dhora
          </text>
        </g>
        <g {...hit("talli")} opacity={on("talli")}>
          <path d="M240,200 C248,190 268,190 278,200Z" fill="#9cc8e8" stroke="#5b8fb5" />
          <rect x={235} y={180} width={50} height={22} fill="transparent" />
          <text x={260} y={phone ? 176 : 178} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 22 : undefined }}>
            {phone ? "Talli" : "Talli / playa"}
          </text>
        </g>
        {/* Khadin */}
        <g {...hit("khadin")} opacity={on("khadin")}>
          <path d="M365,200 L365,150 L470,192 L470,200Z" fill="#d7c39c" stroke="#8b6f47" />
          <path d="M420,186 L470,186 L470,200 L420,200Z" fill="#9cc8e8" />
          <path d="M470,200 L470,174 L484,174 L492,200Z" fill="#8b6f47" />
          {[430, 444, 458].map((x) => (
            <circle key={x} cx={x} cy={184} r={4} fill="#4f8a3c" />
          ))}
          <path d="M375,150 L430,176" stroke="var(--info)" strokeWidth={2} markerEnd="url(#ds-arr)" />
          <text x={420} y={140} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 22 : undefined }}>
            Khadin
          </text>
          <text x={phone ? 474 : 488} y={168} className="svg-small" style={{ fontSize: phone ? 21 : undefined }}>
            bund
          </text>
        </g>
        {/* Rann */}
        <g {...hit("rann")} opacity={on("rann")}>
          <rect x={500} y={196} width={140} height={6} fill="#ffffff" stroke="#bbb" />
          <rect x={500} y={226} width={140} height={14} fill="#9cc8e8" opacity={0.8} />
          {[520, 550, 580, 610].map((x) => (
            <path key={x} d={`M${x},226 L${x},206`} stroke="var(--info)" strokeWidth={1.6} markerEnd="url(#ds-arr)" />
          ))}
          {[535, 595].map((x) => (
            <path key={x} d={`M${x},192 L${x},170`} stroke="#e08a1e" strokeWidth={1.6} markerEnd="url(#ds-arr2)" />
          ))}
          <circle cx={620} cy={150} r={12} fill="#f6c343" />
          <text x={phone ? 560 : 570} y={140} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 22 : undefined }}>
            {phone ? "Rann" : "Rann / Tat"}
          </text>
          <text x={504} y={246} className="svg-small" style={{ fontSize: phone ? 21 : undefined }}>
            {phone ? "salt water" : "salty ground water"}
          </text>
        </g>
        <defs>
          <marker id="ds-arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="var(--info)" />
          </marker>
          <marker id="ds-arr2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#e08a1e" />
          </marker>
        </defs>
      </svg>
    </DiagramFrame>
  );
}
