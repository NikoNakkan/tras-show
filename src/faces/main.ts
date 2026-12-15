// «Φάτσες»: the host goes through the cut-out faces and drops the ones they don't want
// on the studio wall. Dropped faces are stored as `face-N` at /show/hidden.
import "../rezi/rezi.css";
import "../moments/moments.css";
import "./faces.css";
import { requirePin } from "../admin/gate";
import { FACE_COUNT, faceId, faceUrl } from "../show/bank/faces";
import { createShowStore, type ShowStore } from "../show/store";

type Filter = "all" | "kept" | "out";

const $ = <T extends HTMLElement>(sel: string) => document.querySelector<T>(sel) as T;
const FACES = Array.from({ length: FACE_COUNT }, (_, i) => i + 1);
let store: ShowStore;
let hidden = new Set<string>();
let filter: Filter = "all";

function render(): void {
  const out = FACES.filter((n) => hidden.has(faceId(n))).length;
  $("#count").innerHTML = `Μένουν <b>${FACES.length - out}</b> από ${FACES.length}`;
  const tiles = FACES.filter((n) => filter === "all" || (filter === "out") === hidden.has(faceId(n))).map((n) => {
    const gone = hidden.has(faceId(n));
    return `<button type="button" class="face${gone ? " out" : ""}" data-n="${n}" aria-pressed="${!gone}">
      <img src="${faceUrl(n)}" alt="Φάτσα ${n}" loading="lazy" decoding="async" />
      <span class="badge">${gone ? "✕ ΒΓΑΙΝΕΙ" : "✓ ΜΕΝΕΙ"}</span>
    </button>`;
  });
  $("#list").innerHTML = tiles.join("") || `<p class="empty">Καμία φάτσα εδώ.</p>`;
}

function wire(): void {
  store = createShowStore();
  render();
  store.onHidden(
    (ids) => {
      hidden = ids;
      render();
    },
    () => ($("#db-error").hidden = false),
  );
  $("#list").addEventListener("click", (e) => {
    const tile = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-n]");
    if (!tile?.dataset.n) return;
    const id = faceId(Number(tile.dataset.n));
    const hide = !hidden.has(id);
    if (hide) hidden.add(id);
    else hidden.delete(id);
    render();
    store.setHidden(id, hide).catch(() => ($("#db-error").hidden = false));
  });
  $("#filters").addEventListener("click", (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-filter]");
    if (!btn) return;
    filter = btn.dataset.filter as Filter;
    document.querySelectorAll("#filters button").forEach((b) => b.classList.toggle("on", b === btn));
    render();
  });
}

requirePin(wire);
