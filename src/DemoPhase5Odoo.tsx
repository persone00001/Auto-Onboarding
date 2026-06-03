import { useState, useRef, useCallback } from "react";
import { useOnboarding } from "./context/OnboardingContext";
import { Loader2, CheckCircle2, ArrowRight, Code, Plug, Check, AlertCircle, Building2 } from "lucide-react";

const odooCode = `class OdooSync:
    """Synchronisation Odoo via XML-RPC"""

    def __init__(self, url, db, user, password):
        import xmlrpc.client
        self.common = xmlrpc.client.ServerProxy(f'{url}/xmlrpc/2/common')
        self.models = xmlrpc.client.ServerProxy(f'{url}/xmlrpc/2/object')
        self.uid = self.common.authenticate(db, user, password, {})
        self.db = db
        self.password = password

    def sync_all(self, restaurant_data: dict):
        self._sync_crm(restaurant_data)
        self._sync_hr(restaurant_data)
        self._sync_accounting(restaurant_data)
        self._sync_pos(restaurant_data)
        self._sync_website(restaurant_data)
        self._sync_helpdesk(restaurant_data)

    def _sync_crm(self, data):
        self.models.execute_kw(
            self.db, self.uid, self.password,
            'crm.lead', 'create', [{
                'name': f"Onboarding - {data['name']}",
                'partner_id': data['partner_id'],
            }]
        )`;

const modulesList = [
  { nom: "CRM", details: ["Opportunité créée", "Contact client"] },
  { nom: "RH", details: ["Employés", "Contrats", "Planning"] },
  { nom: "Comptabilité", details: ["TVA", "Factures", "Fournisseurs"] },
  { nom: "POS", details: ["Tables", "Méthodes de paiement", "Catégories"] },
  { nom: "Site Web", details: ["Génération", "Réservations", "Menu en ligne"] },
  { nom: "Ticketing", details: ["Support client", "Tickets"] },
];

