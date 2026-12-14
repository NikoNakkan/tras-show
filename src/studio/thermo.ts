// Top-right thermometer for the second half: team 0's score is the target line, team 1's
// column rises towards it. Shown from team 1's opening card through to the final.
import type { ShowState } from "../show/types";

const $ = <T extends HTMLElement>(sel: string) => document.querySelector<T>(sel) as T;
let shown: [number, number] | null = null;

/** True once the show has reached team 1's half (or the final after it). */
function secondHalf(state: ShowState | null): boolean {
  if (!state) return false;
  const start = state.steps.findIndex((s) => s.kind === "half" && s.team === 1);
  return start >= 0 && state.index >= start;
}

/** Column heights in %, with headroom so a passing score still fits. */
function scale(a: number, b: number): [number, number] {
  const top = Math.max(a, b, 4) * 1.25;
  const pct = (v: number) => Math.max(0, Math.min(100, (v / top) * 100));
  return [pct(a), pct(b)];
}

export function renderThermo(state: ShowState | null): void {
  const box = $("#thermo");
  const on = secondHalf(state);
  box.hidden = !on;
  document.body.classList.toggle("with-thermo", on);
  if (!on || !state) {
    shown = null;
    return;
  }
  const [a, b] = state.teams.map((t) => t.score) as [number, number];
  const [pa, pb] = scale(a, b);
  state.teams.forEach((t, i) => {
    $(`#thermo-name-${i}`).textContent = t.name;
    $(`#thermo-val-${i}`).textContent = String(t.score);
  });
  $("#thermo-fill-0").style.height = `${pa}%`;
  $("#thermo-fill-1").style.height = `${pb}%`;
  $("#thermo-goal").style.bottom = `${pa}%`;
  const need = a - b + 1;
  box.classList.toggle("passed", b > a);
  $("#thermo-status").textContent = b > a ? "ΠΕΡΑΣΕ!" : b === a ? "ΙΣΟΠΑΛΙΑ" : `Θέλει +${need}`;
  if (shown && shown[1] !== b) {
    box.classList.remove("rise");
    void box.offsetWidth; // restart the animation
    box.classList.add("rise");
  }
  shown = [a, b];
}
