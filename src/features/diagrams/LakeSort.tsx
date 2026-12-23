import type { DiagramProps } from "./Frame";
import SortGame, { card as c, type SortSet } from "./SortGame";

const SETS: Record<string, SortSet> = {
  traps: {
    label: "Places",
    bins: ["Bundi", "Baran", "Dungarpur", "Alwar", "Salumbar", "Udaipur", "Sirohi", "Bikaner"],
    cards: [
      c("Navlakha LAKE", "Bundi", "Lake Bundi, talab Baran, bawdi Dungarpur."),
      c("Navlakha TALAB", "Baran", "Lake Bundi, talab Baran, bawdi Dungarpur."),
      c("Navlakha BAWDI", "Dungarpur", "Lake Bundi, talab Baran, bawdi Dungarpur."),
      c("Jaisamand LAKE", "Salumbar", "The dam of this name is in Alwar."),
      c("Jaisamand DAM", "Alwar", "The lake of this name is in Salumbar."),
      c("Doodh TALAI", "Udaipur", "Beside Pichola. Doodh Bawdi is in Sirohi."),
      c("Doodh BAWDI", "Sirohi", "Doodh Talai is in Udaipur."),
      c("Ramgarh lake (crater)", "Baran", "Made by a meteor."),
      c("Gaib Sagar", "Dungarpur", "Also Edward Sagar."),
      c("Siliserh", "Alwar", "Near Sariska."),
      c("Nakki", "Sirohi", "On Mount Abu."),
      c("Kolayat", "Bikaner", "52 ghats, like Pushkar in Ajmer."),
      c("Jait Sagar", "Bundi", "Bundi also has Kanak Sagar."),
      c("Badi lake", "Udaipur", "Mahseer reserve."),
      c("Gajner", "Bikaner", "'Clear mirror of water'."),
    ],
  },
  builders: {
    label: "Builders",
    bins: ["Jai Singh", "Raj Singh", "Udai Singh", "Man Singh I", "Arnoraj", "Pratap Singh", "Vinay Singh", "Ganga Singh"],
    cards: [
      c("Jaisamand", "Jai Singh", "1685-91, on the Gomti."),
      c("Fateh Sagar (1688)", "Jai Singh", "Fateh Singh rebuilt it in 1888."),
      c("Rajsamand", "Raj Singh", "1662-76, first famine-relief lake."),
      c("Badi (Jana Sagar)", "Raj Singh", "The same king as Rajsamand."),
      c("Udaisagar", "Udai Singh", "1559-64, on the Ayad."),
      c("Mansagar", "Man Singh I", "1610, Jal Mahal inside."),
      c("Anasagar", "Arnoraj", "Also called Anaji, 1137."),
      c("Kaylana", "Pratap Singh", "1872, also Sir Pratap Sagar."),
      c("Siliserh", "Vinay Singh", "Alwar."),
      c("Gajner", "Ganga Singh", "Bikaner."),
    ],
  },
};

/** Same-name traps and builders, one card at a time. */
export default function LakeSort({ props }: DiagramProps) {
  return <SortGame title="Sort the lakes" sets={SETS} first={(props?.set as string) ?? "traps"} />;
}
