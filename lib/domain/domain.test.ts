import { describe, expect, it } from "vitest";
import { normalizePhone } from "./phone";
import { addDays, classifyDue, todayIn } from "./dates";
import { buildMessage, firstName, validateTemplate, whatsappLink } from "./message";

describe("normalizePhone", () => {
  it.each([
    ["0244123456", "+233244123456"],
    ["024 412 3456", "+233244123456"],
    ["+233 24 412 3456", "+233244123456"],
    ["00233244123456", "+233244123456"],
    ["244123456", "+233244123456"],
  ])("normalizes %s", (input, expected) => {
    expect(normalizePhone(input, "233")).toBe(expected);
  });

  it.each(["", "12", "abc", "0244-abc", "+0123456789", "99999999999999999"])(
    "rejects %s",
    (input) => {
      expect(normalizePhone(input, "233")).toBeNull();
    },
  );
});

describe("dates", () => {
  it("adds days across month and year boundaries", () => {
    expect(addDays("2026-12-31", 2)).toBe("2027-01-02");
    expect(addDays("2026-02-27", 2)).toBe("2026-03-01");
  });

  it("returns the Accra calendar date", () => {
    // 23:30 UTC on Dec 8 is already Dec 9 in Accra (GMT+0 is same, so use a clear case)
    expect(todayIn("Africa/Accra", new Date("2026-12-08T12:00:00Z"))).toBe("2026-12-08");
    expect(todayIn("Asia/Tokyo", new Date("2026-12-08T20:00:00Z"))).toBe("2026-12-09");
  });

  it("classifies due dates", () => {
    expect(classifyDue("2026-12-07", "2026-12-08")).toBe("overdue");
    expect(classifyDue("2026-12-08", "2026-12-08")).toBe("today");
    expect(classifyDue("2026-12-09", "2026-12-08")).toBe("upcoming");
  });
});

describe("messages", () => {
  it("uses the first name in the template", () => {
    expect(firstName("  Ama  Mensah ")).toBe("Ama");
    expect(buildMessage("Hi {name}, hello {name}!", "Ama Mensah")).toBe("Hi Ama, hello Ama!");
  });

  it("builds an encoded wa.me link without +", () => {
    const link = whatsappLink("+233244123456", "Hi Ama & welcome");
    expect(link).toBe("https://wa.me/233244123456?text=Hi%20Ama%20%26%20welcome");
  });

  it("validates templates", () => {
    expect(validateTemplate("Hello there friend")).toMatch(/\{name\}/);
    expect(validateTemplate("Hi {name}")).toMatch(/too short/);
    expect(validateTemplate("Hi {name}, this is a fine message.")).toBeNull();
  });
});
