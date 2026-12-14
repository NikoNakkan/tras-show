// «Στιγμές»: the host goes through the 100 cult moments and removes the ones they don't want.
// Removed ids live at /show/hidden; the studio ticker and new shows skip them.
import "../rezi/rezi.css";
import "./moments.css";
import { requirePin } from "../admin/gate";
import { CATS, MOMENTS, type MomentCat } from "../show/bank/moments";
import { createShowStore, type ShowStore } from "../show/store";

type Filter = "all" | "kept" | "out";

const $ = <T extends HTMLElement>(sel: string) => document.querySelector<T>(sel) as T;
let store: ShowStore;
let hidden = new Set<string>();
let filter: Filter = "all";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&${{ "&": "amp", "<": "lt", ">": "gt", '"': "quot" }[c]};`);

function render(): void {
  const kept = MOMENTS.length - MOMENTS.filter((x) => hidden.has(x.id)).length;
  $("#count").innerHTML = `Μένουν <b>${kept}</b> από ${MOMENTS.length}`;
  const groups = (Object.keys(CATS) as MomentCat[])
    .map((cat) => {
      const rows = MOMENTS.filter((x) => x.cat === cat)
        .filter((x) => filter === "all" || (filter === "out") === hidden.has(x.id))
        .map((x) => {
          const out = hidden.has(x.id);
          return `<li class="moment${out ? " out" : ""}">
            <span class="moment-text">${esc(x.text)}</span>
            <button type="button" data-id="${x.id}" class="${out ? "restore" : "remove"}" aria-label="${out ? "Επαναφορά" : "Βγάλ' τη"}">${out ? "↺" : "✕"}</button>
          </li>`;
        });
      return rows.length ? `<h2>${CATS[cat]}</h2><ul>${rows.join("")}</ul>` : "";
    })
    .join("");
  $("#list").innerHTML = groups || `<p class="empty">Καμία στιγμή εδώ.</p>`;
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
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-id]");
    if (!btn?.dataset.id) return;
    const id = btn.dataset.id;
    const hide = !hidden.has(id);
    // Show it straight away; the database confirms (or the warning appears).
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
