// A chaotic trash-TV wall behind the studio: cut-out faces over glitchy static.
// Loud between questions, faded right back while a question is on screen so it
// never gets in the way. Faces dropped on the «Φάτσες» page never appear.
import type { ShowState } from "../show/types";
import { FACE_COUNT, faceId, faceUrl } from "../show/bank/faces";

const MAX_ON_WALL = 20;
const NEW_EVERY_MS = 2600;
const STICKERS = ["ΣΑΛΟΣ", "LOL", "ΘΡΥΛΟΣ", "ΧΑΧΑΧΑ", "ΚΡΙΝΤΖ", "ΕΚΤΑΚΤΟ", "😂", "💀", "🔥", "ΑΠΟΚΛΕΙΣΤΙΚΟ", "ΤΙ ΕΙΔΑ", "ΑΙΣΧΟΣ"];

const pick = <T>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)];
const between = (a: number, b: number) => a + Math.random() * (b - a);

let wall: HTMLElement | null = null;
let queue: number[] = [];
let dropped = new Set<string>();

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

/** One cut-out person with a white sticker edge, often rising from the bottom of the screen. */
function clip(slam: boolean): void {
  const n = nextFace();
  if (!wall || !n) return;
  const el = document.createElement("figure");
  el.className = `clip cutout${Math.random() < 0.3 ? " flip" : ""}${slam ? " slam" : ""}`;
  el.dataset.face = String(n);
  const fromBottom = Math.random() < 0.45;
  el.style.setProperty("--x", `${between(-6, 84)}vw`);
  el.style.setProperty("--y", fromBottom ? `${between(52, 66)}vh` : `${between(4, 60)}vh`);
  el.style.setProperty("--w", `${between(14, 26)}vw`);
  el.style.setProperty("--r", `${between(-14, 14)}deg`);
  el.style.setProperty("--d", `${between(5, 11)}s`);
  const img = new Image();
  img.alt = "";
  img.decoding = "async";
  img.onerror = () => el.remove();
  img.src = faceUrl(n);
  el.append(img);
  if (Math.random() < 0.3) {
    const tag = document.createElement("figcaption");
    tag.textContent = pick(STICKERS);
    tag.style.setProperty("--tr", `${between(-18, 18)}deg`);
    el.append(tag);
  }
  wall.append(el);
  while (wall.children.length > MAX_ON_WALL) wall.firstElementChild?.remove();
}

/** Call once at start-up. */
export function startCollage(): void {
  wall = document.querySelector<HTMLElement>("#collage");
  if (!wall) return;
  for (let i = 0; i < 14; i++) clip(false);
  window.setInterval(() => clip(true), NEW_EVERY_MS);
}

/** Calms the wall down while a question is up. */
export function renderCollage(state: ShowState | null): void {
  document.body.classList.toggle("collage-calm", state?.steps[state.index]?.kind === "ask");
}
