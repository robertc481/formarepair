import { describe, expect, it } from "vitest";
import { inquiryFieldsSchema, validateImageFile } from "@/lib/validation/inquiry";

describe("inquiry validation", () => {
  it("rejects incomplete contact data", () => {
    const result = inquiryFieldsSchema.safeParse({
      name: "A",
      phone: "123",
      email: "bad",
      model: "Wycena indywidualna",
      surface: "Drewno",
      description: "za krótko",
    });
    expect(result.success).toBe(false);
  });

  it("requires duration for the time-based model", () => {
    const result = inquiryFieldsSchema.safeParse({
      name: "Anna Nowak",
      phone: "+48 600 000 000",
      email: "anna@domena.pl",
      model: "Specjalista na czas",
      surface: "Drewno",
      description: "Głęboka rysa na froncie szafki kuchennej.",
    });
    expect(result.success).toBe(false);
  });

  it("accepts a complete individual quotation", () => {
    const result = inquiryFieldsSchema.safeParse({
      name: "Anna Nowak",
      phone: "+48 600 000 000",
      email: "anna@domena.pl",
      model: "Wycena indywidualna",
      surface: "Drewno",
      description: "Głęboka rysa na froncie szafki kuchennej.",
    });
    expect(result.success).toBe(true);
  });

  it("rejects unsupported files", () => {
    expect(
      validateImageFile({ name: "notes.pdf", size: 1200, type: "application/pdf" }),
    ).toMatch(/Nieobsługiwany format/);
  });
});