export default function DemoPhase5Odoo() {
  const { setOdooModules, setActiveSheet, currentRestaurant, setCurrentRestaurant, setRestaurants } = useOnboarding();

  const alreadySynced = currentRestaurant ? currentRestaurant.progres >= 80 : false;

  const [syncing, setSyncing] = useState(false);
  const [syncedModules, setSyncedModules] = useState<number[]>(alreadySynced ? [0, 1, 2, 3, 4, 5] : []);
  const [currentModule, setCurrentModule] = useState(-1);
  const [done, setDone] = useState(alreadySynced);
  const syncingRef = useRef(false);

  // Use ref to always have latest currentRestaurant in async callbacks
  const currentRestaurantRef = useRef(currentRestaurant);
  currentRestaurantRef.current = currentRestaurant;

  const finishSync = useCallback(() => {
    setDone(true);
    setSyncing(false);
    syncingRef.current = false;
    setOdooModules(modulesList.map(m => ({ ...m, etat: "synced" as const })));

    const cr = currentRestaurantRef.current;
    if (cr) {
      const updated = {
        ...cr,
        progres: Math.max(cr.progres, 80),
        statut: "odoo-sync" as const,
      };
      setCurrentRestaurant(updated);
      setRestaurants(prev => prev.map(r => r.id === cr.id ? updated : r));
    }
  }, [setOdooModules, setCurrentRestaurant, setRestaurants]);

  const startSync = () => {
    if (syncingRef.current) return;
    setSyncing(true);
    syncingRef.current = true;

    let i = 0;
    const syncNext = () => {
      if (i >= modulesList.length) {
        finishSync();
        return;
      }
      setCurrentModule(i);
      setTimeout(() => {
        setSyncedModules(prev => [...prev, i]);
        i++;
        syncNext();
      }, 800);
    };
    syncNext();
  };

  const goToPhase6 = () => {
    setActiveSheet("phase6");
  };

  if (!currentRestaurant) {
    return (
      <div className="p-6 sm:p-8 max-w-7xl mx-auto">
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <AlertCircle className="text-amber-400 shrink-0" size={20} />
          <div className="flex-1">
            <h2 className="text-white font-medium">Aucun restaurant sélectionné</h2>
            <p className="text-white/50 text-sm">Retournez au dashboard pour sélectionner ou créer un restaurant.</p>
          </div>
          <button onClick={() => setActiveSheet("dashboard")} className="bg-amber-500/20 text-amber-400 px-4 py-2 rounded-lg text-sm hover:bg-amber-500/30 transition-colors whitespace-nowrap">
            ← Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Phase 5 — Intégration Odoo</h1>
        <p className="text-sm text-white/40 mt-1">Synchronisation XML-RPC vers les modules CRM, RH, Comptabilité, POS</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Code block */}
          <div className="bg-[#0d0d1a] rounded-xl border border-white/5 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
              <Code size={14} className="text-emerald-400" />
              <span className="text-xs text-white/40 font-mono">odoo_integration.py</span>
            </div>
            <pre className="p-4 text-xs font-mono text-white/60 leading-relaxed overflow-x-auto">{odooCode}</pre>
          </div>

          {/* Sync button */}
          {!syncing && !done && (
            <button
              onClick={startSync}
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 hover:from-emerald-600 hover:to-emerald-700 transition-all"
            >
              <Plug size={14} /> Synchroniser avec Odoo
            </button>
          )}

          {/* Modules */}
          <div className="space-y-3">
            {modulesList.map((m, i) => {
              const isSynced = syncedModules.includes(i);
              const isCurrent = currentModule === i && !isSynced;

              return (
                <div key={i} className={`rounded-xl border p-4 transition-all ${isSynced ? 'border-emerald-500/20 bg-emerald-500/5' : isCurrent ? 'border-amber-500/20 bg-amber-500/5' : 'border-white/5 bg-white/5'}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isSynced ? 'bg-emerald-500/20 text-emerald-400' : isCurrent ? 'bg-amber-500/20 text-amber-400' : 'bg-white/5 text-white/30'}`}>
                      {isSynced ? <CheckCircle2 size={14} /> : isCurrent ? <Loader2 size={14} className="animate-spin" /> : <div className="w-2 h-2 rounded-full bg-white/20" />}
                    </div>
                    <div className="flex-1">
                      <span className="text-sm font-medium text-white">{m.nom}</span>
                      {isSynced && <span className="text-xs text-emerald-400 ml-2">Synchronisé</span>}
                      {isCurrent && <span className="text-xs text-amber-400 ml-2">Synchronisation...</span>}
                    </div>
                  </div>
                  {isSynced && (
                    <div className="mt-3 pl-11 space-y-1">
                      {m.details.map((d, j) => (
                        <div key={j} className="flex items-center gap-2 text-xs text-white/50">
                          <Check size={10} className="text-emerald-400" />
                          <span>{d}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Next button */}
          {done && (
            <button
              onClick={goToPhase6}
              className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-8 py-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 hover:from-emerald-600 hover:to-emerald-700 transition-all shadow-lg shadow-emerald-500/20"
            >
              Configuration automatique <ArrowRight size={16} />
            </button>
          )}
        </div>

        {/* Right panel */}
        <div className="space-y-6">
          <div className="bg-white/5 rounded-xl border border-white/5 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Building2 size={14} className="text-emerald-400" />
              <h3 className="text-sm font-semibold text-white">Restaurant actuel</h3>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-white/40">ID</span><span className="text-white font-mono">{currentRestaurant.id}</span></div>
              <div className="flex justify-between"><span className="text-white/40">Nom</span><span className="text-white">{currentRestaurant.nom || "—"}</span></div>
              <div className="flex justify-between"><span className="text-white/40">Progression</span><span className="text-emerald-400">{currentRestaurant.progres}%</span></div>
            </div>
          </div>

          <div className="bg-white/5 rounded-xl border border-white/5 p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Progression sync</h3>
            <div className="text-3xl font-bold text-white mb-1">{syncedModules.length}/{modulesList.length}</div>
            <div className="w-full bg-white/10 rounded-full h-1.5 mb-3">
              <div className="h-1.5 rounded-full bg-emerald-500 transition-all" style={{ width: `${(syncedModules.length / modulesList.length) * 100}%` }} />
            </div>
            <div className="text-xs text-white/40">Modules synchronisés</div>
          </div>

          <div className="bg-white/5 rounded-xl border border-white/5 p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Protocole</h3>
            <div className="space-y-2 text-xs text-white/50">
              <div>• XML-RPC over HTTPS</div>
              <div>• Authentication UID</div>
              <div>• Batch create/write</div>
              <div>• Rollback on failure</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
