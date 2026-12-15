// The main screen: the poster collage, live. Rows of cut-out faces packed like a
// studio audience over a retro sky, every face bobbing and "talking".
// A face swaps for another every so often, so all the kept faces get their turn.
import { FACE_COUNT, faceId, faceUrl } from "../show/bank/faces";

/** Rows from the back (high, small) to the front (low, big): bottom edge and height in vh. */
const ROWS = [
  { bottom: 50, height: 12 },
  { bottom: 44, height: 14 },
  { bottom: 37, height: 16.5 },
  { bottom: 29, height: 19.5 },
  { bottom: 20, height: 23 },
  { bottom: 9, height: 27 },
  { bottom: -3, height: 32 },
];
const SWAP_EVERY_MS = 1400;

const between = (a: number, b: number) => a + Math.random() * (b - a);

let root: HTMLElement | null = null;
let dropped = new Set<string>();
let built = "";

function keptFaces(): number[] {
  return Array.from({ length: FACE_COUNT }, (_, i) => i + 1)
    .filter((n) => !dropped.has(faceId(n)))
    .sort(() => Math.random() - 0.5);
}

/** One face: the span bobs up and down, the picture chatters like it's talking. */
function talker(n: number): HTMLElement {
  const span = document.createElement("span");
  span.className = "talker";
  span.dataset.face = String(n);
  span.style.setProperty("--bob", `${between(1.4, 2.8).toFixed(2)}s`);
  span.style.setProperty("--talk", `${between(0.16, 0.32).toFixed(2)}s`);
  span.style.setProperty("--lag", `-${between(0, 3).toFixed(2)}s`);
  span.style.setProperty("--tilt", `${between(-6, 6).toFixed(1)}deg`);
  const img = new Image();
  img.alt = "";
  img.decoding = "async";
  img.src = faceUrl(n);
  if (Math.random() < 0.25) img.classList.add("flip");
  span.append(img);
  return span;
}

/** Lays the crowd out for the current screen size. */
function build(): void {
  if (!root) return;
  const faces = keptFaces();
  if (!faces.length) return;
  let next = 0;
  const rows = ROWS.map(({ bottom, height }, i) => {
    const row = document.createElement("div");
    row.className = "crowd-row";
    row.style.cssText = `bottom:${bottom}vh;height:${height}vh;z-index:${i + 1};--h:${height}vh`;
    const facePx = (height / 100) * window.innerHeight * 0.62;
    const count = Math.ceil(window.innerWidth / facePx) + 2;
    for (let k = 0; k < count; k++) row.append(talker(faces[next++ % faces.length]));
    return row;
  });
  root.querySelectorAll(".crowd-row").forEach((el) => el.remove());
  root.append(...rows);
  built = `${window.innerWidth}x${window.innerHeight}:${dropped.size}`;
}

/** Swaps one face in the crowd for one that isn't showing, with a little pop. */
function swapOne(): void {
  if (!root || !document.body.classList.contains("poster")) return;
  const talkers = root.querySelectorAll<HTMLElement>(".talker");
  if (!talkers.length) return;
  const showing = new Set([...talkers].map((t) => Number(t.dataset.face)));
  const spare = keptFaces().find((n) => !showing.has(n));
  if (!spare) return;
  const old = talkers[Math.floor(Math.random() * talkers.length)];
  const fresh = talker(spare);
  fresh.classList.add("pop");
  old.replaceWith(fresh);
}

/** Faces dropped on the «Φάτσες» page leave the crowd at once. */
export function setCrowdDropped(hidden: ReadonlySet<string>): void {
  dropped = new Set([...hidden].filter((id) => id.startsWith("face-")));
  if (root && document.body.classList.contains("poster")) build();
}

/** Call once at start-up. */
export function startCrowd(): void {
  root = document.querySelector<HTMLElement>("#crowd");
  if (!root) return;
  window.addEventListener("resize", () => {
    if (document.body.classList.contains("poster")) build();
  });
  window.setInterval(swapOne, SWAP_EVERY_MS);
}

/** The crowd is the main screen: shown before the show and on the opening title. */
export function renderCrowd(onTitle: boolean): void {
  document.body.classList.toggle("poster", onTitle);
  const want = `${window.innerWidth}x${window.innerHeight}:${dropped.size}`;
  if (onTitle && built !== want) build();
}

