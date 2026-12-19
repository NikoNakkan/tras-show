// «Βάλε στη σειρά»: entries listed oldest → newest (the show shuffles them).
// Only series, cult films and shows, by premiere year: no memes or one-off moments. Every set
// keeps its entries years apart, so the order is certain even where a year is approximate.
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
    id: "erotes",
    entries: [
      { label: "Ερωτοδικείο", when: "~1997" },
      { label: "Ξεκινά το Power of Love", when: "2018" },
      { label: "Ξεκινά το The Bachelor", when: "2020" },
      { label: "Ξεκινά το Love Island", when: "2022" },
    ],
  },
  {
    id: "seires90",
    entries: [
      { label: "Οι Απαράδεκτοι", when: "1991" },
      { label: "Ντόλτσε Βίτα", when: "1995" },
      { label: "Κωνσταντίνου και Ελένης", when: "1998" },
      { label: "Είσαι το Ταίρι μου", when: "2001" },
    ],
  },
  {
    id: "seires00",
    entries: [
      { label: "Καλημέρα Ζωή", when: "1993" },
      { label: "Δυο Ξένοι", when: "1997" },
      { label: "Το Καφέ της Χαράς", when: "2003" },
      { label: "Ευτυχισμένοι Μαζί", when: "2007" },
    ],
  },
  {
    id: "seiresmix",
    entries: [
      { label: "Εγκλήματα", when: "1998" },
      { label: "Στο Παρά 5", when: "2005" },
      { label: "Το Νησί", when: "2010" },
      { label: "Άγριες Μέλισσες", when: "2019" },
    ],
  },
  {
    id: "films-old",
    entries: [
      { label: "Η κάλπικη λίρα", when: "1955" },
      { label: "Το ξύλο βγήκε από τον παράδεισο", when: "1959" },
      { label: "Ζητείται ψεύτης", when: "1961" },
      { label: "Η Σωφερίνα", when: "1964" },
    ],
  },
  {
    id: "films-new",
    entries: [
      { label: "Λούφα και Παραλλαγή", when: "1984" },
      { label: "Πάνω κάτω και πλαγίως", when: "1993" },
      { label: "Safe Sex", when: "1999" },
      { label: "Πολίτικη Κουζίνα", when: "2003" },
    ],
  },
  {
    id: "films-mix",
    entries: [
      { label: "Ο Μεθύστακας", when: "1950" },
      { label: "Αλέξης Ζορμπάς", when: "1964" },
      { label: "Βαλκανιζατέρ", when: "1997" },
      { label: "Κυνόδοντας", when: "2009" },
    ],
  },
  {
    id: "talent2",
    entries: [
      { label: "Super Idol", when: "2004" },
      { label: "Ελλάδα έχεις ταλέντο", when: "2007" },
      { label: "X Factor", when: "2008" },
      { label: "Greek Idol", when: "2010" },
    ],
  },
  {
    id: "world",
    entries: [
      { label: "Dallas", when: "1978" },
      { label: "Twin Peaks", when: "1990" },
      { label: "Friends", when: "1994" },
      { label: "Sex and the City", when: "1998" },
    ],
  },
];
