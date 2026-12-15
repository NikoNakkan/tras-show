// Studio screen (TV/laptop): shows whatever the Ρεζί puts on air, and plays the sounds.
import "./studio.css";
import "./stage.css";
import "./thermo.css";
import "./collage.css";
import "./crowd.css";
import { unlock } from "../audio/engine";
import { applause, airhorn, boo, buzzer, ding, drumroll, fanfare, whoosh } from "../audio/sfx";
import { createShowStore } from "../show/store";
import type { ShowState } from "../show/types";
import type { ShowEvent } from "../sync/types";
import { renderScoreboard, renderTicker, renderTimer, showBanner } from "./chrome";
import { renderCollage, setDroppedFaces, startCollage } from "./collage";
import { renderCrowd, setCrowdDropped, startCrowd } from "./crowd";
import { renderStage } from "./stage";
import { renderThermo } from "./thermo";

const $ = <T extends HTMLElement>(sel: string) => document.querySelector<T>(sel) as T;
const store = createShowStore();

let onAir = ""; // which step/stage is currently drawn
let timerShown = 0;

/** Sounds that come with moving to a new step, so the host doesn't have to. */
function autoSound(state: ShowState): void {
  const step = state.steps[state.index];
  if (step?.kind === "intro") {
    whoosh();
    window.setTimeout(fanfare, 250);
  } else if (step?.kind === "final") {
    drumroll();
    window.setTimeout(() => {
      fanfare();
      applause(6);
    }, 2300);
  }
}

let current: ShowState | null = null;
let hidden = new Set<string>();

function render(state: ShowState | null): void {
  current = state;
  const key = state ? `${state.id}:${state.index}:${state.stage}` : "none";
  if (key !== onAir) {
    const stepChanged = !state || !onAir.startsWith(`${state.id}:${state.index}:`);
    onAir = key;
    renderStage($("#stage"), state);
    if (state && stepChanged) autoSound(state);
  } else if (state?.steps[state.index]?.kind === "final") {
    renderStage($("#stage"), state); // scores can still change on the final card
  }
  renderScoreboard(state);
  renderThermo(state);
  renderCollage(state);
  const kind = state?.steps[state.index]?.kind;
  renderCrowd(!kind || kind === "title");
  renderTicker(state, hidden);
  const ends = state?.timerEnds ?? 0;
  if (ends !== timerShown) {
    timerShown = ends;
    renderTimer(ends, buzzer);
  }
}

const CUES: Record<ShowEvent["kind"], (e: ShowEvent) => void> = {
  applause: () => applause(),
  boo,
  airhorn,
  drumroll: () => drumroll(),
  ding,
  buzzer,
  fanfare,
  banner: (e) => {
    whoosh();
    showBanner(e.text ?? "");
  },
};

/** Shown on the studio screen when the database can't be reached or refuses. */
function offline(e: Error): void {
  console.error("ΤΡΑΣ ΣΟΟΥ: database refused", e);
  showBanner("Δεν υπάρχει σύνδεση με τη βάση (κανόνες Firebase;)");
}

function init(): void {
  startCollage();
  startCrowd();
  render(null); // title card and ticker straight away, before the database answers
  store.onState(render, offline);
  store.onHidden((ids) => {
    hidden = ids;
    renderTicker(current, hidden);
    setDroppedFaces(hidden);
    setCrowdDropped(hidden);
  });
  store.onEvent((e) => CUES[e.kind]?.(e));
  // Browsers only allow sound after a click: one click on the studio screen.
  const gate = $<HTMLButtonElement>("#sound-gate");
  gate.addEventListener("click", () => {
    void unlock().then(ding);
    gate.remove();
  });
}

init();
