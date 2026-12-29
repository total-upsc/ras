import { DISTRICT_CROPS } from "@/content/geo/farming";
import ZoneMap from "./ZoneMap";

/** One chosen crop for every old district. */
export default function CropMap() {
  return <ZoneMap systems={DISTRICT_CROPS} first="crops" />;
}
