import { describe, it, expect } from "vitest";
import { parse24, to24, groupOf } from "../App";

describe("parse24 / to24 (12h <-> 24h time)", () => {
  it("parses 24h into 12h parts", () => {
    expect(parse24("14:30")).toEqual({ hour12: 2, minute: "30", meridiem: "PM" });
    expect(parse24("00:05")).toEqual({ hour12: 12, minute: "05", meridiem: "AM" });
    expect(parse24("12:00")).toEqual({ hour12: 12, minute: "00", meridiem: "PM" });
  });

  it("composes 12h parts back into 24h", () => {
    expect(to24({ hour12: 2, minute: "30", meridiem: "PM" })).toBe("14:30");
    expect(to24({ hour12: 12, minute: "00", meridiem: "AM" })).toBe("00:00");
    expect(to24({ hour12: 12, minute: "15", meridiem: "PM" })).toBe("12:15");
  });

  it("round-trips any time", () => {
    for (const t of ["00:00", "08:30", "13:45", "23:59"]) {
      expect(to24(parse24(t))).toBe(t);
    }
  });
});

describe("groupOf", () => {
  it("finds the category group containing a code", () => {
    const g = groupOf("SUAP");
    expect(g.codes.some((c) => c.code === "SUAP")).toBe(true);
  });

  it("falls back to a group for an unknown code", () => {
    expect(groupOf("ZZZ")).toBeDefined();
  });
});
