import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { BeforeAfterSlider } from "@/features/portfolio/BeforeAfterSlider";

describe("BeforeAfterSlider", () => {
  it("starts at 50 and moves with the keyboard", async () => {
    const user = userEvent.setup();
    render(
      <BeforeAfterSlider
        beforeSrc="/images/placeholder-before.svg"
        afterSrc="/images/placeholder-after.svg"
        alt="Porównanie"
      />,
    );

    const slider = screen.getByRole("slider");
    expect(slider).toHaveAttribute("aria-valuenow", "50");
    slider.focus();
    await user.keyboard("{ArrowRight}");
    expect(slider).toHaveAttribute("aria-valuenow", "55");
    await user.keyboard("{Home}");
    expect(slider).toHaveAttribute("aria-valuenow", "0");
    await user.keyboard("{End}");
    expect(slider).toHaveAttribute("aria-valuenow", "100");
  });
});
