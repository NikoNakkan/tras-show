// The host's cue card: what's on the studio screen right now, WITH the answer.
import { choiceItem, finishItem, options, orderItem, positionInRound, ROUNDS } from "../show/plan";
import type { ShowState } from "../show/types";
import { esc } from "../studio/stage";

const LETTERS = ["Α", "Β", "Γ", "Δ"];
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
        ? `<p class="big">Παίζει πρώτη η <b>${name}</b>. Το σκορ της γίνεται ο στόχος.</p>`
        : `<p class="big">Παίζει η <b>${name}</b>. Στόχος: πάνω από <b>${state.teams[0].score}</b> πόντους.</p>`;
    }
    if (step?.kind === "intro") return `<p class="big">${esc(ROUNDS[step.round].rules)}</p>`;
    if (step?.kind === "final") return `<p class="big">🏆 Νικητές και κομφετί στην οθόνη.</p>`;
    return `<p class="big">Τίτλοι αρχής. Πάτα ▶ για τον πρώτο γύρο.</p>`;
  }
  const turn = step.round === "duel" ? "⚔️ Μονομαχία: όποιος φωνάξει πρώτος" : `Παίζει: <b>${esc(state.teams[state.turn]?.name ?? "")}</b>${state.turn === 1 ? ` · στόχος ${state.teams[0].score + 1}+` : ""}`;
  const finish = finishItem(step);
  if (finish) {
    return `<p class="turn">${turn}</p><p class="big">«${esc(finish.start)}»</p>
      <p class="answer">✅ ${esc(finish.end)}</p><p class="small">${esc(finish.who)}</p>`;
  }
  const choice = choiceItem(step);
  if (choice) {
    const { correct } = options(step);
    return `<p class="turn">${turn}</p><p class="big">${esc(choice.q)}</p>
      <p class="answer">✅ ${LETTERS[correct]}: ${esc(choice.a[0])}</p>`;
  }
  const order = orderItem(step);
  if (order) {
    const { texts } = options(step);
    const list = order.entries
      .map((e) => `${LETTERS[texts.indexOf(e.label)]} ${esc(e.label)} <i>(${esc(e.when)})</i>`)
      .join("<br />");
    return `<p class="turn">${turn}</p><p class="answer">✅ Σωστή σειρά:<br />${list}</p>`;
  }
  return "";
}
