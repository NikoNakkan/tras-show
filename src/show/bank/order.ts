// «Βάλε στη σειρά»: entries listed oldest → newest (the show shuffles them).
// Sources: research/format-and-third-round.md (Wikipedia pages per show); the cult-moment sets
// use the dates in research/memes-*.md. Many moments only have an approximate year («~»), so
// every set keeps its entries years apart: the order is certain even where the year is not.
import type { OrderItem } from "../types";

export const ORDER: readonly OrderItem[] = [
  {
    id: "classics",
    entries: [
      { label: "Κωνσταντίνου και Ελένης", when: "Οκτ 1998" },
      { label: "Ποιος θέλει να γίνει εκατομμυριούχος", when: "Οκτ 1999" },
      { label: "Big Brother", when: "Σεπ 2001" },
      { label: "Survivor", when: "Σεπ 2003" },
    ],
  },
  {
    id: "games",
    entries: [
      { label: "Ο Πιο Αδύναμος Κρίκος", when: "Οκτ 2001" },
      { label: "Fame Story", when: "Σεπ 2002" },
      { label: "Deal", when: "Φεβ 2005" },
      { label: "Ράδιο Αρβύλα", when: "Απρ 2008" },
    ],
  },
  {
    id: "mixed",
    entries: [
      { label: "Στην υγειά μας", when: "2004" },
      { label: "Ράδιο Αρβύλα", when: "2008" },
      { label: "The Voice", when: "2014" },
      { label: "GNTM στο Star", when: "2018" },
    ],
  },
  {
    id: "survivor",
    entries: [
      { label: "Survivor με Αρναούτογλου", when: "2003" },
      { label: "Survivor στον ΣΚΑΪ με Τανιμανίδη", when: "2017" },
      { label: "Survivor με τον Λιανό μόνο του", when: "2020-21" },
      { label: "Survivor All Star", when: "2023" },
    ],
  },
  {
    id: "talent",
    entries: [
      { label: "Greek Idol", when: "Μάρ 2010" },
      { label: "MasterChef", when: "Οκτ 2010" },
      { label: "The Voice", when: "Ιαν 2014" },
      { label: "Fame Story (5ος κύκλος)", when: "Σεπ 2023" },
    ],
  },
  {
    id: "bigbrother",
    entries: [
      { label: "Big Brother στον ANT1", when: "2001" },
      { label: "Big Brother στο Alpha με Ρούλα Κορομηλά", when: "2010" },
      { label: "Big Brother στον ΣΚΑΪ", when: "2020" },
      { label: "Big Brother στον ΣΚΑΪ, ξανά", when: "2025" },
    ],
  },
  {
    id: "kontres",
    entries: [
      { label: "Το ARTE κάνει ρεπορτάζ για το Ερωτοδικείο", when: "1998" },
      { label: "«Κουμπάρ' κατσ' κατ» στο πρώτο Big Brother", when: "2001" },
      { label: "Άσπα: «Δεν καταλαβαίνω την έκρηξή σου» (Fame Story)", when: "2002" },
      { label: "Θεοφάνους: «Δεν ακούς ότι δεν τραγουδάς;» (X Factor)", when: "2019" },
    ],
  },
  {
    id: "atakes",
    entries: [
      { label: "«Μωρή Κατακουζήνα!» (Κωνσταντίνου και Ελένης)", when: "1998" },
      { label: "«Η ζωή κλέβει την παράσταση» (Big Brother)", when: "2001" },
      { label: "«Είμαι η Πετρούλα παντός καιρού»", when: "~2008" },
      { label: "«Και τώρα θα έρθει το τέλος του κόσμου» (Survivor)", when: "2017-19" },
    ],
  },
  {
    id: "spitia",
    entries: [
      { label: "Big Brother «The Wall»: πλούσιοι και φτωχοί", when: "2003" },
      { label: "«Big Mother»: οι μανάδες στο σπίτι", when: "2005" },
      { label: "Το Survivor πάει στην Παταγονία", when: "2010" },
      { label: "Ξεκινά το Power of Love", when: "2018" },
    ],
  },
  {
    id: "kouzina",
    entries: [
      { label: "Πρώτη εκπομπή του Ράδιο Αρβύλα", when: "2008" },
      { label: "Ξεκινά το MasterChef", when: "2010" },
      { label: "«— Το κρατς; — Το κράτησα» (MasterChef)", when: "~2019" },
      { label: "Κουτσόπουλος: «Η γιαγιά σου έστελνε φιλάκια;»", when: "2022" },
    ],
  },
  {
    id: "live",
    entries: [
      { label: "Ο Σχοινάς κάνει πρόταση γάμου on air", when: "1996-97" },
      { label: "Ο Τσάκας κερδίζει το πρώτο Big Brother", when: "2001" },
      { label: "Γουρούνι κυνηγάει ρεπόρτερ στην Κινέτα", when: "2019" },
      { label: "GNTM: «έπαιζε πόλο στην προηγούμενη ζωή του»", when: "2025" },
    ],
  },
  {
    id: "erotes",
    entries: [
      { label: "«Άρχεται η συνεδρίαση του Ερωτοδικείου»", when: "~1997" },
      { label: "Ξεκινά το Power of Love", when: "2018" },
      { label: "Ξεκινά το The Bachelor", when: "2020" },
      { label: "Ξεκινά το Love Island", when: "2022" },
    ],
  },
  {
    id: "memes",
    entries: [
      { label: "«Γιατί αργείς; Γιατί;» (βίντεο εκπαίδευσης)", when: "~2012" },
      { label: "Τανιμανίδης: «Θα έρθει το τέλος του κόσμου»", when: "2017-19" },
      { label: "Κουδουνάρης: «Προτιμώ να μου είσαι αντιπαθής…»", when: "2020" },
      { label: "Η ψησταριά ξαναφέρνει το «Γιατί αργείς;»", when: "2024" },
    ],
  },
];
