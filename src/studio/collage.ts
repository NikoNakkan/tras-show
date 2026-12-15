// A chaotic trash-TV wall behind the studio: cut-out faces, Luben TV clippings and
// retro TV sets over glitchy static. Loud between questions, faded right back while
// a question is on screen so it never gets in the way.
import type { ShowState } from "../show/types";
import { usedKeys } from "./chrome";
import { FACE_COUNT, faceId, faceUrl } from "../show/bank/faces";
import { lubenPictures } from "./luben";

const MAX_ON_WALL = 20;
const NEW_EVERY_MS = 2600;
const STICKERS = ["ΣΑΛΟΣ", "LOL", "ΘΡΥΛΟΣ", "ΧΑΧΑΧΑ", "ΚΡΙΝΤΖ", "ΕΚΤΑΚΤΟ", "😂", "💀", "🔥", "ΑΠΟΚΛΕΙΣΤΙΚΟ", "ΤΙ ΕΙΔΑ", "ΑΙΣΧΟΣ"];
const LOOKS = ["polaroid", "tape", "crt", "torn", "plain"];

const pick = <T>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)];
const between = (a: number, b: number) => a + Math.random() * (b - a);

let wall: HTMLElement | null = null;
let pool: string[] = [];
let poolKey = "";
let queue: string[] = [];

function next(): string | undefined {
  if (!queue.length) queue = [...pool].sort(() => Math.random() - 0.5);
  return queue.pop();
}

let cutQueue: number[] = [];
let droppedFaces = new Set<string>();
function nextCutout(): string | undefined {
  if (!cutQueue.length) {
    cutQueue = Array.from({ length: FACE_COUNT }, (_, i) => i + 1)
      .filter((n) => !droppedFaces.has(faceId(n)))
      .sort(() => Math.random() - 0.5);
  }
  const n = cutQueue.pop();
  return n ? faceUrl(n) : undefined;
}

/** Faces the host dropped on the «Φάτσες» page leave the wall at once. */
export function setDroppedFaces(hidden: ReadonlySet<string>): void {
  droppedFaces = new Set([...hidden].filter((id) => id.startsWith("face-")));
  cutQueue = [];
  wall?.querySelectorAll<HTMLElement>(".cutout").forEach((el) => {
    const n = el.querySelector("img")?.getAttribute("src")?.match(/trash\/(\d+)\.webp/)?.[1];
    if (n && droppedFaces.has(faceId(Number(n)))) el.remove();
  });
}

/** A cut-out person with a white sticker outline, often rising from the bottom edge. */
function cutout(el: HTMLElement): string | undefined {
  el.className = `clip cutout${Math.random() < 0.3 ? " flip" : ""}`;
  const fromBottom = Math.random() < 0.45;
  el.style.setProperty("--x", `${between(-6, 84)}vw`);
  el.style.setProperty("--y", fromBottom ? `${between(52, 66)}vh` : `${between(4, 60)}vh`);
  el.style.setProperty("--w", `${between(14, 26)}vw`);
  el.style.setProperty("--r", `${between(-14, 14)}deg`);
  return nextCutout();
}

function clip(slam: boolean): void {
  const el = document.createElement("figure");
  const roll = Math.random();
  let src: string | undefined;
  if (roll < 0.55) src = cutout(el);
  else {
    src = next();
    el.className = `clip ${roll < 0.72 ? "tv" : pick(LOOKS)}`;
    el.style.setProperty("--x", `${between(-4, 86)}vw`);
    el.style.setProperty("--y", `${between(6, 74)}vh`);
    el.style.setProperty("--w", `${between(13, 25)}vw`);
    el.style.setProperty("--r", `${between(-22, 22)}deg`);
  }
  if (!wall || !src) return;
  if (slam) el.classList.add("slam");
  el.style.setProperty("--d", `${between(5, 11)}s`);
  const img = new Image();
  img.alt = "";
  img.decoding = "async";
  img.referrerPolicy = "no-referrer";
  // Missing frames come back as YouTube's tiny grey placeholder: drop those too.
  img.onerror = () => el.remove();
  img.onload = () => img.naturalWidth < 150 && el.remove();
  img.src = src;
  el.append(img);
  if (Math.random() < 0.3) {
    const tag = document.createElement("figcaption");
    tag.textContent = pick(STICKERS);
    tag.style.setProperty("--tr", `${between(-18, 18)}deg`);
    el.append(tag);
  }
  if (!el.classList.contains("cutout") && Math.random() < 0.2) el.classList.add("circled");
  wall.append(el);
  while (wall.children.length > MAX_ON_WALL) wall.firstElementChild?.remove();
}

/** Call once at start-up. */
export function startCollage(): void {
  wall = document.querySelector<HTMLElement>("#collage");
  if (!wall) return;
  pool = lubenPictures(new Set());
  for (let i = 0; i < 14; i++) clip(false);
  window.setInterval(() => clip(true), NEW_EVERY_MS);
}

/** Keeps spoilers off the wall and calms it down while a question is up. */
export function renderCollage(state: ShowState | null): void {
  const used = usedKeys(state);
  const key = [...used].sort().join(",");
  if (key !== poolKey) {
    poolKey = key;
    pool = lubenPictures(used);
    queue = [];
    const allowed = new Set(pool);
    wall?.querySelectorAll("img").forEach((img) => !allowed.has(img.src) && img.parentElement?.remove());
  }
  const kind = state?.steps[state.index]?.kind;
  document.body.classList.toggle("collage-calm", kind === "ask");
}
