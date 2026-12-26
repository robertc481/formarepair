import { describe, expect, it } from "vitest";
import { getPortfolioProjects } from "@/content/portfolio";

describe("portfolio filtering data", () => {
  it("returns only projects from the selected category", () => {
    const wood = getPortfolioProjects().filter((project) => project.category === "Drewno");
    expect(wood.length).toBeGreaterThan(0);
    expect(wood.every((project) => project.category === "Drewno")).toBe(true);
  });
});
