import type { ComponentType } from "react";
import type { DiagramId } from "@/domain/types";
import AgeLadder from "./AgeLadder";
import AreaCompare from "./AreaCompare";
import BorderMap from "./BorderMap";
import DistrictShapes from "./DistrictShapes";
import ExtentMap from "./ExtentMap";
import GlobeLines from "./GlobeLines";
import Orbit from "./Orbit";
import TimeCalc from "./TimeCalc";
import Drift from "./Drift";
import EarthShare from "./EarthShare";
import type { DiagramProps } from "./Frame";
import Geosyncline from "./Geosyncline";
import GtMap from "./GtMap";
import InlandRiver from "./InlandRiver";
import Profile from "./Profile";
import Saraswati from "./Saraswati";
import Volcano from "./Volcano";

/** DiagramId -> component. Content refers to diagrams only by id. */
const REGISTRY: Record<DiagramId, ComponentType<DiagramProps>> = {
  "earth-share": EarthShare,
  drift: Drift,
  geosyncline: Geosyncline,
  "gt-map": GtMap,
  "age-ladder": AgeLadder,
  profile: Profile,
  volcano: Volcano,
  saraswati: Saraswati,
  "inland-river": InlandRiver,
  "area-compare": AreaCompare,
  "border-map": BorderMap,
  "district-shapes": DistrictShapes,
  "extent-map": ExtentMap,
  "globe-lines": GlobeLines,
  orbit: Orbit,
  "time-calc": TimeCalc,
};

export function Diagram({ id, props }: { id: DiagramId; props?: Record<string, unknown> }) {
  const C = REGISTRY[id];
  return <C props={props} />;
}
