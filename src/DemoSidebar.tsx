import { useOnboarding } from "./context/OnboardingContext";
import { LayoutDashboard, PenTool, LayoutGrid, ScanText, ShieldCheck, Plug, Wrench, BarChart3, MessagesSquare, ArrowLeft, Menu, X } from "lucide-react";

const navItems = [
  { group: "Navigation", items: [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  ]},
  { group: "Onboarding", items: [
    { key: "phase1", label: "1. Signature", icon: PenTool },
    { key: "phase2", label: "2. Portail", icon: LayoutGrid },
    { key: "phase3", label: "3. Extraction IA", icon: ScanText },
    { key: "phase4", label: "4. Validation", icon: ShieldCheck },
  ]},
  { group: "Déploiement", items: [
    { key: "phase5", label: "5. Odoo Sync", icon: Plug },
    { key: "phase6", label: "6. Configuration", icon: Wrench },
    { key: "phase7", label: "7. Dashboard Ops", icon: BarChart3 },
    { key: "phase8", label: "8. Assistant IA", icon: MessagesSquare },
  ]},
];

export default function DemoSidebar({ sidebarOpen, setSidebarOpen, onBack }: { sidebarOpen: boolean; setSidebarOpen: (v: boolean) => void; onBack: () => void }) {
  const { activePage, setActiveSheet } = useOnboarding();

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-16'} fixed lg:relative z-50 h-full bg-[#0a0a1a] border-r border-white/5 transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-16'} flex flex-col`}>
        {/* Header */}
        <div className="p-4 flex items-center justify-between border-b border-white/5">
          <div className={`flex items-center gap-2.5 ${!sidebarOpen && 'lg:justify-center'}`}>
            <svg width="28" height="28" viewBox="0 0 48 48" fill="none" className="shrink-0">
              <path d="M24 2L43 13V35L24 46L5 35V13L24 2Z" fill="#052e16" stroke="#065f46" strokeWidth="1.5" />
              <circle cx="17" cy="22" r="5" fill="none" stroke="white" strokeWidth="2.5" />
              <circle cx="31" cy="22" r="5" fill="none" stroke="white" strokeWidth="2.5" />
              <path d="M21.5 19L26.5 25M26.5 19L21.5 25" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
            {sidebarOpen && (
              <div>
                <div className="text-white font-bold text-sm">OXO</div>
                <div className="text-[10px] text-emerald-400/70">Onboarding IA</div>
              </div>
            )}
          </div>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-white/40 hover:text-white/80 transition-colors">
            {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 no-scrollbar">
          {navItems.map(group => (
            <div key={group.group} className="mb-4">
              {sidebarOpen && <div className="px-4 py-1 text-[10px] uppercase tracking-wider text-white/20 font-semibold">{group.group}</div>}
              {group.items.map(item => {
                const active = activePage === item.key;
                return (
                  <button
                    key={item.key}
                    onClick={() => { setActiveSheet(item.key); if (window.innerWidth < 1024) setSidebarOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-all ${active ? 'bg-emerald-500/15 text-white' : 'text-white/40 hover:text-white/70 hover:bg-white/5'} ${!sidebarOpen && 'justify-center'}`}
                  >
                    <item.icon size={16} className={active ? 'text-emerald-400' : ''} />
                    {sidebarOpen && <span>{item.label}</span>}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Bottom */}
        <div className="border-t border-white/5 p-4 space-y-3">
          <button onClick={onBack} className={`flex items-center gap-2 text-white/40 hover:text-white/70 text-sm transition-colors w-full ${!sidebarOpen && 'justify-center'}`}>
            <ArrowLeft size={14} />
            {sidebarOpen && <span>Retour au site</span>}
          </button>
          {sidebarOpen && (
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-xs font-bold">OX</div>
              <div>
                <div className="text-xs font-medium text-white">Équipe OXO</div>
                <div className="text-[10px] text-white/40">admin@oxo.be</div>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile toggle */}
      {!sidebarOpen && (
        <button onClick={() => setSidebarOpen(true)} className="fixed top-4 left-4 z-40 lg:hidden bg-[#0a0a1a] p-2 rounded-lg border border-white/10 text-white/60">
          <Menu size={18} />
        </button>
      )}
    </>
  );
}
