import { useOnboarding } from "./context/OnboardingContext";
import DemoSidebar from "./DemoSidebar";
import DashboardPage from "./DemoDashboardPage";
import Phase1Signature from "./DemoPhase1Signature";
import Phase2Portal from "./DemoPhase2Portal";
import Phase3AI from "./DemoPhase3AI";
import Phase4Validation from "./DemoPhase4Validation";
import Phase5Odoo from "./DemoPhase5Odoo";
import Phase6Setup from "./DemoPhase6Setup";
import Phase7Dashboard from "./DemoPhase7Dashboard";
import Phase8Assistant from "./DemoPhase8Assistant";
import { useState, useRef, useEffect } from "react";

const pageComponents: Record<string, React.FC> = {
  dashboard: DashboardPage, phase1: Phase1Signature, phase2: Phase2Portal,
  phase3: Phase3AI, phase4: Phase4Validation, phase5: Phase5Odoo,
  phase6: Phase6Setup, phase7: Phase7Dashboard, phase8: Phase8Assistant,
};

export default function DemoPage({ onBack }: { onBack: () => void }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { activePage } = useOnboarding();
  const Page = pageComponents[activePage] || DashboardPage;
  const mainRef = useRef<HTMLElement>(null);

  // Scroll main to top every time activePage changes
  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [activePage]);

  return (
    <div className="flex h-screen overflow-hidden bg-[#070712] text-slate-100">
      <DemoSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} onBack={onBack} />
      <main ref={mainRef} className="flex-1 overflow-y-auto">
        <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
          <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-emerald-600/10 blur-[120px]" />
          <div className="absolute top-1/3 -right-40 h-[400px] w-[400px] rounded-full bg-green-600/10 blur-[140px]" />
        </div>
        <div className="relative z-10">
          <Page key={activePage} />
        </div>
      </main>
    </div>
  );
}
