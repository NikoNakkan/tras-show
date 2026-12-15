import { describe, expect, it } from "vitest";
import { options, planShow, type AskStep } from "./plan";
import { finalRound, judge, multiplier, pointsText } from "./score";

const steps = planShow(() => 0.42);
const asks = steps.filter((s): s is AskStep => s.kind === "ask");
const first = (round: AskStep["round"]) => asks.find((s) => s.round === round) as AskStep;

describe("automatic scoring", () => {
  it("the last round of the show is the final round and counts double", () => {
    expect(finalRound(steps)).toBe("order");
    expect(multiplier(steps, "order")).toBe(2);
    expect(multiplier(steps, "choice")).toBe(1);
    expect(pointsText("order", steps)).toMatch(/^ΔΙΠΛΟΙ ΠΟΝΤΟΙ/);
  });

  it("a right answer earns 2, a wrong one or no answer earns 0", () => {
    for (const round of ["finish", "choice"] as const) {
      const step = first(round);
      const { correct } = options(step);
      expect(judge(step, [correct], steps)).toEqual({ points: 2, correct: true });
      expect(judge(step, [(correct + 1) % 4], steps).points).toBe(0);
      expect(judge(step, [-1], steps).points).toBe(0);
    }
  });

  it("«Βάλε στη σειρά» in the final: 2 per right place, +4 for the perfect order", () => {
    const step = first("order");
    const perfect = [0, 1, 2, 3].map((k) => step.order.indexOf(k)); // on-screen positions, oldest first
    expect(judge(step, perfect, steps)).toEqual({ points: 12, correct: true, places: 4 });
    const swapped = [perfect[1], perfect[0], perfect[2], perfect[3]];
    expect(judge(step, swapped, steps)).toEqual({ points: 4, correct: false, places: 2 });
  });
});
