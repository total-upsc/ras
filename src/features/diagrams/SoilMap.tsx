import { SOILS } from "@/content/geo/soils";
import type { DiagramProps } from "./Frame";
import ZoneMap from "./ZoneMap";

/** Four soil maps in one. */
export default function SoilMap({ props }: DiagramProps) {
  return <ZoneMap systems={SOILS} first={(props?.view as string) ?? "general"} />;
}
