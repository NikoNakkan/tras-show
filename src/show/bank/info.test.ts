import { describe, expect, it } from "vitest";
import { CHOICE } from "./choice";
import { FINISH } from "./finish";
import { CHOICE_INFO, FINISH_INFO, ORDER_INFO } from "./info";
import { ORDER } from "./order";
import { FINISH_SAY } from "./say-finish";

const ids = (items: readonly { id: string }[]) => items.map((i) => i.id);

describe("info cards", () => {
  it("every finish line and order set has a show and a fun fact", () => {
    for (const id of ids(FINISH)) expect(FINISH_INFO[id]?.fact, id).toBeTruthy();
    for (const id of ids(ORDER)) expect(ORDER_INFO[id]?.fact, id).toBeTruthy();
  });

  it("every multiple-choice question has a show and its own fact", () => {
    for (const c of CHOICE) {
      expect(CHOICE_INFO[c.id]?.show, c.id).toBeTruthy();
      expect(c.fact, c.id).toBeTruthy();
    }
  });

  it("has no cards for questions that don't exist", () => {
    expect(Object.keys(FINISH_INFO).filter((k) => !ids(FINISH).includes(k))).toEqual([]);
    expect(Object.keys(CHOICE_INFO).filter((k) => !ids(CHOICE).includes(k))).toEqual([]);
    expect(Object.keys(ORDER_INFO).filter((k) => !ids(ORDER).includes(k))).toEqual([]);
  });

  it("ids stay unique across the banks", () => {
    const all = [...ids(FINISH), ...ids(CHOICE), ...ids(ORDER)];
    expect(new Set(all).size).toBe(all.length);
  });

  it("a finish ending is not one of its own wrong options", () => {
    for (const f of FINISH) expect(f.wrong, f.id).not.toContain(f.end);
  });
});

describe("read-aloud lines", () => {
  it("every finish line has one, and it never gives the ending away", () => {
    for (const f of FINISH) {
      const say = FINISH_SAY[f.id];
      expect(say, f.id).toBeTruthy();
      expect(say.toLowerCase().includes(f.end.replace(/[!;.…']/g, "").trim().toLowerCase()), f.id).toBe(false);
    }
    expect(Object.keys(FINISH_SAY).length).toBe(FINISH.length);
  });
});
