import { MASCOTS } from "@/content/geo/mascots";
import ZoneMap from "./ZoneMap";

/** One wild animal or bird for every old district. */
export default function MascotMap() {
  return <ZoneMap systems={MASCOTS} first="mascots" />;
}
