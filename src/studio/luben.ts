// Luben TV videos whose thumbnails and auto-frames make up the studio collage.
// Images are loaded straight from YouTube (i.ytimg.com), never copied into this repo.
// `keys` hide a picture while a question it would give away is in tonight's show.
export interface LubenVideo {
  id: string;
  keys?: string[];
}

export const LUBEN: LubenVideo[] = [
  { id: "5WLt7Fy-erE" }, // Ρουκ Ζουκ: η παίκτρια που άφησε τη Ζέτα με το στόμα ανοιχτό
  { id: "OYJO5MrJuwA" }, // Ρουκ Ζουκ: Coco από Trannos
  { id: "Xw0OCoxNoMo" }, // Ρουκ Ζουκ: το στρινγκ
  { id: "yvmNAb7G2Oo" }, // Γύρνα πίσω ρε: έχασε το πλοίο live
  { id: "ajs1UGKrTcc" }, // The Bachelor: η φασούλα με το ποδόσφαιρο
  { id: "GgsGFNS5Wjs" }, // The Bachelor: η τούρτα
  { id: "8tVPrd7gAoE", keys: ["finish:feta"] }, // ΕΧΩ ΦΕΤΑ ΠΡΟΒΛΗΜΑ
  { id: "NCYyZ1eucGA" }, // MasterChef: το κοτόπουλο
  { id: "SPXt_CoSkOg", keys: ["finish:amolyvdi"] }, // Ογκουνσότο: αμόλυβδη
  { id: "GTphF5iV-68", keys: ["finish:mourlo"] }, // Κύριος Αυγολέμονος
  { id: "EtTzR6j34O4" }, // Πώς τον λεν τον πελεκάνο;
  { id: "BdxAFSFuv0o" }, // Ο πιο αδύναμος κρίκος
  { id: "d82ilFtzYII" }, // Καρβέλας - Λυμπεράκη live
  { id: "5eOqiGNShuc" }, // GNTM 5: auditions
  { id: "7bwwHidY1oY" }, // GNTM 5: πρεμιέρα
  { id: "nY8Iw_GfspI", keys: ["finish:trelos"] }, // Τροχός της τύχης: ΡΕ ΕΙΣΑΙ ΤΡΕΛΟΣ ΡΕ;
  { id: "JQI339KfXss" }, // Φάρσα Χίου σε Ψινάκη
  { id: "tWWW0WFXEfM" }, // Deal: Μπίτζι
  { id: "lid3oHYLcnk" }, // Survivor Mortal Kombat
];

/** The thumbnail, plus three frames YouTube grabs from the video itself. */
const SHOTS = ["hqdefault", "hq1", "hq2", "hq3"];

export function lubenPictures(used: ReadonlySet<string>): string[] {
  return LUBEN.filter((v) => !v.keys?.some((k) => used.has(k))).flatMap((v) =>
    SHOTS.map((s) => `https://i.ytimg.com/vi/${v.id}/${s}.jpg`),
  );
}
