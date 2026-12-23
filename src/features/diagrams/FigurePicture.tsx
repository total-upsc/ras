import { figure, isFigure } from "@/content/figures";
import type { DiagramProps } from "./Frame";
import { FigureSvg } from "./FigureSvg";

/** The plain figure of a question, without its answer. */
export default function FigurePicture({ props }: DiagramProps) {
  const id = props?.fig;
  if (!isFigure(id)) return null;
  return (
    <div className="diagram" style={{ maxWidth: 480 }}>
      <FigureSvg f={figure(id)} label="Figure of the question" />
    </div>
  );
}
