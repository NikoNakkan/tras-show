// Info cards for multiple choice (the show behind each question; the fact is on the item) and
// for «Βάλε στη σειρά» (a fun fact per set, shown with the answer). Sources: research/*.md.
import type { Info } from "../types";

const BB1 = { show: "Big Brother", channel: "ANT1", year: "2001" };
const SURV03 = { show: "Survivor", channel: "MEGA", year: "2003" };
const ARVYLA = { show: "Ράδιο Αρβύλα", channel: "ANT1", year: "2008–" };
const XF = { show: "X Factor", channel: "ANT1", year: "2008–11" };
const EET = { show: "Ελλάδα έχεις ταλέντο", channel: "ANT1" };
const EROTO = { show: "Ερωτοδικείο", channel: "New Channel", year: "~1997" };

export const CHOICE_INFO: Record<string, Info> = {
  q1: BB1, q2: BB1, q3: BB1,
  q4: SURV03, q5: SURV03, q23: SURV03,
  q6: { show: "Survivor", channel: "ΣΚΑΪ", year: "2017" },
  q7: { show: "Survivor", channel: "ΣΚΑΪ", year: "2017" },
  q8: ARVYLA, q9: ARVYLA, q10: ARVYLA,
  q11: { show: "Fame Story", channel: "ANT1", year: "2002" },
  q12: { show: "Fame Story 2", channel: "ANT1", year: "2004" },
  q13: { show: "Love Island", channel: "ΣΚΑΪ", year: "2022" },
  q14: { show: "Love Island", channel: "ΣΚΑΪ", year: "2022" },
  q15: { show: "Power of Love", channel: "ΣΚΑΪ", year: "2018" },
  q16: { show: "The Bachelor", channel: "Alpha", year: "2020" },
  q17: { show: "The Bachelor", channel: "Alpha", year: "2020" },
  q18: XF,
  q19: { show: "Dancing with the Stars", channel: "ANT1", year: "2010" },
  q20: { show: "Πρωινός Καφές", channel: "ANT1", year: "1995–2005" },
  q21: { show: "Survivor", channel: "ΣΚΑΪ", year: "2018" },
  q22: { show: "Survivor", channel: "ΣΚΑΪ", year: "2020–23" },
  q24: { show: "Survivor Ελλάδα–Τουρκία", channel: "MEGA", year: "2006" },
  q25: { show: "Survivor", year: "2010" },
  q26: { show: "Big Brother «The Wall»", year: "2003" },
  q27: { show: "Big Mother", channel: "ANT1", year: "2005" },
  q28: { show: "Big Brother", channel: "Alpha", year: "2010–11" },
  q29: { show: "Big Brother", channel: "ΣΚΑΪ", year: "2020" },
  q30: { show: "Fame Story 3", channel: "ANT1", year: "2004–05" },
  q31: { show: "Fame Story", channel: "Star", year: "2023" },
  q32: { show: "Dancing with the Stars", channel: "Star", year: "2021" },
  q33: { show: "Greece's Next Top Model", channel: "Star" },
  q36: EROTO, q37: EROTO,
  q38: { show: "Τηλεοπτικές εμφανίσεις", who: "Πόπη Μαλιωτάκη" },
  q39: { show: "Αυτόφωρο", channel: "New Channel", year: "90s" },
  q40: { show: "Δελτίο καιρού", channel: "Star", year: "~2008" },
  q42: { show: "Χρυσό Κουφέτο", channel: "Star", year: "~1995" },
  q43: { show: "Τα Παιδιά της Νύχτας", channel: "Κανάλι 5", year: "~1995" },
  // Talent-show auditions (choice-talent.ts).
  q44: { ...XF, who: "Ανδρέας Κωλέτσης, ο «δεύτερος Dickinson»" },
  q45: { ...EET, who: "Παναγιώτης Ντούτσιας" },
  q46: { ...EET, who: "Νίκος Κουταλίδης" },
  q47: { show: "Super Idol", channel: "MEGA", year: "2004" },
  q48: { show: "Greek Idol", channel: "Alpha", year: "2010" },
  q49: { ...XF, who: "Βαγγέλης Γιουρούκης" },
  q50: { show: "Popstars", channel: "MEGA" },
  q51: { ...EET, year: "2007" },
  q52: { show: "Super Idol", channel: "MEGA", year: "2004" },
  q53: { ...XF, year: "2008–09" },
};

export const ORDER_INFO: Record<string, Info> = {
  classics: { show: "Τα μεγάλα πρώτα", fact: "Το πρώτο Big Brother κράτησε 113 μέρες και ο νικητής πήρε 50.000.000 δραχμές." },
  games: { show: "Τηλεπαιχνίδια & σάτιρα", fact: "Το Ράδιο Αρβύλα γυρίζεται στη Θεσσαλονίκη και κλείνει πάντα με ζωντανή μουσική." },
  mixed: { show: "Ανακατωσούρα", fact: "Ο Δημήτρης Σκούλος ήταν κριτής του GNTM και στους τέσσερις πρώτους κύκλους." },
  survivor: { show: "Survivor", fact: "Ο Σάκης Κατσούλης το κέρδισε δύο φορές: 2020-21 και στο All Star του 2023." },
  talent: { show: "Talent shows", fact: "Το Greek Idol του Alpha ήρθε μετά το Super Idol, που το MEGA έκοψε μετά από έναν κύκλο το 2004." },
  bigbrother: { show: "Big Brother", fact: "Στο Big Brother του 2010-11 οι παίκτες καταγράφονταν 23 ώρες το 24ωρο." },
  seires90: { show: "Σειρές των 90s", fact: "Τους Απαράδεκτους τους δημιούργησε η Δήμητρα Παπαδοπούλου, που αργότερα έκανε και το «Σ' αγαπώ μ' αγαπάς»." },
  seires00: { show: "Σειρές", fact: "Το Καφέ της Χαράς το έγραψε ο Χάρης Ρώμας, που έπαιζε και τον Χάρη, τον ιδιοκτήτη του καφενείου." },
  seiresmix: { show: "Σειρές", fact: "Το Νησί βασίστηκε στο ομώνυμο μυθιστόρημα της Victoria Hislop για τη Σπιναλόγκα." },
  "films-old": { show: "Ταινίες της Φίνος", fact: "Η Σωφερίνα, με την Αλίκη Βουγιουκλάκη, ήταν από τις μεγαλύτερες εισπρακτικές επιτυχίες της δεκαετίας." },
  "films-new": { show: "Καλτ ταινίες", fact: "Το Safe Sex των Ρέππα–Παπαθανασίου έγινε από τις πιο εμπορικές ελληνικές ταινίες των 90s." },
  "films-mix": { show: "Καλτ ταινίες", fact: "Ο Κυνόδοντας του Γιώργου Λάνθιμου ήταν υποψήφιος για Όσκαρ ξενόγλωσσης ταινίας." },
  talent2: { show: "Talent shows", fact: "Στο Ελλάδα έχεις ταλέντο ακούσαμε τον Νίκο Κουταλίδη να λέει ότι έχει «νότες κανονικής σοπράνο»." },
  world: { show: "Ξένες καλτ σειρές", fact: "Το «Ποιος σκότωσε τον J.R.;» του Dallas είναι από τα πιο διάσημα cliffhangers στην ιστορία της τηλεόρασης." },
  erotes: { show: "Έρωτες on air", fact: "Το Love Island της Ελλάδας γυρίστηκε στην Τενερίφη." },
};
