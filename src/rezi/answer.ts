// The host's answer pad: the same options the players see, with no hint of which is right.
// The host taps what the team said; the show judges it, adds the points to the team on turn,
// reveals the answer on the studio screen and plays the right sound.
import { options, orderItem, type AskStep } from "../show/plan";
import { answered, judge } from "../show/score";
import type { ShowStore } from "../show/store";
import type { ShowState } from "../show/types";
import { esc } from "../studio/stage";

const LETTERS = ["Α", "Β", "Γ", "Δ"];

let sequence: number[] = []; // «Βάλε στη σειρά»: taps so far, oldest first
let sequenceFor = "";
let busy = false;

async function submit(store: ShowStore, state: ShowState, step: AskStep, picked: number[]): Promise<void> {
  if (busy || answered(state)) return;
  busy = true;
  try {
    const verdict = judge(step, picked, state.steps);
    if (verdict.points) await store.addPoints(state.turn, verdict.points);
    await store.patch({ picked, award: verdict.points, stage: "reveal", timerEnds: 0 });
    await store.sendEvent({ kind: verdict.correct ? "ding" : verdict.points > 0 ? "applause" : "buzzer" });
  } finally {
    busy = false;
  }
}

async function undo(store: ShowStore, state: ShowState): Promise<void> {
  if (busy) return;
  busy = true;
  try {
    if (state.award) await store.addPoints(state.turn, -state.award);
    sequence = [];
    await store.patch({ picked: null, award: null, stage: "ask" });
  } finally {
    busy = false;
  }
}

function resultHtml(state: ShowState, step: AskStep): string {
  const picked = state.picked ?? [];
  const verdict = judge(step, picked, state.steps);
  const { texts, correct } = options(step);
  const team = esc(state.teams[state.turn]?.name ?? "");
  const gained = `<b>+${state.award ?? 0}</b> στην ομάδα «${team}»`;
  if (picked[0] === -1) return `<p class="verdict none">🙊 Δεν απάντησε · 0 πόντοι</p>`;
  if (step.round === "order") {
    const order = orderItem(step);
    const right = order ? order.entries.map((e) => esc(e.label)).join(" → ") : "";
    return `<p class="verdict ${verdict.correct ? "ok" : verdict.points ? "part" : "bad"}">
      ${verdict.correct ? "✅ Τέλεια σειρά!" : `${verdict.places}/4 σωστές θέσεις`} · ${gained}</p>
      <p class="small">Σωστή σειρά: ${right}</p>`;
  }
  return verdict.correct
    ? `<p class="verdict ok">✅ Σωστό! ${gained}</p>`
    : `<p class="verdict bad">❌ Λάθος · 0 πόντοι</p><p class="small">Σωστό ήταν: ${LETTERS[correct]} ${esc(texts[correct])}</p>`;
}

/** Draws the pad into `root` for the step on air. */
export function renderAnswers(root: HTMLElement, store: ShowStore, state: ShowState | null): void {
  const step = state?.steps[state.index];
  if (!state || step?.kind !== "ask" || step.round === "duel") {
    root.innerHTML = "";
    return;
  }
  const key = `${state.id}:${state.index}`;
  if (key !== sequenceFor) {
    sequenceFor = key;
    sequence = [];
  }
  if (answered(state)) {
    root.innerHTML = `${resultHtml(state, step)}<button type="button" class="ghost undo">↩ Αναίρεση</button>`;
    root.querySelector(".undo")?.addEventListener("click", () => void undo(store, state));
    return;
  }
  const isOrder = step.round === "order";
  const { texts } = options(step);
  root.innerHTML = `
    <p class="small">${isOrder ? "Πάτα με τη σειρά που λέει η ομάδα, από το παλαιότερο:" : "Πάτα την απάντηση της ομάδας:"}</p>
    <div class="answers">${texts
      .map((t, i) => {
        const at = sequence.indexOf(i);
        return `<button type="button" data-i="${i}" ${at >= 0 ? `class="chosen" disabled` : ""}>
          <b>${at >= 0 ? at + 1 : LETTERS[i]}</b><span>${esc(t)}</span></button>`;
      })
      .join("")}</div>
    <div class="row">
      ${isOrder ? `<button type="button" class="ghost clear" ${sequence.length ? "" : "disabled"}>✕ Καθάρισε</button>` : ""}
      <button type="button" class="ghost none">🙊 Δεν απάντησε</button>
    </div>`;
  root.querySelectorAll<HTMLButtonElement>(".answers button").forEach((b) =>
    b.addEventListener("click", () => {
      const i = Number(b.dataset.i);
      if (!isOrder) return void submit(store, state, step, [i]);
      sequence.push(i);
      if (sequence.length === 4) void submit(store, state, step, [...sequence]);
      else renderAnswers(root, store, state);
    }),
  );
  root.querySelector(".clear")?.addEventListener("click", () => {
    sequence = [];
    renderAnswers(root, store, state);
  });
  root.querySelector(".none")?.addEventListener("click", () => void submit(store, state, step, [-1]));
}
