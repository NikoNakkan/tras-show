// «ΤΡΑΣ ΣΟΟΥ»: data shapes shared by the studio screen, the Ρεζί and the banks.

export type Round = "finish" | "choice" | "order" | "duel";

/** «Συμπλήρωσε τη φράση»: the start of a famous line; the ending is the answer. */
export interface FinishItem {
  id: string;
  start: string;
  end: string;
  wrong: [string, string, string];
  /** Shown after the reveal: who said it / which show. */
  who: string;
}

/** Multiple choice: `a[0]` is the correct answer (the show shuffles them). */
export interface ChoiceItem {
  id: string;
  q: string;
  a: [string, string, string, string];
  fact: string;
  level: 1 | 2 | 3;
}

/** «Βάλε στη σειρά»: four entries listed oldest → newest. */
export interface OrderItem {
  id: string;
  entries: [OrderEntry, OrderEntry, OrderEntry, OrderEntry];
}

export interface OrderEntry {
  label: string;
  /** Shown at the reveal, e.g. "1998" or "Οκτ 1999". */
  when: string;
}

export type Step =
  | { kind: "title" }
  | { kind: "intro"; round: Round; duel?: number }
  | { kind: "ask"; round: Round; id: string; order: number[] }
  | { kind: "final" };

/** Where a question is: just asked, hint shown (finish only), answer revealed. */
export type Stage = "ask" | "hint" | "reveal";

export interface Team {
  name: string;
  score: number;
}

export interface ShowState {
  id: string;
  teams: [Team, Team];
  steps: Step[];
  index: number;
  stage: Stage;
  /** Whose turn it is on this question (0 or 1). */
  turn: number;
  /** Server-time ms when the on-screen countdown ends, or 0 for none. */
  timerEnds: number;
  ticker: string;
}
