// The big middle of the studio screen: what's on air for the current step and stage.
import { choiceItem, finishItem, options, orderItem, ROUNDS, type AskStep } from "../show/plan";
import { pointsText } from "../show/score";
import type { ShowState, Step } from "../show/types";
import { infoCard } from "./info";

export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const LETTERS = ["Α", "Β", "Γ", "Δ"];

function titleCard(): string {
  return `
    <div class="title-card">
      <div class="logo">ΤΡΑΣ<br />ΣΟΟΥ</div>
      <p class="tagline">Το πιο κιτς τηλεπαιχνίδι της χώρας</p>
      <p class="soon">Σε λίγο… <b>ΖΩΝΤΑΝΑ!</b></p>
    </div>`;
}

/** Opens each team's turn in a round. Team 1's card shows the score to beat. */
function halfCard(step: Extract<Step, { kind: "half" }>, state: ShowState): string {
  const team = state.teams[step.team];
  const first = state.teams[0];
  const goal =
    step.team === 0
      ? `<p class="rules">Παίζει πρώτη. Ό,τι μαζεύει γίνεται ο στόχος.</p>`
      : `<p class="rules">Πρέπει να ξεπεράσει τους</p><p class="target-score">${first.score}</p><p class="points">πόντους της ομάδας «${esc(first.name)}»</p>`;
  return `
    <div class="intro-card half-card t${step.team}">
      <div class="breaking">${step.team === 0 ? "ΣΕΙΡΑ ΣΟΥ" : "ΤΩΡΑ ΠΑΙΖΕΙ"}</div>
      <h1>${esc(team?.name ?? "")}</h1>
      ${goal}
    </div>`;
}

function introCard(step: Extract<Step, { kind: "intro" }>, steps: readonly Step[]): string {
  const r = ROUNDS[step.round];
  const title = step.round === "duel" ? `${r.title} ${step.duel ?? ""}` : r.title;
  return `
    <div class="intro-card">
      <div class="breaking">ΕΚΤΑΚΤΟ</div>
      <h1>${step.round === "duel" ? "⚔️ " : ""}${esc(title)}</h1>
      <p class="rules">${esc(r.rules)}</p>
      <p class="points${pointsText(step.round, steps).startsWith("ΔΙΠΛΟΙ") ? " double" : ""}">${esc(step.round === "duel" ? r.points : pointsText(step.round, steps))}</p>
    </div>`;
}

function optionGrid(step: AskStep, reveal: boolean, picked: readonly number[] = []): string {
  const { texts, correct } = options(step);
  return `<ol class="options ${reveal ? "revealed" : ""}">${texts
    .map(
      (t, i) =>
        `<li class="${reveal && i === correct ? "right" : reveal && picked.includes(i) ? "wrong" : ""}"><b>${LETTERS[i]}</b><span>${esc(t)}</span></li>`,
    )
    .join("")}</ol>`;
}

function badge(step: AskStep, state: ShowState): string {
  if (step.round === "duel") return `<div class="chip duel">⚔️ ΜΟΝΟΜΑΧΙΑ · ένας από κάθε ομάδα!</div>`;
  const team = state.teams[state.turn];
  return `<div class="chip round">${esc(ROUNDS[step.round].title)}</div>
    <div class="chip turn t${state.turn}">Παίζει: ${esc(team?.name ?? "")}</div>`;
}

function askCard(step: AskStep, state: ShowState): string {
  const reveal = state.stage === "reveal";
  const head = `<div class="chips">${badge(step, state)}</div>`;
  const finish = finishItem(step);
  if (finish) {
    const ending = reveal
      ? `<p class="ending">…${esc(finish.end)}</p>`
      : "";
    const grid = state.stage === "ask" ? "" : optionGrid(step, reveal, state.picked ?? []);
    return `${head}<blockquote class="quote">«${esc(finish.start)}»</blockquote>${ending}${grid}`;
  }
  const choice = choiceItem(step);
  if (choice) {
    return `${head}<h1 class="question">${esc(choice.q)}</h1>${optionGrid(step, reveal, state.picked ?? [])}`;
  }
  const order = orderItem(step);
  if (order) {
    const body = reveal
      ? `<ol class="timeline">${order.entries
          .map((e, i) => `<li><b>${i + 1}</b><span>${esc(e.label)}</span><em>${esc(e.when)}</em></li>`)
          .join("")}</ol>`
      : optionGrid(step, false);
    return `${head}<h1 class="question">Από το παλαιότερο στο νεότερο!</h1>${body}`;
  }
  return head;
}

function finalCard(state: ShowState): string {
  const [a, b] = state.teams;
  const tie = a.score === b.score;
  const winner = a.score > b.score ? a : b;
  return `
    <div class="final-card">
      <div class="breaking">ΤΕΛΙΚΟ ΣΚΟΡ</div>
      <h1 class="winner">${tie ? "ΙΣΟΠΑΛΙΑ!" : `🏆 ${esc(winner.name)}`}</h1>
      <p class="final-score">${a.score} – ${b.score}</p>
      <p class="tagline">${tie ? "Χρειάζεται ερώτηση-φωτιά!" : "Καληνύχτα, Ελλάδα!"}</p>
    </div>
    <div class="confetti" aria-hidden="true">${confetti(70)}</div>`;
}

/** Scattered pieces: random column, colour, size, speed and starting point. */
function confetti(count: number): string {
  return Array.from({ length: count }, (_, i) => {
    const r = () => Math.random();
    const style = [
      `left:${(r() * 100).toFixed(1)}%`,
      `--hue:${Math.floor(r() * 360)}`,
      `--spin:${Math.floor(200 + r() * 700)}deg`,
      `width:${8 + Math.floor(r() * 8)}px`,
      `animation-duration:${(2.2 + r() * 2.5).toFixed(2)}s`,
      `animation-delay:-${(r() * 4).toFixed(2)}s`,
    ].join(";");
    return `<i style="${style}" data-n="${i}"></i>`;
  }).join("");
}

export function renderStage(root: HTMLElement, state: ShowState | null): void {
  const step = state?.steps[state.index];
  let html = titleCard();
  const info = state && step?.kind === "ask" ? infoCard(step, state) : "";
  if (state && step?.kind === "half") html = halfCard(step, state);
  else if (state && step?.kind === "intro") html = introCard(step, state.steps);
  else if (state && step?.kind === "ask") html = askCard(step, state);
  else if (state && step?.kind === "final") html = finalCard(state);
  // The note sits outside the card: the card animates with transforms, which would trap a fixed box.
  root.innerHTML = `<div class="card-wrap ${step?.kind ?? "title"} stage-${state?.stage ?? "ask"}">${html}</div>${info}`;
  document.body.classList.toggle("with-info", info !== "");
}
