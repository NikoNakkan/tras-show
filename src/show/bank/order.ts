// «Βάλε στη σειρά»: entries listed oldest → newest (the show shuffles them).
// Sources: research/format-and-third-round.md (Wikipedia pages per show).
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
];
