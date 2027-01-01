import { useState } from "react";
import { SetupStepper } from "../components/SetupStepper";

type SetupStep = "welcome" | "permissions" | "complete";

export const SetupPage: React.FC = () => {
  const [step, setStep] = useState<SetupStep>("welcome");
  const [canProceed, setCanProceed] = useState(false);

  const steps: Record<SetupStep, React.ReactNode> = {
    welcome: (
      <div>
        <h1>Welcome to orbit-studio-147</h1>
        <p>
          Your local-first AI notepad for private meetings. We'll walk you through
          the initial setup.
        </p>
        <button
          onClick={() => setStep("permissions")}
          className="start-button"
        >
          Get Started
        </button>
      </div>
    ),
    permissions: (
      <div>
        <h2>Permissions</h2>
        <p>
          Allow orbit-studio-147 to access your microphone and camera for meeting
          recording?
        </p>
        <div className="permission-options">
          <label>
            <input
              type="radio"
              name="permission"
              value="allow"
              checked={canProceed}
              onChange={(e) => setCanProceed(e.target.value === "allow")}
            />
            Allow
          </label>
          <label>
            <input
              type="radio"
              name="permission"
              value="deny"
              checked={!canProceed}
              onChange={(e) => setCanProceed(e.target.value === "deny")}
            />
            Deny
          </label>
        </div>
        <SetupStepper
          step="permissions"
          onNext={() => setStep("complete")}
          onBack={() => setStep("welcome")}
          canProceed={canProceed}
        />
      </div>
    ),
    complete: (
      <div>
        <h1>Setup Complete</h1>
        <p>
          Welcome to orbit-studio-147! You can now create notes, record meetings,
          and access your AI features.
        </p>
        <button onClick={() => setStep("welcome")} className="restart-button">
          Start Over
        </button>
      </div>
    ),
  };

  return <>{steps[step]}</>;
};
