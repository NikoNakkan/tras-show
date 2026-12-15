// Automatic scoring: the host taps what the team answered, the show knows if it's right.
// The final round (the last round of the show) is worth double.
import { options, type AskStep } from "./plan";
import type { Round, ShowState, Step } from "./types";

/** Points before the final-round doubling. */
export const BASE_POINTS = { right: 2, orderPerPlace: 1, orderPerfect: 2 } as const;

/** The round played last in this show; it counts double. */
export function finalRound(steps: readonly Step[]): Round | undefined {
  for (let i = steps.length - 1; i >= 0; i--) {
    const step = steps[i];
    if (step.kind === "ask") return step.round;
  }
  return undefined;
}

export const multiplier = (steps: readonly Step[], round: Round) => (round === finalRound(steps) ? 2 : 1);

export interface Verdict {
  points: number;
  /** Fully right (for «Βάλε στη σειρά»: the perfect order). */
  correct: boolean;
  /** «Βάλε στη σειρά» only: how many places were right. */
  places?: number;
}

/**
 * `picked` = on-screen option positions the team chose: one for «Συμπλήρωσε»/multiple choice,
 * four (oldest first) for «Βάλε στη σειρά».
 */
export function judge(step: AskStep, picked: readonly number[], steps: readonly Step[]): Verdict {
  const x = multiplier(steps, step.round);
  if (step.round === "order") {
    // On-screen position p shows entry step.order[p]; entries are listed oldest → newest.
    const places = picked.filter((p, k) => step.order[p] === k).length;
    const correct = places === 4 && picked.length === 4;
    return { points: x * (places * BASE_POINTS.orderPerPlace + (correct ? BASE_POINTS.orderPerfect : 0)), correct, places };
  }
  const correct = picked.length === 1 && picked[0] === options(step).correct;
  return { points: correct ? x * BASE_POINTS.right : 0, correct };
}

/** How each round scores, for the round card and the Ρεζί. */
export function pointsText(round: Round, steps: readonly Step[]): string {
  const x = multiplier(steps, round);
  const base =
    round === "order"
      ? `${x * BASE_POINTS.orderPerPlace} ${x > 1 ? "πόντοι" : "πόντος"} ανά θέση, +${x * BASE_POINTS.orderPerfect} για τέλεια σειρά`
      : `${x * BASE_POINTS.right} πόντοι η σωστή`;
  return x > 1 ? `ΔΙΠΛΟΙ ΠΟΝΤΟΙ! ${base}` : base;
}

/** True once the team's answer for the step on air has been scored. */
export const answered = (state: ShowState) => Array.isArray(state.picked) && state.picked.length > 0;
