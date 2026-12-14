import { describe, expect, it } from "vitest";
import { rng } from "../random";
import { CHOICE } from "./bank/choice";
import { FINISH } from "./bank/finish";
import { ORDER } from "./bank/order";
import { back, next, nextLabel } from "./flow";
import { newShow, options, planShow, positionInRound, SIZES, type AskStep } from "./plan";
import type { ShowState } from "./types";

const asks = (steps: ReturnType<typeof planShow>) => steps.filter((s): s is AskStep => s.kind === "ask");

describe("banks", () => {
  it("have unique ids and four distinct options each", () => {
    for (const bank of [FINISH, CHOICE, ORDER]) expect(new Set(bank.map((q) => q.id)).size).toBe(bank.length);
    for (const q of FINISH) expect(new Set([q.end, ...q.wrong]).size).toBe(4);
    for (const q of CHOICE) expect(new Set(q.a).size).toBe(4);
  });

  it("have enough material for a full show", () => {
    expect(FINISH.length).toBeGreaterThanOrEqual(SIZES.finish);
    expect(CHOICE.length).toBeGreaterThanOrEqual(SIZES.choice + 2 * SIZES.duelQuestions);
    expect(ORDER.length).toBeGreaterThanOrEqual(SIZES.order);
  });
});

describe("planShow", () => {
  const steps = planShow(rng(7));

  it("runs title → finish → duel → choice → duel → order → final", () => {
    const shape = steps.filter((s) => s.kind !== "ask").map((s) => (s.kind === "intro" ? s.round : s.kind));
    expect(shape).toEqual(["title", "finish", "duel", "choice", "duel", "order", "final"]);
  });

  it("never repeats a question, duels included", () => {
    const ids = asks(steps).map((s) => `${s.round === "duel" ? "choice" : s.round}:${s.id}`);
    expect(new Set(ids).size).toBe(ids.length);
    expect(asks(steps).length).toBe(SIZES.finish + SIZES.choice + 2 * SIZES.duelQuestions + SIZES.order);
  });

  it("keeps the correct answer findable after shuffling", () => {
    for (const s of asks(steps)) {
      const { texts, correct } = options(s);
      expect(texts).toHaveLength(4);
      if (s.round === "finish") expect(texts[correct]).toBe(FINISH.find((q) => q.id === s.id)?.end);
      if (s.round === "choice" || s.round === "duel") expect(texts[correct]).toBe(CHOICE.find((q) => q.id === s.id)?.a[0]);
    }
  });
});

describe("flow", () => {
  const show = (): ShowState => newShow(["Μπλε", "Κόκκινοι"], rng(3));
  const go = (s: ShowState) => ({ ...s, ...(next(s) ?? {}) });

  it("walks finish questions through ask → hint → reveal, others ask → reveal", () => {
    let s = go(go(show())); // title → intro → first finish question
    expect([s.steps[s.index].kind, s.stage]).toEqual(["ask", "ask"]);
    expect(nextLabel(s)).toContain("4 επιλογές");
    s = go(s);
    expect(s.stage).toBe("hint");
    s = go(s);
    expect(s.stage).toBe("reveal");
    const firstDuelQuestion = s.steps.findIndex((x) => x.kind === "ask" && x.round === "duel");
    s = { ...s, index: firstDuelQuestion, stage: "ask" };
    expect(go(s).stage).toBe("reveal");
  });

  it("alternates the starting team and goes back exactly", () => {
    let s = go(go(show()));
    expect(s.turn).toBe(0);
    s = go(go(go(s))); // next finish question
    expect(s.turn).toBe(1);
    const before = { ...s };
    const b = back(go(s));
    expect(b).toEqual({ index: before.index, stage: before.stage, turn: before.turn, timerEnds: 0 });
  });

  it("stops at the final step and reports round positions", () => {
    const s = show();
    expect(next({ ...s, index: s.steps.length - 1 })).toBeNull();
    const first = s.steps.findIndex((x) => x.kind === "ask");
    expect(positionInRound(s.steps, first)).toEqual({ n: 1, of: SIZES.finish });
  });
});

describe("Βάλε στη σειρά", () => {
  it("lists every set oldest → newest, four distinct entries each", () => {
    // First year in the label: "Οκτ 1998" → 1998, "~2008" → 2008, "1996-97" → 1996.
    const year = (when: string) => Number(/(19|20)\d\d/.exec(when)?.[0]);
    for (const set of ORDER) {
      expect(set.entries).toHaveLength(4);
      expect(new Set(set.entries.map((e) => e.label)).size).toBe(4);
      const years = set.entries.map((e) => year(e.when));
      for (const y of years) expect(y, set.id).toBeGreaterThan(1990);
      for (let i = 1; i < years.length; i++) expect(years[i], `${set.id} #${i}`).toBeGreaterThanOrEqual(years[i - 1]);
    }
    expect(new Set(ORDER.map((o) => o.id)).size).toBe(ORDER.length);
  });
});

describe("cult moments and ticker", () => {
  it("has exactly 100 moments with unique ids", async () => {
    const { MOMENTS } = await import("./bank/moments");
    expect(MOMENTS).toHaveLength(100);
    expect(new Set(MOMENTS.map((x) => x.id)).size).toBe(100);
  });

  it("never shows a moment that gives away tonight's questions", async () => {
    const { MOMENTS } = await import("./bank/moments");
    const { safeHeadlines } = await import("./bank/ticker");
    for (let seed = 1; seed < 30; seed++) {
      const steps = planShow(rng(seed));
      const used = new Set(asks(steps).map((s) => `${s.round === "duel" ? "choice" : s.round}:${s.id}`));
      const shown = safeHeadlines(used);
      for (const x of MOMENTS) if (x.keys.some((k) => used.has(k))) expect(shown).not.toContain(x.text);
      expect(shown.length).toBeGreaterThan(40);
    }
  });

  it("only refers to questions that exist", async () => {
    const { MOMENTS } = await import("./bank/moments");
    const keys = new Set([...FINISH.map((q) => `finish:${q.id}`), ...CHOICE.map((q) => `choice:${q.id}`), ...ORDER.map((q) => `order:${q.id}`)]);
    for (const x of MOMENTS) for (const k of x.keys) expect(keys.has(k), k).toBe(true);
  });

  it("keeps removed moments off the ticker and their questions out of new shows", async () => {
    const { MOMENTS } = await import("./bank/moments");
    const { hiddenKeys, safeHeadlines } = await import("./bank/ticker");
    const hidden = new Set(MOMENTS.filter((x) => x.keys.length > 0).slice(0, 30).map((x) => x.id));
    const banned = hiddenKeys(hidden);
    const shown = safeHeadlines(new Set(), hidden);
    expect(shown).toHaveLength(70);
    for (const x of MOMENTS) if (hidden.has(x.id)) expect(shown).not.toContain(x.text);
    for (let seed = 1; seed < 20; seed++) {
      const steps = planShow(rng(seed), banned);
      for (const s of asks(steps)) expect(banned.has(`${s.round === "duel" ? "choice" : s.round}:${s.id}`)).toBe(false);
      expect(asks(steps).filter((s) => s.round === "finish")).toHaveLength(SIZES.finish);
    }
  });
});
