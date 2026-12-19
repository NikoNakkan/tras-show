import { describe, expect, it } from "vitest";
import { choiceSay, when } from "./say";

describe("host read-aloud lines", () => {
  it("turns years into spoken Greek", () => {
    expect(when("2005")).toBe("το 2005");
    expect(when("1997–99")).toBe("από το 1997 ως το 1999");
    expect(when("~2008")).toBe("γύρω στο 2008");
    expect(when("90s")).toBe("τη δεκαετία του '90");
    expect(when("2008–")).toBe("από το 2008");
  });
  it("reads like a sentence", () => {
    expect(choiceSay({ show: "BAR", channel: "MEGA", year: "2005" })).toBe("Η επόμενη ερώτηση αφορά: «BAR», που έπαιζε στο MEGA το 2005. Ακούστε:");
  });
});
