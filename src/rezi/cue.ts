// The host's cue card: what's on the studio screen right now. It never shows the answer:
// the host taps what the team said on the answer pad and the show judges it.
import { choiceItem, finishItem, orderItem, positionInRound, ROUNDS } from "../show/plan";
import { CHOICE_INFO } from "../show/bank/info";
import { FINISH_SAY } from "../show/bank/say-finish";
import { choiceSay, orderSay } from "./say";
import type { ShowState } from "../show/types";
import { esc } from "../studio/stage";

const STAGE_LABEL = { ask: "Ερώτηση στον αέρα", hint: "Φαίνονται οι 4 επιλογές", reveal: "Αποκαλύφθηκε" } as const;

export function whereText(state: ShowState): string {
  const step = state.steps[state.index];
  const total = `${state.index + 1}/${state.steps.length}`;
  if (step?.kind === "title") return `Τίτλοι αρχής · ${total}`;
  if (step?.kind === "final") return `Τελικό σκορ · ${total}`;
  if (step?.kind === "half") return `Παίζει: ${state.teams[step.team]?.name ?? ""} · ${total}`;
  if (step?.kind === "intro") return `Κάρτα γύρου: ${ROUNDS[step.round].title} · ${total}`;
  if (step?.kind === "ask") {
    const { n, of } = positionInRound(state.steps, state.index);
    return `${ROUNDS[step.round].title} ${n}/${of} · ${STAGE_LABEL[state.stage]}`;
  }
  return total;
}

export function cueHtml(state: ShowState): string {
  const step = state.steps[state.index];
  if (step?.kind !== "ask") {
    if (step?.kind === "half") {
      const name = esc(state.teams[step.team]?.name ?? "");
      return step.team === 0
        ? `<p class="big">Παίζει η <b>${name}</b>. Το σκορ της είναι ο στόχος.</p>`
        : `<p class="big">Παίζει η <b>${name}</b>. Στόχος: πάνω από <b>${state.teams[0].score}</b> πόντους.</p>`;
    }
    if (step?.kind === "intro") return `<p class="big">${esc(ROUNDS[step.round].rules)}</p>`;
    if (step?.kind === "final") return `<p class="big">🏆 Νικητές και κομφετί στην οθόνη.</p>`;
    return `<p class="big">Τίτλοι αρχής. Πάτα ▶ για τον πρώτο γύρο.</p>`;
  }
  const turn = step.round === "duel" ? "⚔️ Μονομαχία: όποιος φωνάξει πρώτος" : `Παίζει: <b>${esc(state.teams[state.turn]?.name ?? "")}</b>${state.turn === 1 ? ` · στόχος ${state.teams[0].score + 1}+` : ""}`;
  const finish = finishItem(step);
  if (finish) {
    const say = FINISH_SAY[finish.id];
    return `<p class="turn">${turn}</p>${say ? `<p class="say">📣 ${esc(say)}</p>` : ""}<p class="big">«${esc(finish.start.replace(/…$/, ""))}…»</p>`;
  }
  const choice = choiceItem(step);
  if (choice) {
    return `<p class="turn">${turn}</p><p class="say">📣 ${esc(choiceSay(CHOICE_INFO[choice.id]))}</p><p class="big">${esc(choice.q)}</p>`;
  }
  const order = orderItem(step);
  if (order) return `<p class="turn">${turn}</p><p class="say">📣 ${esc(orderSay(order, step.order))}</p>`;
  return "";
}
