// A chaotic wall of Luben TV clippings behind the studio: loud between questions,
// faded right back while a question is on screen so it never gets in the way.
import type { ShowState } from "../show/types";
import { usedKeys } from "./chrome";
import { lubenPictures } from "./luben";

const MAX_ON_WALL = 18;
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

function clip(slam: boolean): void {
  const src = next();
  if (!wall || !src) return;
  const el = document.createElement("figure");
  el.className = `clip ${pick(LOOKS)}${slam ? " slam" : ""}`;
  el.style.setProperty("--x", `${between(-4, 86)}vw`);
  el.style.setProperty("--y", `${between(6, 74)}vh`);
  el.style.setProperty("--w", `${between(13, 27)}vw`);
  el.style.setProperty("--r", `${between(-22, 22)}deg`);
  el.style.setProperty("--d", `${between(5, 11)}s`);
  const img = new Image();
  img.alt = "";
  img.decoding = "async";
  img.referrerPolicy = "no-referrer";
  // Missing frames come back as YouTube's tiny grey placeholder: drop those too.
  img.onerror = () => el.remove();
  img.onload = () => img.naturalWidth < 200 && el.remove();
  img.src = src;
  el.append(img);
  if (Math.random() < 0.35) {
    const tag = document.createElement("figcaption");
    tag.textContent = pick(STICKERS);
    tag.style.setProperty("--tr", `${between(-18, 18)}deg`);
    el.append(tag);
  }
  if (Math.random() < 0.2) el.classList.add("circled");
  wall.append(el);
  while (wall.children.length > MAX_ON_WALL) wall.firstElementChild?.remove();
}

/** Call once at start-up. */
export function startCollage(): void {
  wall = document.querySelector<HTMLElement>("#collage");
  if (!wall) return;
  pool = lubenPictures(new Set());
  for (let i = 0; i < 12; i++) clip(false);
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
