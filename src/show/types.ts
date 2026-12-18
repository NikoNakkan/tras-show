// «ΤΡΑΣ ΣΟΟΥ»: data shapes shared by the studio screen, the Ρεζί and the banks.

/** "duel" is no longer planned (teams now play one after the other); kept so older shows still render. */
export type Round = "finish" | "choice" | "order" | "duel";

export type TeamIndex = 0 | 1;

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

/** The card beside a question: where it comes from, and a fun fact for the reveal. */
export interface Info {
  show: string;
  channel?: string;
  year?: string;
  /** Who said it: a real person, or the character in a series. */
  who?: string;
  /** The actor, when `who` is a character. */
  actor?: string;
  /** Required for finish and order items; choice items carry their own `fact`. */
  fact?: string;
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

/**
 * In every round team 0 plays first ("half" card + its questions), then team 1 plays its own
 * questions chasing team 0's total. `team` = whose turn a step is (absent in older shows).
 */
export type Step =
  | { kind: "title" }
  | { kind: "half"; team: TeamIndex }
  | { kind: "intro"; round: Round; duel?: number; team?: TeamIndex }
  | { kind: "ask"; round: Round; id: string; order: number[]; team?: TeamIndex }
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
  /** Whose turn it is (0 or 1). */
  turn: number;
  /** Server-time ms when the on-screen countdown ends, or 0 for none. */
  timerEnds: number;
  ticker: string;
  /** The team's answer for the step on air (option positions), once the host taps it. */
  picked?: number[] | null;
  /** Points that answer earned, so the host can undo it. */
  award?: number | null;
}
