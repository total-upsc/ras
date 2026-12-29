import { useState } from "react";
import { DiagramFrame, Seg, type DiagramProps, usePhone } from "./Frame";

type Mode = "normal" | "inland";

/** A river that reaches the sea vs one that dies in the sand. */
export default function InlandRiver({ props }: DiagramProps) {
  const [mode, setMode] = useState<Mode>(props?.mode === "inland" ? "inland" : "normal");
  const phone = usePhone();
  const normal = mode === "normal";
  const river = "M40,70 C120,90 150,150 230,150 S360,120 420,170 S520,210 " + (normal ? "590,200" : "470,190");

  return (
    <DiagramFrame
      title="Normal river vs inland river"
      controls={
        <Seg<Mode>
          label="River type"
          value={mode}
          onChange={setMode}
          options={[
            ["normal", "Normal"],
            ["inland", "Inland"],
          ]}
        />
      }
      info={
        normal ? (
          <span>
            <strong>Normal river</strong> reaches a sea. Chambal → Yamuna → Ganga → Bay of Bengal. Luni → Rann of Kutch (Arabian Sea side).
          </span>
        ) : (
          <span>
            <strong>Inland river</strong> never reaches a sea - it soaks into sand or ends in a salt lake. Rajasthan: <strong>Ghaggar, Kantli, Kakni</strong>.
            Cause: low rain + sand + no slope to the sea.
          </span>
        )
      }
    >
      <svg viewBox="0 0 600 240" role="img" aria-label={normal ? "River reaching the sea" : "River ending in the desert"}>
        <rect width="600" height="240" fill={normal ? "var(--surface)" : "#f3e6c6"} style={{ transition: "fill .5s" }} />
        <path d="M0,80 L30,30 L60,70 L85,40 L110,80Z" fill="#9b8b73" />
        <text x="55" y={phone ? 104 : 100} textAnchor="middle" className="svg-small" style={{ fontSize: phone ? 22 : undefined }}>
          {phone ? "source" : "hills / source"}
        </text>
        {normal ? (
          <>
            <path d="M560,0 L600,0 L600,240 L540,240 Q520,200 560,160 Q590,100 560,0Z" fill="var(--sea)" />
            <text x="575" y="120" textAnchor="middle" className="svg-label" style={{ writingMode: "vertical-rl", fontSize: phone ? 22 : undefined }}>
              SEA
            </text>
          </>
        ) : (
          <>
            {[120, 260, 380, 510].map((x, i) => (
              <path key={x} d={`M${x - 40},${215 - (i % 2) * 10} Q${x},${185 - (i % 2) * 10} ${x + 40},${215 - (i % 2) * 10}`} fill="#e3c88a" />
            ))}
            <ellipse cx="505" cy="192" rx="36" ry="12" fill="#f8f4ea" stroke="#c9b27c" />
            <text x="505" y={phone ? 228 : 222} textAnchor="middle" className="svg-small" style={{ fontSize: phone ? 22 : undefined }}>
              {phone ? "salt flat" : "soaks in / salt flat"}
            </text>
          </>
        )}
        <path
          d={river}
          fill="none"
          stroke="var(--tethys)"
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={normal ? undefined : "900"}
          strokeDashoffset={0}
          style={{ transition: "d .5s" }}
        />
        {!normal && <path d="M440,180 Q458,186 470,190" stroke="#e3c88a" strokeWidth={10} strokeLinecap="round" />}
        <text x={phone ? 330 : 230} y={phone ? 112 : 140} textAnchor="middle" className="svg-label" style={{ fontSize: phone ? 22 : undefined }}>
          {normal ? "Chambal / Luni" : "Ghaggar / Kantli / Kakni"}
        </text>
      </svg>
    </DiagramFrame>
  );
}
