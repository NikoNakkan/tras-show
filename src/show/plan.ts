// Building a show: the run of steps, and how each question looks on screen.
import { CHOICE } from "./bank/choice";
import { FINISH } from "./bank/finish";
import { ORDER } from "./bank/order";
import type { ChoiceItem, FinishItem, OrderItem, Round, ShowState, Step } from "./types";

export const ROUNDS: Record<Round, { title: string; rules: string; points: string }> = {
  finish: { title: "Συμπλήρωσε τη φράση", rules: "Η αρχή μιας θρυλικής ατάκας. Πώς τελειώνει;", points: "2 πόντοι η σωστή" },
  choice: { title: "Πολλαπλή επιλογή", rules: "Τέσσερις απαντήσεις, μία σωστή.", points: "2 πόντοι η σωστή" },
  order: { title: "Βάλε στη σειρά", rules: "Από το παλαιότερο στο νεότερο. Ποιο βγήκε πρώτο;", points: "1 πόντος ανά θέση, +2 για τέλεια σειρά" },
  duel: { title: "Μονομαχία", rules: "Ένας από κάθε ομάδα. Όποιος φωνάξει πρώτος τη σωστή απάντηση.", points: "Νικητής στις 3: +5 πόντοι" },
};

/** How many questions each segment gets (≈15 minutes in total). */
export const SIZES = { finish: 6, choice: 6, duelQuestions: 3, order: 5 } as const;

function shuffle<T>(items: readonly T[], rand: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const ask = (round: Round, id: string, rand: () => number): Step => ({
  kind: "ask",
  round,
  id,
  order: shuffle([0, 1, 2, 3], rand),
});

/**
 * A fresh show: random questions, answers shuffled, duels drawn from the easier questions.
 * `excluded` = question keys ("finish:id", "choice:qN", "order:id") the host doesn't want (removed moments).
 */
export function planShow(rand = Math.random, excluded: ReadonlySet<string> = new Set()): Step[] {
  const finish = shuffle(FINISH.filter((q) => !excluded.has(`finish:${q.id}`)), rand).slice(0, SIZES.finish);
  const choicePool = shuffle(CHOICE.filter((q) => !excluded.has(`choice:${q.id}`)), rand);
  const duelPool = choicePool.filter((q) => q.level < 3);
  const duels = duelPool.slice(0, SIZES.duelQuestions * 2);
  const duelIds = new Set(duels.map((q) => q.id));
  const choice = choicePool.filter((q) => !duelIds.has(q.id)).slice(0, SIZES.choice);
  const order = shuffle(ORDER.filter((q) => !excluded.has(`order:${q.id}`)), rand).slice(0, SIZES.order);
  return [
    { kind: "title" },
    { kind: "intro", round: "finish" },
    ...finish.map((q) => ask("finish", q.id, rand)),
    { kind: "intro", round: "duel", duel: 1 },
    ...duels.slice(0, SIZES.duelQuestions).map((q) => ask("duel", q.id, rand)),
    { kind: "intro", round: "choice" },
    ...choice.map((q) => ask("choice", q.id, rand)),
    { kind: "intro", round: "duel", duel: 2 },
    ...duels.slice(SIZES.duelQuestions).map((q) => ask("duel", q.id, rand)),
    { kind: "intro", round: "order" },
    ...order.map((q) => ask("order", q.id, rand)),
    { kind: "final" },
  ];
}

export function newShow(teamNames: [string, string], rand = Math.random, excluded: ReadonlySet<string> = new Set()): ShowState {
  return {
    id: Date.now().toString(36) + Math.floor(rand() * 1e6).toString(36),
    teams: [
      { name: teamNames[0], score: 0 },
      { name: teamNames[1], score: 0 },
    ],
    steps: planShow(rand, excluded),
    index: 0,
    stage: "ask",
    turn: 0,
    timerEnds: 0,
    ticker: "",
  };
}

export type AskStep = Extract<Step, { kind: "ask" }>;

export function finishItem(step: AskStep): FinishItem | undefined {
  return step.round === "finish" ? FINISH.find((q) => q.id === step.id) : undefined;
}

export function choiceItem(step: AskStep): ChoiceItem | undefined {
  return step.round === "choice" || step.round === "duel" ? CHOICE.find((q) => q.id === step.id) : undefined;
}

export function orderItem(step: AskStep): OrderItem | undefined {
  return step.round === "order" ? ORDER.find((q) => q.id === step.id) : undefined;
}

/** The four options in on-screen order, and which of them is correct. */
export function options(step: AskStep): { texts: string[]; correct: number } {
  const finish = finishItem(step);
  if (finish) {
    const all = [finish.end, ...finish.wrong];
    return { texts: step.order.map((i) => all[i]), correct: step.order.indexOf(0) };
  }
  const choice = choiceItem(step);
  if (choice) return { texts: step.order.map((i) => choice.a[i]), correct: step.order.indexOf(0) };
  const order = orderItem(step);
  if (order) return { texts: step.order.map((i) => order.entries[i].label), correct: -1 };
  return { texts: [], correct: -1 };
}

/** Position in the round (1-based) and its size, for "Ερώτηση 2/6" on the Ρεζί. */
export function positionInRound(steps: Step[], index: number): { n: number; of: number } {
  const step = steps[index];
  if (step?.kind !== "ask") return { n: 0, of: 0 };
  let start = index;
  while (start > 0 && steps[start - 1].kind === "ask") start--;
  let end = index;
  while (end < steps.length - 1 && steps[end + 1].kind === "ask") end++;
  return { n: index - start + 1, of: end - start + 1 };
}
