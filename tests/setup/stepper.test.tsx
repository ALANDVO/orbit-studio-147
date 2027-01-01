import { render, screen } from "@testing-library/react";
import { act } from "react";
import { SetupStepper } from "../../src/components/SetupStepper";

describe("SetupStepper - permissions step optional navigation", () => {
  beforeEach(() => {
    render(
      <SetupStepper
        step="permissions"
        onNext={() => {}}
        onBack={() => {}}
        canProceed={false}
      />
    );
  });

  it("starts with next button disabled when canProceed is false", () => {
    const nextButton = screen.getByRole("button", { name: /next/i });
    expect(nextButton).toBeDisabled();
  });

  it("enables next button after skipping permissions step", async () => {
    const nextButton = screen.getByRole("button", { name: /next/i });
    const skipButton = screen.getByRole("button", { name: /skip/i });

    // Wrap in act to properly handle state update
    await act(async () => {
      skipButton.click();
    });

    // After re-render, next should be enabled
    expect(nextButton).not.toBeDisabled();
  });
});
