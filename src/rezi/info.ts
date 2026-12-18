// For the host only, from the moment a question is asked: the show, channel and year, who said
// it, the actor and a fun fact. The studio screen never shows it.
import { infoFor } from "../show/bank/info";
import { choiceItem, finishItem } from "../show/plan";
import type { ShowState } from "../show/types";
import { esc } from "../studio/stage";

const line = (cls: string, icon: string, text?: string) => (text ? `<p class="${cls}">${icon} ${esc(text)}</p>` : "");

export function infoHtml(state: ShowState | null): string {
  const step = state?.steps[state.index];
  if (!state || step?.kind !== "ask" || step.round === "duel") return "";
  const info = infoFor(step.round, step.id);
  if (!info) return "";
  const meta = [info.channel, info.year].filter(Boolean).join(" · ");
  // Older lines keep "who" on the item; skip it when it only repeats the show name.
  const itemWho = finishItem(step)?.who;
  const who = info.who ?? (itemWho && !itemWho.includes(info.show) ? itemWho : undefined);
  const fact = info.fact ?? choiceItem(step)?.fact;
  const more = `${line("info-who", "🗣", who)}${line("info-actor", "🎭", info.actor)}${line("info-fact", "💡", fact)}`;
  return `
    <aside class="info-card">
      <div class="info-head">📺 ΠΛΗΡΟΦΟΡΙΕΣ</div>
      <p class="info-show">${esc(info.show)}</p>
      ${meta ? `<p class="info-meta">${esc(meta)}</p>` : ""}
      ${more}
    </aside>`;
}
