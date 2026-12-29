import type { ComponentType } from "react";
import type { DiagramId } from "@/domain/types";
import AravalliMap from "./AravalliMap";
import SoilMap from "./SoilMap";
import SoilMix from "./SoilMix";
import SoilProfile from "./SoilProfile";
import SoilWater from "./SoilWater";
import SaltRise from "./SaltRise";
import SoilErosion from "./SoilErosion";
import PhScale from "./PhScale";
import SoilSort from "./SoilSort";
import MineralMap from "./MineralMap";
import MineralSort from "./MineralSort";
import OreBirth from "./OreBirth";
import MarbleSlabs from "./MarbleSlabs";
import MineralShare from "./MineralShare";
import OilTrap from "./OilTrap";
import CoalLadder from "./CoalLadder";
import MineralTimeline from "./MineralTimeline";
import ForestMap from "./ForestMap";
import GreenMap from "./GreenMap";
import ForestSort from "./ForestSort";
import ForestTimeline from "./ForestTimeline";
import RainForest from "./RainForest";
import ForestGrid from "./ForestGrid";
import CanopyLab from "./CanopyLab";
import KhejriParts from "./KhejriParts";
import WildlifeMap from "./WildlifeMap";
import WildlifeSort from "./WildlifeSort";
import WildlifeTimeline from "./WildlifeTimeline";
import ProtectLadder from "./ProtectLadder";
import ReserveRings from "./ReserveRings";
import SariskaStory from "./SariskaStory";
import WireLab from "./WireLab";
import MascotMap from "./MascotMap";
import FarmYear from "./FarmYear";
import CropSort from "./CropSort";
import CropShare from "./CropShare";
import AgriZones from "./AgriZones";
import CropMap from "./CropMap";
import HillFarm from "./HillFarm";
import AgriMap from "./AgriMap";
import HerdLab from "./HerdLab";
import LivestockSort from "./LivestockSort";
import FarmPairs from "./FarmPairs";
import CropNeeds from "./CropNeeds";
import CropPodium from "./CropPodium";
import FarmTimeline from "./FarmTimeline";
import GeoOrder from "./GeoOrder";
import GeoPairs from "./GeoPairs";
import BorderSort from "./BorderSort";
import BorderWalk from "./BorderWalk";
import LocationTimeline from "./LocationTimeline";
import DesertSort from "./DesertSort";
import DuneLab from "./DuneLab";
import PeopleMap from "./PeopleMap";
import RankLadder from "./RankLadder";
import HundredPeople from "./HundredPeople";
import TribeMap from "./TribeMap";
import TribeSort from "./TribeSort";
import IndustryShare from "./IndustryShare";
import WeightLab from "./WeightLab";
import DecadeGrowth from "./DecadeGrowth";
import EnergyMap from "./EnergyMap";
import EnergySort from "./EnergySort";
import EnergyPairs from "./EnergyPairs";
import EnergyTimeline from "./EnergyTimeline";
import PowerDay from "./PowerDay";
import BigOrSmall from "./BigOrSmall";
import TourMap from "./TourMap";
import TourSort from "./TourSort";
import TourPairs from "./TourPairs";
import TourTimeline from "./TourTimeline";
import FactoryMap from "./FactoryMap";
import IndustryPairs from "./IndustryPairs";
import SizeLab from "./SizeLab";
import FactorySort from "./FactorySort";
import IndustryTimeline from "./IndustryTimeline";
import CountFigure from "./CountFigure";
import FigurePicture from "./FigurePicture";
import PatternLab from "./PatternLab";
import GridLab from "./GridLab";
import CountGame from "./CountGame";
import PeakChart from "./PeakChart";
import FoldWear from "./FoldWear";
import MagmaForms from "./MagmaForms";
import PlainsMap from "./PlainsMap";
import Gully from "./Gully";
import HadotiMap from "./HadotiMap";
import ClimateLab from "./ClimateLab";
import ElNino from "./ElNino";
import ClimateZones from "./ClimateZones";
import CodeDecoder from "./CodeDecoder";
import SeasonWheel from "./SeasonWheel";
import SunPath from "./SunPath";
import HotWinds from "./HotWinds";
import MonsoonMap from "./MonsoonMap";
import RainMap from "./RainMap";
import RiverMap from "./RiverMap";
import RiverJourney from "./RiverJourney";
import RainDrop from "./RainDrop";
import DrainagePatterns from "./DrainagePatterns";
import DamMap from "./DamMap";
import RiverRank from "./RiverRank";
import TributarySort from "./TributarySort";
import ChambalDams from "./ChambalDams";
import LakeMap from "./LakeMap";
import SaltLake from "./SaltLake";
import LakeView from "./LakeView";
import LakeSort from "./LakeSort";
import LakeTimeline from "./LakeTimeline";
import CanalMap from "./CanalMap";
import ProjectMap from "./ProjectMap";
import ProjectSort from "./ProjectSort";
import IrrigationShare from "./IrrigationShare";
import LiftLab from "./LiftLab";
import WaterLog from "./WaterLog";
import WaterStore from "./WaterStore";
import WaterLevel from "./WaterLevel";
import WaterTimeline from "./WaterTimeline";
import AgeLadder from "./AgeLadder";
import DivisionsMap from "./DivisionsMap";
import ReliefProfile from "./ReliefProfile";
import DuneTypes from "./DuneTypes";
import DesertSection from "./DesertSection";
import DesertPlaces from "./DesertPlaces";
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
  "divisions-map": DivisionsMap,
  "relief-profile": ReliefProfile,
  "dune-types": DuneTypes,
  "desert-section": DesertSection,
  "desert-places": DesertPlaces,
  "aravalli-map": AravalliMap,
  "peak-chart": PeakChart,
  "fold-wear": FoldWear,
  "magma-forms": MagmaForms,
  "plains-map": PlainsMap,
  gully: Gully,
  "hadoti-map": HadotiMap,
  "climate-lab": ClimateLab,
  "el-nino": ElNino,
  "climate-zones": ClimateZones,
  "code-decoder": CodeDecoder,
  "season-wheel": SeasonWheel,
  "sun-path": SunPath,
  "hot-winds": HotWinds,
  "monsoon-map": MonsoonMap,
  "rain-map": RainMap,
  "river-map": RiverMap,
  "river-journey": RiverJourney,
  "rain-drop": RainDrop,
  "drainage-patterns": DrainagePatterns,
  "dam-map": DamMap,
  "river-rank": RiverRank,
  "tributary-sort": TributarySort,
  "chambal-dams": ChambalDams,
  "lake-map": LakeMap,
  "salt-lake": SaltLake,
  "lake-view": LakeView,
  "lake-sort": LakeSort,
  "lake-timeline": LakeTimeline,
  "canal-map": CanalMap,
  "project-map": ProjectMap,
  "project-sort": ProjectSort,
  "irrigation-share": IrrigationShare,
  "lift-lab": LiftLab,
  "water-log": WaterLog,
  "water-store": WaterStore,
  "water-level": WaterLevel,
  "water-timeline": WaterTimeline,
  "soil-map": SoilMap,
  "soil-mix": SoilMix,
  "soil-profile": SoilProfile,
  "soil-water": SoilWater,
  "salt-rise": SaltRise,
  "soil-erosion": SoilErosion,
  "ph-scale": PhScale,
  "soil-sort": SoilSort,
  "mineral-map": MineralMap,
  "mineral-sort": MineralSort,
  "ore-birth": OreBirth,
  "marble-slabs": MarbleSlabs,
  "mineral-share": MineralShare,
  "oil-trap": OilTrap,
  "coal-ladder": CoalLadder,
  "mineral-timeline": MineralTimeline,
  "forest-map": ForestMap,
  "green-map": GreenMap,
  "forest-sort": ForestSort,
  "forest-timeline": ForestTimeline,
  "rain-forest": RainForest,
  "forest-grid": ForestGrid,
  "canopy-lab": CanopyLab,
  "khejri-parts": KhejriParts,
  "wildlife-map": WildlifeMap,
  "wildlife-sort": WildlifeSort,
  "wildlife-timeline": WildlifeTimeline,
  "protect-ladder": ProtectLadder,
  "reserve-rings": ReserveRings,
  "sariska-story": SariskaStory,
  "wire-lab": WireLab,
  "mascot-map": MascotMap,
  "farm-year": FarmYear,
  "crop-sort": CropSort,
  "crop-share": CropShare,
  "agri-zones": AgriZones,
  "crop-map": CropMap,
  "hill-farm": HillFarm,
  "agri-map": AgriMap,
  "herd-lab": HerdLab,
  "livestock-sort": LivestockSort,
  "farm-pairs": FarmPairs,
  "crop-needs": CropNeeds,
  "crop-podium": CropPodium,
  "farm-timeline": FarmTimeline,
  "geo-order": GeoOrder,
  "geo-pairs": GeoPairs,
  "border-sort": BorderSort,
  "border-walk": BorderWalk,
  "location-timeline": LocationTimeline,
  "desert-sort": DesertSort,
  "dune-lab": DuneLab,
  "people-map": PeopleMap,
  "rank-ladder": RankLadder,
  "hundred-people": HundredPeople,
  "tribe-map": TribeMap,
  "tribe-sort": TribeSort,
  "industry-share": IndustryShare,
  "weight-lab": WeightLab,
  "factory-map": FactoryMap,
  "factory-sort": FactorySort,
  "industry-timeline": IndustryTimeline,
  "industry-pairs": IndustryPairs,
  "size-lab": SizeLab,
  "decade-growth": DecadeGrowth,
  "energy-map": EnergyMap,
  "energy-sort": EnergySort,
  "energy-pairs": EnergyPairs,
  "energy-timeline": EnergyTimeline,
  "power-day": PowerDay,
  "big-or-small": BigOrSmall,
  "tour-map": TourMap,
  "tour-sort": TourSort,
  "tour-pairs": TourPairs,
  "tour-timeline": TourTimeline,
  "count-figure": CountFigure,
  "figure-picture": FigurePicture,
  "pattern-lab": PatternLab,
  "grid-lab": GridLab,
  "count-game": CountGame,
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
