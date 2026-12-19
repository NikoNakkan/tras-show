// Ρεζί: the host's control room on a phone. Everything here goes on air via Firebase.
import "./rezi.css";
import { requirePin } from "../admin/gate";
import { back, next, nextLabel } from "../show/flow";
import { hiddenKeys } from "../show/bank/ticker";
import { newShow } from "../show/plan";
import { pointsText } from "../show/score";
import { createShowStore, type ShowStore } from "../show/store";
import type { ShowState } from "../show/types";
import { serverNow } from "../sync/db";
import type { CueKind } from "../sync/types";
import { renderAnswers } from "./answer";
import { infoHtml } from "./info";
import { cueHtml, whereText } from "./cue";

const $ = <T extends HTMLElement>(sel: string) => document.querySelector<T>(sel) as T;
/** Answer time: a minute for «Βάλε στη σειρά», 30 seconds for everything else. */
function timerSeconds(s: ShowState): number {
  const step = s.steps[s.index];
  return step?.kind === "ask" && step.round === "order" ? 60 : 30;
}

const SOUNDS: [CueKind, string][] = [
  ["applause", "👏 Χειροκρότημα"],
  ["boo", "👎 Γιούχα"],
  ["airhorn", "📯 Κόρνα"],
  ["drumroll", "🥁 Τύμπανα"],
  ["ding", "✅ Σωστό"],
  ["buzzer", "❌ Λάθος"],
  ["fanfare", "🎺 Φανφάρα"],
];

let store: ShowStore;
let state: ShowState | null = null;
let hidden = new Set<string>(); // cult moments removed on moments.html

function render(): void {
  const s = state;
  $<HTMLButtonElement>("#next").textContent = s ? nextLabel(s) : "Ξεκίνα μια εκπομπή ↓";
  $<HTMLButtonElement>("#next").disabled = !s || !next(s);
  $<HTMLButtonElement>("#back").disabled = !s || !back(s);
  $("#where").textContent = s ? whereText(s) : "Καμία εκπομπή ακόμα.";
  $("#cue").innerHTML = s ? cueHtml(s) : "";
  renderAnswers($("#answer"), store, s);
  $("#info").innerHTML = infoHtml(s);
  $("#timer").textContent = `⏱ ${s ? timerSeconds(s) : 30}″`;
  const step = s?.steps[s.index];
  const asking = step?.kind === "ask";
  $("#points-hint").textContent = asking && s ? `Πόντοι: ${pointsText(step.round, s.steps)} · τα κουμπιά είναι για διορθώσεις` : "";
  document.querySelectorAll<HTMLElement>(".team-pad").forEach((pad) => {
    const i = Number(pad.dataset.team);
    const team = s?.teams[i];
    (pad.querySelector(".pad-name") as HTMLElement).textContent = team?.name ?? `Ομάδα ${i + 1}`;
    (pad.querySelector(".pad-score") as HTMLElement).textContent = String(team?.score ?? 0);
    pad.classList.toggle("on-turn", Boolean(asking && step.round !== "duel" && s?.turn === i));
  });
}

function buildPads(): void {
  document.querySelectorAll<HTMLElement>(".team-pad").forEach((pad) => {
    const team = Number(pad.dataset.team);
    pad.innerHTML = `<p class="pad-name"></p><p class="pad-score">0</p><div class="pad-buttons">
      ${[1, 2, 5, -1].map((d) => `<button type="button" data-delta="${d}">${d > 0 ? "+" : "−"}${Math.abs(d)}</button>`).join("")}</div>`;
    pad.querySelectorAll<HTMLButtonElement>("button").forEach((b) =>
      b.addEventListener("click", () => {
        if (state) void store.addPoints(team, Number(b.dataset.delta));
      }),
    );
  });
}

function buildBoard(): void {
  $("#board").innerHTML = SOUNDS.map(([k, label]) => `<button type="button" data-cue="${k}">${label}</button>`).join("");
  $("#board").querySelectorAll<HTMLButtonElement>("button").forEach((b) =>
    b.addEventListener("click", () => void store.sendEvent({ kind: b.dataset.cue as CueKind })),
  );
}

function wire(): void {
  store = createShowStore();
  store.onHidden((ids) => (hidden = ids));
  buildPads();
  buildBoard();
  render(); // placeholders until the database answers
  store.onState(
    (s) => {
      state = s;
      if (s) {
        // Keep the setup fields in step with the show (unless being typed in).
        s.teams.forEach((t, i) => {
          const input = $<HTMLInputElement>(`#team-${i}`);
          if (document.activeElement !== input) input.value = t.name;
        });
      }
      render();
    },
    (e) => {
      console.error("Ρεζί: database refused", e);
      $("#where").textContent = "⚠ Η βάση αρνείται την πρόσβαση: δημοσίευσε τους κανόνες στο Firebase.";
    },
  );

  $("#next").addEventListener("click", () => {
    const patch = state && next(state);
    if (!patch || !state) return;
    // A new question starts its countdown by itself.
    if (patch.stage === "ask" && state.steps[patch.index]?.kind === "ask") {
      patch.timerEnds = serverNow() + timerSeconds({ ...state, index: patch.index }) * 1000;
    }
    void store.patch(patch);
  });
  $("#back").addEventListener("click", () => {
    const patch = state && back(state);
    if (patch) void store.patch(patch);
  });
  $("#timer").addEventListener("click", () => state && void store.patch({ timerEnds: serverNow() + timerSeconds(state) * 1000 }));
  $("#timer-stop").addEventListener("click", () => state && void store.patch({ timerEnds: 0 }));

  $("#banner-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $<HTMLInputElement>("#banner-text");
    if (!input.value.trim()) return;
    void store.sendEvent({ kind: "banner", text: input.value.trim() });
    input.value = "";
  });
  $("#ticker-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (state) void store.patch({ ticker: $<HTMLInputElement>("#ticker-input").value.trim() });
  });
  $("#ticker-reset").addEventListener("click", () => {
    $<HTMLInputElement>("#ticker-input").value = "";
    if (state) void store.patch({ ticker: "" });
  });

  $("#new-show").addEventListener("submit", (e) => {
    e.preventDefault();
    const names: [string, string] = [
      $<HTMLInputElement>("#team-0").value.trim() || "Ομάδα 1",
      $<HTMLInputElement>("#team-1").value.trim() || "Ομάδα 2",
    ];
    const running = state && state.index > 0 && state.steps[state.index]?.kind !== "final";
    if (running && !confirm("Υπάρχει εκπομπή σε εξέλιξη. Νέα εκπομπή από την αρχή;")) {
      // Just renaming the teams mid-show.
      void store.patch({ "teams/0/name": names[0], "teams/1/name": names[1] });
      return;
    }
    void store.setState(newShow(names, Math.random, hiddenKeys(hidden)));
  });
}

requirePin(wire);
