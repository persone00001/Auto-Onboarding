import { useState } from "react";
import { OnboardingProvider } from "./context/OnboardingContext";
import LandingPage from "./LandingPage";
import DemoPage from "./DemoPage";

export default function App() {
  const [showDemo, setShowDemo] = useState(false);

  if (showDemo) {
    return (
      <OnboardingProvider>
        <DemoPage onBack={() => setShowDemo(false)} />
      </OnboardingProvider>
    );
  }

  return <LandingPage onGoToDemo={() => setShowDemo(true)} />;
}
