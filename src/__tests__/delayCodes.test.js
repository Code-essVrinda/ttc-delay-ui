import { describe, it, expect } from "vitest";
import { DELAY_CODE_GROUPS, CODE_INFO } from "../delayCodes";

describe("delay code data", () => {
  const all = DELAY_CODE_GROUPS.flatMap((g) => g.codes.map((c) => c.code));

  it("has all unique codes", () => {
    expect(new Set(all).size).toBe(all.length);
  });

  it("maps every code in CODE_INFO with a label and category", () => {
    for (const code of all) {
      expect(CODE_INFO[code]).toBeDefined();
      expect(CODE_INFO[code].label).toBeTruthy();
      expect(CODE_INFO[code].category).toBeTruthy();
    }
  });

  it("includes the default general-delay code", () => {
    expect(all).toContain("MUGD");
  });
});
