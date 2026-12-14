// Ticker headlines: real Greek-TV moments from the research (research/*.md).
// `spoils` lists the questions a headline would give away ("choice:q12", "finish:id",
// "order:id"); the ticker skips it whenever one of those is in tonight's show.

export interface Headline {
  text: string;
  spoils: string[];
}

export const HEADLINES: readonly Headline[] = [
  { text: "ΑΡΧΕΙΟ: Το πρώτο Big Brother ξεκίνησε στις 10 Σεπτεμβρίου 2001 και κράτησε 113 μέρες", spoils: ["choice:q1", "order:classics", "order:bigbrother"] },
  { text: "ΑΡΧΕΙΟ: Ο νικητής του πρώτου Big Brother πήρε έπαθλο 50.000.000 δραχμές", spoils: ["choice:q3"] },
  { text: "ΑΡΧΕΙΟ: Big Brother 2005, οι μανάδες των παικτών μπαίνουν στο σπίτι: γεννιέται το «Big Mother»", spoils: ["choice:q27"] },
  { text: "ΑΡΧΕΙΟ: Big Brother 2003, «The Wall»: πλούσια εναντίον φτωχής πλευράς, έπαθλο 300.000 ευρώ", spoils: ["choice:q26"] },
  { text: "ΑΡΧΕΙΟ: Ο πρώτος τελικός του Fame Story έγινε παραμονή Πρωτοχρονιάς του 2002", spoils: ["choice:q11", "order:games"] },
  { text: "ΑΡΧΕΙΟ: Το τρίτο Fame Story κράτησε 6,5 μήνες, από τον Οκτώβριο του 2004 ως τον Απρίλιο του 2005", spoils: ["choice:q30"] },
  { text: "ΘΡΥΛΙΚΕΣ ΑΤΑΚΕΣ: «Άρχεται η συνεδρίαση του Διαρκούς Ερωτοδικείου Αθηνών»", spoils: ["choice:q36", "choice:q37", "finish:erotodikeio"] },
  { text: "ΠΙΣΩ ΑΠΟ ΤΙΣ ΚΑΜΕΡΕΣ: Το γαλλικό ARTE έκανε ρεπορτάζ για το Ερωτοδικείο το 1998 και κατέληξε «ουδέν σχόλιο»", spoils: ["choice:q36", "choice:q37"] },
  { text: "ΑΡΧΕΙΟ: Το πρώτο ελληνικό Survivor γυρίστηκε το 2003 στη Μαλαισία", spoils: ["choice:q4", "choice:q23", "order:classics", "order:survivor"] },
  { text: "ΑΡΧΕΙΟ: Το Survivor του 2010 πήγε μέχρι την Παταγονία", spoils: ["choice:q25"] },
  { text: "ΑΡΧΕΙΟ: Survivor 2017 και 2018, και οι δύο κύκλοι στη Δομινικανή Δημοκρατία", spoils: ["choice:q7", "choice:q21", "order:survivor"] },
  { text: "ΠΙΣΩ ΑΠΟ ΤΙΣ ΚΑΜΕΡΕΣ: Το Ράδιο Αρβύλα γυρίζεται στη Θεσσαλονίκη και κλείνει πάντα με ζωντανή μουσική", spoils: ["choice:q8", "choice:q9"] },
  { text: "ΑΡΧΕΙΟ: Το Love Island Ελλάδα γυρίστηκε στην Τενερίφη", spoils: ["choice:q13", "choice:q14"] },
  { text: "ΑΡΧΕΙΟ: Το Power of Love έκανε πρεμιέρα στις 12 Φεβρουαρίου 2018", spoils: ["choice:q15"] },
  { text: "ΑΡΧΕΙΟ: Το Dancing with the Stars έκανε τον πρώτο του κύκλο το 2010", spoils: ["choice:q19"] },
  { text: "ΑΡΧΕΙΟ: Ο «Εκατομμυριούχος» ξεκίνησε το 1999 στο Mega με τον Σπύρο Παπαδόπουλο", spoils: ["order:classics"] },
  { text: "ΑΡΧΕΙΟ: Το Deal ήρθε στην ελληνική τηλεόραση τον Φεβρουάριο του 2005 με τον Χρήστο Φερεντίνο", spoils: ["order:games"] },
  { text: "ΘΡΥΛΙΚΕΣ ΑΤΑΚΕΣ: «Είσαι ο πιο αδύναμος κρίκος. Αντίο!»", spoils: ["finish:krikos", "order:games"] },
  { text: "ΑΡΧΕΙΟ: Τα «Παιδιά της Νύχτας» στο Κανάλι 5: τηλεφωνικές γραμμές και εξομολογήσεις στα μέσα των 90s", spoils: ["choice:q43"] },
  { text: "ΑΡΧΕΙΟ: Ο Big Brother πρωτοβγήκε με σλόγκαν «Η ζωή κλέβει την παράσταση»", spoils: ["finish:parastasi", "choice:q1", "choice:q2"] },
];

/** Headlines that give nothing away about tonight's questions. */
export function safeHeadlines(usedKeys: ReadonlySet<string>): string[] {
  return HEADLINES.filter((h) => !h.spoils.some((k) => usedKeys.has(k))).map((h) => h.text);
}
