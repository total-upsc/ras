import type { ComponentType } from "react";
import type { DiagramId } from "@/domain/types";
import AgeLadder from "./AgeLadder";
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
};

export function Diagram({ id, props }: { id: DiagramId; props?: Record<string, unknown> }) {
  const C = REGISTRY[id];
  return <C props={props} />;
}
