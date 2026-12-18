// What the Ρεζί's ▶ and ◀ do: question stages first, then the next step.
import type { ShowState, Stage } from "./types";

/** Stages a step goes through. Only «Συμπλήρωσε τη φράση» has a hint (the 4 endings). */
export function stagesOf(state: ShowState, index = state.index): Stage[] {
  const step = state.steps[index];
  if (step?.kind !== "ask") return ["ask"];
  return step.round === "finish" ? ["ask", "hint", "reveal"] : ["ask", "reveal"];
}

/** Whose turn a step is. Older shows (no `team` on steps) alternated within each round. */
function turnFor(state: ShowState, index: number): number {
  const step = state.steps[index];
  if (step && "team" in step && step.team !== undefined) return step.team;
  if (step?.kind === "final") return state.turn;
  if (state.steps.some((s) => "team" in s && s.team !== undefined)) {
    // A round or team card: the team that plays next.
    const ahead = state.steps.slice(index).find((s) => "team" in s && s.team !== undefined);
    return ahead && "team" in ahead ? (ahead.team ?? 0) : 0;
  }
  let n = 0;
  for (let i = index - 1; i >= 0 && state.steps[i].kind === "ask"; i--) n++;
  return n % 2;
}

export type Patch = Pick<ShowState, "index" | "stage" | "turn" | "timerEnds"> & { picked?: null; award?: null };

export function next(state: ShowState): Patch | null {
  const stages = stagesOf(state);
  const at = stages.indexOf(state.stage);
  if (at >= 0 && at < stages.length - 1) {
    return { index: state.index, stage: stages[at + 1], turn: state.turn, timerEnds: 0 };
  }
  if (state.index >= state.steps.length - 1) return null;
  const index = state.index + 1;
  return { index, stage: "ask", turn: turnFor(state, index), timerEnds: 0, picked: null, award: null };
}

export function back(state: ShowState): Patch | null {
  const stages = stagesOf(state);
  const at = stages.indexOf(state.stage);
  if (at > 0) return { index: state.index, stage: stages[at - 1], turn: state.turn, timerEnds: 0 };
  if (state.index === 0) return null;
  const index = state.index - 1;
  const prev = stagesOf(state, index);
  return { index, stage: prev[prev.length - 1], turn: turnFor(state, index), timerEnds: 0, picked: null, award: null };
}

/** Label for the Ρεζί's big button, so the host always knows what ▶ will do. */
export function nextLabel(state: ShowState): string {
  const step = state.steps[state.index];
  if (step?.kind === "ask") {
    if (state.stage === "ask" && step.round === "finish") return "💡 Δείξε τις 4 επιλογές";
    if (state.stage !== "reveal") return "👁 Αποκάλυψη";
  }
  const following = state.steps[state.index + 1];
  if (!following) return "—";
  if (following.kind === "half") return "▶ Παίζει η επόμενη ομάδα";
  if (following.kind === "ask" && following.team !== undefined) return `▶ Σειρά: ${state.teams[following.team]?.name ?? ""}`;
  if (following.kind === "intro") return "▶ Επόμενος γύρος";
  if (following.kind === "final") return "🏆 Τελικό σκορ";
  return "▶ Επόμενη ερώτηση";
}
