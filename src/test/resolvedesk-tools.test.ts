import { describe, expect, it } from "vitest";

import { buildSupportMessage, getReturnDeadlineSummary } from "@/lib/resolvedesk-tools";

describe("getReturnDeadlineSummary", () => {
  it("counts days remaining for a future deadline", () => {
    expect(getReturnDeadlineSummary("2026-12-25", "2026-12-15")).toEqual({
      daysRemaining: 10,
      isPassed: false,
      isToday: false,
    });
  });

  it("handles deadlines across month and leap-year boundaries", () => {
    expect(getReturnDeadlineSummary("2028-03-01", "2028-02-28")?.daysRemaining).toBe(2);
  });

  it("flags a same-day deadline", () => {
    expect(getReturnDeadlineSummary("2026-12-15", "2026-12-15")).toEqual({
      daysRemaining: 0,
      isPassed: false,
      isToday: true,
    });
  });

  it("flags a passed deadline with negative days", () => {
    expect(getReturnDeadlineSummary("2026-12-10", "2026-12-15")).toEqual({
      daysRemaining: -5,
      isPassed: true,
      isToday: false,
    });
  });

  it.each(["", "not-a-date", "2026/12/15", "12-15-2026", "2026-1-5", "2026-02-30", "2026-13-01"])(
    "returns null for invalid deadline %j",
    (bad) => {
      expect(getReturnDeadlineSummary(bad, "2026-12-15")).toBeNull();
    },
  );

  it("returns null for an invalid current date", () => {
    expect(getReturnDeadlineSummary("2026-12-25", "garbage")).toBeNull();
  });
});

describe("buildSupportMessage", () => {
  it("includes the order reference when provided", () => {
    const msg = buildSupportMessage("Refund question", "I returned it.", "  A-1234 ", "Refund status");
    expect(msg).toContain("My order reference is A-1234.");
    expect(msg).toContain("about a refund question.");
    expect(msg).toContain("Here is what happened: I returned it.");
    expect(msg).toContain("help me with refund status?");
  });

  it("omits the order reference line when blank", () => {
    const msg = buildSupportMessage("Delayed delivery", "Late parcel.", "   ", "Delivery update");
    expect(msg).not.toContain("order reference");
    expect(msg).toContain("Late parcel.");
  });

  it("uses a polite default when the description is empty", () => {
    const msg = buildSupportMessage("Other", "  ", "", "Further clarification");
    expect(msg).toContain("I would be happy to provide more details if needed.");
    expect(msg).not.toContain("Here is what happened");
  });

  it("starts with a greeting and ends with thanks", () => {
    const msg = buildSupportMessage("Return request", "x", "", "Return instructions");
    expect(msg.startsWith("Hello,")).toBe(true);
    expect(msg.endsWith("Thank you for your time.")).toBe(true);
  });
});
