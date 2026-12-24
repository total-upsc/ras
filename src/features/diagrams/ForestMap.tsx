import { FORESTS } from "@/content/geo/forests";
import type { DiagramProps } from "./Frame";
import ZoneMap from "./ZoneMap";

/** Forest types, and the first and last districts. */
export default function ForestMap({ props }: DiagramProps) {
  return <ZoneMap systems={FORESTS} first={(props?.view as string) ?? "types"} />;
}
