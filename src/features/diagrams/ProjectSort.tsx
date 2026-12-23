import type { DiagramProps } from "./Frame";
import SortGame, { card as c, type SortSet } from "./SortGame";

const SETS: Record<string, SortSet> = {
  district: {
    label: "Districts",
    bins: ["Kota", "Bundi", "Baran", "Jhalawar", "Tonk", "Jalore", "Udaipur", "Dungarpur"],
    cards: [
      c("Navnera", "Kota", "On the Kalisindh. A barrage of Ram Jal Setu."),
      c("Harishchandra", "Kota", "Kota also has Takli and Alaniya."),
      c("Alaniya", "Kota", "Kota also has Gopalpura and Savan-Bhado."),
      c("Zigzag", "Bundi", "Z J G G C M L."),
      c("Gudha", "Bundi", "Z J G G C M L."),
      c("Lakheri", "Bundi", "Z J G G C M L."),
      c("Baithali", "Baran", "Baran also has Andheri and Lhasi."),
      c("Lhasi", "Baran", "Baran also has Baithali and Hathiyadeh."),
      c("Bheemsagar", "Jhalawar", "Jhalawar also has Manohar Thana and Gagrin."),
      c("Chhapi", "Jhalawar", "Jhalawar also has Choli and Piplad."),
      c("Bisalpur", "Tonk", "On the Banas."),
      c("Toradi Sagar", "Tonk", "Tonk also has Galwa."),
      c("Bankli", "Jalore", "On the Sukadi."),
      c("Som-Kagdar", "Udaipur", "Som-KAMLA-AMBA is in Dungarpur."),
      c("Som-Kamla-Amba", "Dungarpur", "Som-KAGDAR is in Udaipur."),
      c("Mansi-Wakal", "Udaipur", "Its tunnel gives water to Udaipur city."),
    ],
  },
  river: {
    label: "Rivers",
    bins: ["Banas", "Kalisindh", "Parvati", "Kul", "Mahi", "Sutlej", "Beas", "Yamuna"],
    cards: [
      c("Bisalpur dam", "Banas", "In Tonk."),
      c("Isarda dam", "Banas", "Part of Ram Jal Setu."),
      c("Navnera barrage", "Kalisindh", "In Kota."),
      c("Mahalpur barrage", "Parvati", "In Baran."),
      c("Ramgarh barrage", "Kul", "In Baran. Ramgarh DAM of Jaipur is on the Banganga."),
      c("Kagdi dam", "Mahi", "Pick-up dam of the Mahi."),
      c("Kadana dam", "Mahi", "In Gujarat."),
      c("Bhakra dam", "Sutlej", "In Bilaspur, Himachal."),
      c("Nangal dam", "Sutlej", "In Ropar, Punjab."),
      c("Pong dam", "Beas", "Rajasthan gets 59%."),
      c("Pandoh dam", "Beas", "Rajasthan gets 20%."),
      c("Lakhwar dam", "Yamuna", "In Dehradun, 300 MW."),
    ],
  },
};

/** Small dams and projects, one card at a time. */
export default function ProjectSort({ props }: DiagramProps) {
  return <SortGame title="Sort the projects" sets={SETS} first={(props?.set as string) ?? "district"} />;
}
