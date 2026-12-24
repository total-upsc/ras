import type { DiagramProps } from "./Frame";
import PlaceMap, { dot, type Dot, type PlaceSet } from "./PlaceMap";

const TREE = "#2f9e68";
const GRASS = "#d9a63a";
const BIO = "#c5533f";
const THEME = "#7a5bc0";
const LAB = "#3f97d6";
const d = (color: string, ...a: Parameters<typeof dot>): Dot => ({ ...dot(...a), color });

const SETS: Record<string, PlaceSet> = {
  plants: {
    label: "Trees and grasses",
    short: "Plants",
    mark: "site",
    aravalli: true,
    key: [
      ["Tree or plant", TREE],
      ["Grass", GRASS],
    ],
    dots: [
      d(TREE, "Mount Abu", 72.71, 24.59, "Only evergreen forest; home of DICLIPTERA", "Dicliptera abuensis grows nowhere else.", true),
      d(TREE, "Banswara", 74.45, 23.55, "MOST teak", "Bamboo too."),
      d(TREE, "Barmer", 71.4, 25.75, "KUMAT, the edible gum", "Balotra side too."),
      d(TREE, "Khejarli", 73.15, 26.12, "363 lives for the KHEJRI, 1730", "Near Jodhpur. Amrita Devi."),
      d(TREE, "Jhalawar", 76.16, 24.6, "KHAIR and tendu of the south-east", "Kattha comes from khair."),
      d(GRASS, "Lathi belt", 71.5, 27.03, "SEVAN grass and the godawan", "Jaisalmer."),
      d(GRASS, "Tal Chhapar", 74.44, 27.8, "MOCHIYA grass and the blackbuck", "Churu."),
      d(GRASS, "Bikaner", 73.31, 28.02, "BUR grass", "Fodder."),
      d(GRASS, "Sawai Madhopur", 76.35, 26.0, "KHAS grass, for perfume", "Tonk and Bharatpur too."),
      d(GRASS, "Keoladeo", 77.52, 27.16, "ANCHA, a wetland grass", "Bharatpur.", true),
    ],
  },
  parks: {
    label: "Parks and institutes",
    short: "Parks",
    mark: "site",
    aravalli: true,
    key: [
      ["Biological park", BIO],
      ["Theme park or valley", THEME],
      ["Institute", LAB],
    ],
    dots: [
      d(BIO, "Sajjangarh", 73.64, 24.6, "Biological park of UDAIPUR", "Below the Monsoon Palace."),
      d(BIO, "Machia", 72.95, 26.38, "Biological park of JODHPUR", "Near Kaylana lake.", true),
      d(BIO, "Nahargarh", 75.87, 27.05, "Biological park of JAIPUR", "On the Delhi road."),
      d(BIO, "Abheda", 75.78, 25.17, "Biological park of KOTA", "Kota has an OXYGEN park too."),
      d(BIO, "Marudhara", 73.35, 28.1, "Biological park of BIKANER", "Bichhwal."),
      d(LAB, "CAZRI", 73.1, 26.15, "Studies the dry land, 1959, JODHPUR", "AFRI (1987) is in Jodhpur too."),
      d(THEME, "Kuldhara", 70.8, 26.82, "CACTUS park of JAISALMER", "The old empty village."),
      d(THEME, "Galtaji", 75.9, 26.72, "MONKEY valley", "Jaipur."),
      d(THEME, "Ranthambore", 76.45, 26.02, "DOG valley", "Sawai Madhopur."),
    ],
  },
};

/** Trees, grasses, parks and institutes, each view with a clue quiz. */
export default function GreenMap({ props }: DiagramProps) {
  return <PlaceMap title="Green map of Rajasthan" sets={SETS} first={(props?.view as string) ?? "plants"} />;
}
