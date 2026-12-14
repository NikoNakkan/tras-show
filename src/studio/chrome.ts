// Everything around the stage: scoreboard, ticker, countdown and ΕΚΤΑΚΤΟ banners.
import { tick } from "../audio/sfx";
import type { ShowState } from "../show/types";
import { serverNow } from "../sync/db";

const $ = <T extends HTMLElement>(sel: string) => document.querySelector<T>(sel) as T;

/** Original, made-up headlines for the ticker (no real people). */
const DEFAULT_TICKER = [
  "Σάλος στο πάνελ: ο καφές κρύωσε on air",
  "Αποκλειστικό: η ομάδα που χάνει κατηγορεί τον διαιτητή",
  "Στο επόμενο: οι κριτές εξηγούν γιατί όλα ήταν σκηνοθετημένα",
  "Ψηφίστε τώρα με SMS στο 19ΚΑΤΙ (δεν υπάρχει)",
  "Καιρός: συννεφιά στο στούντιο, καταιγίδα ατακών",
  "Έκτακτο: η μουσική επένδυση έφτασε τα 4 λεπτά δράματος",
].join("   ★   ");

let shownScores: [number, number] | null = null;

function floatPoints(team: number, delta: number): void {
  const box = $(`.team.t${team}`);
  const pop = document.createElement("span");
  pop.className = `points-pop ${delta < 0 ? "minus" : ""}`;
  pop.textContent = `${delta > 0 ? "+" : ""}${delta}`;
  box.append(pop);
  window.setTimeout(() => pop.remove(), 1400);
  box.classList.remove("bump");
  void box.offsetWidth; // restart the animation
  box.classList.add("bump");
}

export function renderScoreboard(state: ShowState | null): void {
  const teams = state?.teams ?? [
    { name: "Ομάδα Α", score: 0 },
    { name: "Ομάδα Β", score: 0 },
  ];
  teams.forEach((t, i) => {
    $(`#name-${i}`).textContent = t.name;
    $(`#score-${i}`).textContent = String(t.score);
    if (shownScores && shownScores[i] !== t.score) floatPoints(i, t.score - shownScores[i]);
  });
  shownScores = [teams[0].score, teams[1].score];
  // Light up whose turn it is (not during duels or between questions).
  const step = state?.steps[state.index];
  const turnOn = step?.kind === "ask" && step.round !== "duel";
  [0, 1].forEach((i) => $(`.team.t${i}`).classList.toggle("on-turn", Boolean(turnOn && state?.turn === i)));
}

export function renderTicker(text: string | undefined): void {
  const el = $("#ticker-text");
  const value = text?.trim() || DEFAULT_TICKER;
  if (el.dataset.value === value) return;
  el.dataset.value = value;
  el.textContent = `${value}   ★   ${value}`;
  // Same reading speed whatever the length.
  el.style.animationDuration = `${Math.max(20, value.length / 6)}s`;
}

let timerFrame = 0;
let lastSecond = -1;

export function renderTimer(timerEnds: number, onEnd: () => void): void {
  cancelAnimationFrame(timerFrame);
  const box = $("#timer");
  if (!timerEnds) {
    box.hidden = true;
    return;
  }
  box.hidden = false;
  const step = () => {
    const left = Math.max(0, timerEnds - serverNow());
    const secs = Math.ceil(left / 1000);
    $("#timer-num").textContent = String(secs);
    box.classList.toggle("urgent", secs <= 5);
    if (secs !== lastSecond && secs > 0 && secs <= 5) tick(secs <= 2);
    lastSecond = secs;
    if (left <= 0) {
      onEnd();
      return;
    }
    timerFrame = requestAnimationFrame(step);
  };
  step();
}

let bannerTimeout = 0;

/** ΕΚΤΑΚΤΟ banner across the screen for a few seconds. */
export function showBanner(text: string): void {
  const el = $("#banner");
  el.innerHTML = `<b>ΕΚΤΑΚΤΟ</b><span></span>`;
  (el.querySelector("span") as HTMLElement).textContent = text;
  el.hidden = false;
  el.classList.remove("in");
  void el.offsetWidth;
  el.classList.add("in");
  window.clearTimeout(bannerTimeout);
  bannerTimeout = window.setTimeout(() => (el.hidden = true), 7000);
}
