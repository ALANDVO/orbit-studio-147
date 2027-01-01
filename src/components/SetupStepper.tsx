import { useState } from "react";

type SetupStep = "welcome" | "permissions" | "complete";

interface SetupStepperProps {
  step: SetupStep;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
}

export const SetupStepper: React.FC<SetupStepperProps> = ({
  step,
  onNext,
  onBack,
  canProceed,
}) => {
  const [showPermissions, setShowPermissions] = useState(true);

  const handleNext = () => {
    if (step === "permissions" && !canProceed && showPermissions) {
      // Permissions step is optional - allow proceeding without selection
      setShowPermissions(false);
    } else {
      onNext();
    }
  };

  const handleBack = () => {
    setShowPermissions(true);
    onBack();
  };

  const stepLabels: Record<SetupStep, string> = {
    welcome: "Welcome",
    permissions: "Permissions",
    complete: "Complete",
  };

  const nextDisabled = step === "permissions" && !canProceed && showPermissions;

  return (
    <div className="setup-stepper">
      <h2>{stepLabels[step]}</h2>

      {step === "permissions" && (
        <div className="permissions-options">
          <p>
            Please configure your permissions. This step is optional — you can
            proceed without selecting an option.
          </p>
          <button
            onClick={() => setShowPermissions(false)}
            className="skip-button"
          >
            Skip
          </button>
        </div>
      )}

      <div className="step-actions">
        <button onClick={onBack} className="btn-back">
          Back
        </button>
        <button
          onClick={handleNext}
          className="btn-next"
          disabled={nextDisabled}
        >
          Next
        </button>
      </div>
    </div>
  );
};
