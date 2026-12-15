// A chaotic trash-TV wall behind the studio: cut-out faces over glitchy static.
// On round and team cards faces slam onto the wall; while a question is up it goes
// into full chaos: faster, more faces, peeking in from the edges, flashing stickers.
// Faces dropped on the «Φάτσες» page never appear.
import type { ShowState } from "../show/types";
import { FACE_COUNT, faceId, faceUrl } from "../show/bank/faces";

const TICK_MS = 650;
const CALM_EVERY = 4; // ticks between new faces outside questions
const MAX_ON_WALL = 20;
const MAX_IN_CHAOS = 30;
const STICKERS = ["ΣΑΛΟΣ", "LOL", "ΘΡΥΛΟΣ", "ΧΑΧΑΧΑ", "ΚΡΙΝΤΖ", "ΕΚΤΑΚΤΟ", "😂", "💀", "🔥", "ΑΠΟΚΛΕΙΣΤΙΚΟ", "ΤΙ ΕΙΔΑ", "ΑΙΣΧΟΣ", "ΩΧ", "ΣΚΑΝΔΑΛΟ", "ΝΤΡΟΠΗ", "😱"];

const pick = <T>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)];
const between = (a: number, b: number) => a + Math.random() * (b - a);

let wall: HTMLElement | null = null;
let queue: number[] = [];
let dropped = new Set<string>();
let ticks = 0;

const chaos = () => document.body.classList.contains("collage-chaos");

function nextFace(): number | undefined {
  if (!queue.length) {
    queue = Array.from({ length: FACE_COUNT }, (_, i) => i + 1)
      .filter((n) => !dropped.has(faceId(n)))
      .sort(() => Math.random() - 0.5);
  }
  return queue.pop();
}

/** Faces the host dropped on the «Φάτσες» page leave the wall at once. */
export function setDroppedFaces(hidden: ReadonlySet<string>): void {
  dropped = new Set([...hidden].filter((id) => id.startsWith("face-")));
  queue = [];
  wall?.querySelectorAll<HTMLElement>(".cutout").forEach((el) => {
    if (dropped.has(faceId(Number(el.dataset.face)))) el.remove();
  });
}

/** Where a face lands: anywhere, or (in chaos) peeking in from an edge around the question. */
function place(el: HTMLElement, peek: boolean): void {
  if (peek) {
    const side = pick(["left", "right", "bottom"] as const);
    const x = side === "left" ? between(-8, 4) : side === "right" ? between(78, 90) : between(-4, 84);
    el.style.setProperty("--x", `${x}vw`);
    el.style.setProperty("--y", side === "bottom" ? `${between(58, 70)}vh` : `${between(8, 62)}vh`);
    el.classList.add(`peek-${side}`);
  } else {
    el.style.setProperty("--x", `${between(-6, 84)}vw`);
    el.style.setProperty("--y", Math.random() < 0.45 ? `${between(52, 66)}vh` : `${between(4, 60)}vh`);
  }
}

/** One cut-out person with a white sticker edge; it bobs and chatters like it's talking. */
function clip(slam: boolean): void {
  const n = nextFace();
  if (!wall || !n) return;
  const wild = chaos();
  const peek = wild && Math.random() < 0.6;
  const el = document.createElement("figure");
  el.className = `clip cutout${Math.random() < 0.3 ? " flip" : ""}${slam ? " slam" : ""}`;
  el.dataset.face = String(n);
  place(el, peek);
  el.style.setProperty("--w", `${between(peek ? 16 : 14, peek ? 28 : 26)}vw`);
  el.style.setProperty("--r", `${between(-14, 14)}deg`);
  el.style.setProperty("--d", `${between(wild ? 1.2 : 3, wild ? 3 : 7).toFixed(2)}s`);
  el.style.setProperty("--talk", `${between(0.15, 0.3).toFixed(2)}s`);
  const img = new Image();
  img.alt = "";
  img.decoding = "async";
  img.onerror = () => el.remove();
  img.src = faceUrl(n);
  el.append(img);
  if (Math.random() < (wild ? 0.5 : 0.3)) {
    const tag = document.createElement("figcaption");
    tag.textContent = pick(STICKERS);
    tag.style.setProperty("--tr", `${between(-18, 18)}deg`);
    el.append(tag);
  }
  wall.append(el);
  const max = wild ? MAX_IN_CHAOS : MAX_ON_WALL;
  while (wall.querySelectorAll(".clip").length > max) wall.querySelector(".clip")?.remove();
}

/** A big sticker that flashes across the screen during questions. */
function flash(): void {
  if (!wall) return;
  const el = document.createElement("div");
  el.className = "flash-sticker";
  el.textContent = pick(STICKERS);
  el.style.setProperty("--x", `${between(2, 80)}vw`);
  el.style.setProperty("--y", `${between(10, 75)}vh`);
  el.style.setProperty("--r", `${between(-25, 25)}deg`);
  el.addEventListener("animationend", () => el.remove());
  wall.append(el);
}

function tick(): void {
  if (document.body.classList.contains("poster")) return;
  ticks++;
  if (chaos()) {
    clip(true);
    if (ticks % 3 === 0) flash();
  } else if (ticks % CALM_EVERY === 0) clip(true);
}

/** Call once at start-up. */
export function startCollage(): void {
  wall = document.querySelector<HTMLElement>("#collage");
  if (!wall) return;
  for (let i = 0; i < 14; i++) clip(false);
  window.setInterval(tick, TICK_MS);
}

/** Full chaos while a question is up. */
export function renderCollage(state: ShowState | null): void {
  document.body.classList.toggle("collage-chaos", state?.steps[state.index]?.kind === "ask");
}
