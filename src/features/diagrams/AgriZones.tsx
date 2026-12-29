import { FARM_ZONES } from "@/content/geo/farming";
import ZoneMap from "./ZoneMap";

/** The ten agro-climatic zones. */
export default function AgriZones() {
  return <ZoneMap systems={FARM_ZONES} first="zones" />;
}
