import { useState } from "react";
import { DiagramFrame, type DiagramProps, usePhone } from "./Frame";

type Form = "sill" | "phacolith" | "laccolith" | "batholith";
const FORMS: Record<Form, [string, string]> = {
  sill: ["Sill", "A flat SHEET of magma between two rock layers."],
  phacolith: ["Phacolith", "WAVY: magma that filled the folds of bent layers."],
  laccolith: ["Laccolith", "A small MUSHROOM-shaped dome that pushes the layers up."],
  batholith: ["Batholith", "The BIGGEST and deepest: a huge granite dome. The ABU BLOCK is one, laid bare by erosion."],
};

/** Intrusive forms: magma that cooled under the ground, with the Abu batholith. */
export default function MagmaForms({ props }: DiagramProps) {
  const [sel, setSel] = useState<Form | null>((props?.show as Form) ?? null);
  const phone = usePhone();
  const part = (f: Form) => ({
    className: "hot",
    onClick: () => setSel((s) => (s === f ? null : f)),
    opacity: sel && sel !== f ? 0.35 : 1,
    fill: sel === f ? "var(--accent)" : "#d9603b",
  });
  return (
    <DiagramFrame
      title="Magma that cooled underground"
      hint="Tap a form"
      info={
        sel ? (
          <span>
            <strong>{FORMS[sel][0]}</strong> - {FORMS[sel][1]}
          </span>
        ) : (
          <span className="muted">Four shapes: sheet, wave, mushroom, giant dome.</span>
        )
      }
    >
      <svg viewBox="0 0 600 290" role="img" aria-label="Cross-section with sill, phacolith, laccolith and batholith">
        <path d="M0,46 Q120,34 240,48 T600,40 V290 H0Z" fill="#cdb48c" />
        <path d="M0,86 Q120,76 240,88 T600,80 V290 H0Z" fill="#bb9f74" />
        <path d="M0,130 Q120,120 240,132 T600,124 V290 H0Z" fill="#a98b60" />
        <path d="M0,176 Q120,168 240,178 T600,170 V290 H0Z" fill="#93764f" />
        <g {...part("batholith")}>
          <path d="M150,290 C160,215 235,190 300,190 C372,190 440,218 452,290Z" />
          <rect x={296} y={118} width={8} height={76} />
          <rect x={118} y={104} width={7} height={150} transform="rotate(-38 121 254)" opacity={0} />
        </g>
        <g {...part("sill")}>
          <rect x={36} y={98} width={170} height={13} rx={6} />
          <path d="M196,106 L236,212 L228,214 L188,108Z" />
        </g>
        <g {...part("laccolith")}>
          <path d="M250,122 Q300,62 350,122Z" />
        </g>
        <g {...part("phacolith")}>
          <path d="M410,112 Q440,78 470,112 T530,112 T590,112 L590,124 Q560,146 530,124 T470,124 T410,124Z" />
        </g>
        {(
          [
            ["sill", 120, 92],
            ["laccolith", 300, 80],
            ["phacolith", 500, 72],
            ["batholith", 300, 250],
          ] as [Form, number, number][]
        ).map(([f, x, y]) => (
          <text key={f} x={x} y={y} textAnchor="middle" className="svg-label" pointerEvents="none" style={{ fontSize: phone ? 22 : undefined }}>
            {FORMS[f][0]}
            {f === "batholith" ? " (Abu block)" : ""}
          </text>
        ))}
        <text x={8} y={26} className="svg-small" style={{ fontSize: phone ? 21 : undefined }}>
          ground surface
        </text>
      </svg>
    </DiagramFrame>
  );
}
