import { createContext, useContext, useState, ReactNode } from "react";

export type Restaurant = {
  id: string; nom: string; adresse: string; vat: string; employees: number;
  horaire: string; tables: number;
  statut: "pending" | "in-progress" | "validating" | "odoo-sync" | "done" | "blocked";
  progres: number; createdAt: string;
};
export type ExtractionField = { label: string; value: string; confidence: number; };
export type ValidationItem = { label: string; status: "ok" | "missing" | "warning"; message: string; };
export type OdooModule = { nom: string; etat: "synced" | "syncing" | "pending"; details: string[]; };
export type ChatMessage = { role: "user" | "ai"; text: string; };

type OnboardingState = {
  activePage: string; setActiveSheet: (p: string) => void;
  restaurants: Restaurant[]; setRestaurants: React.Dispatch<React.SetStateAction<Restaurant[]>>;
  currentRestaurant: Restaurant | null; setCurrentRestaurant: (r: Restaurant | null) => void;
  extractedFields: ExtractionField[]; setExtractedFields: (f: ExtractionField[]) => void;
  validationResults: ValidationItem[]; setValidationResults: (v: ValidationItem[]) => void;
  odooModules: OdooModule[]; setOdooModules: (m: OdooModule[]) => void;
  chatMessages: ChatMessage[]; setChatMessages: (m: ChatMessage[]) => void;
};

const Context = createContext<OnboardingState | null>(null);

const initialRestaurants: Restaurant[] = [
  { id: "OXO-2087", nom: "La Trattoria di Marco", adresse: "Avenue Louise 42, Bruxelles", vat: "BE0123456789", employees: 8, horaire: "11h-23h", tables: 24, statut: "in-progress", progres: 75, createdAt: "2025-01-10" },
  { id: "OXO-2088", nom: "Sakura Ramen House", adresse: "Rue des Laines 18, Anvers", vat: "BE0987654321", employees: 5, horaire: "12h-00h", tables: 16, statut: "done", progres: 100, createdAt: "2025-01-08" },
  { id: "OXO-2089", nom: "Café du Coin", adresse: "Boulevard de la Gare 10, Liège", vat: "", employees: 0, horaire: "07h-19h", tables: 12, statut: "blocked", progres: 40, createdAt: "2025-01-12" },
];

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [activePage, setActiveSheet] = useState("dashboard");
  const [restaurants, setRestaurants] = useState<Restaurant[]>(initialRestaurants);
  const [currentRestaurant, setCurrentRestaurant] = useState<Restaurant | null>(null);
  const [extractedFields, setExtractedFields] = useState<ExtractionField[]>([]);
  const [validationResults, setValidationResults] = useState<ValidationItem[]>([]);
  const [odooModules, setOdooModules] = useState<OdooModule[]>([
    { nom: "CRM", etat: "pending", details: ["Opportunité créée", "Contact client"] },
    { nom: "RH", etat: "pending", details: ["Employés", "Contrats", "Planning"] },
    { nom: "Comptabilité", etat: "pending", details: ["TVA", "Factures", "Fournisseurs"] },
    { nom: "POS", etat: "pending", details: ["Tables", "Méthodes de paiement", "Catégories"] },
    { nom: "Site Web", etat: "pending", details: ["Génération", "Réservations", "Menu en ligne"] },
    { nom: "Ticketing", etat: "pending", details: ["Support client", "Tickets"] },
  ]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);

  return (
    <Context.Provider value={{ activePage, setActiveSheet, restaurants, setRestaurants, currentRestaurant, setCurrentRestaurant, extractedFields, setExtractedFields, validationResults, setValidationResults, odooModules, setOdooModules, chatMessages, setChatMessages }}>
      {children}
    </Context.Provider>
  );
}

export function useOnboarding() {
  const ctx = useContext(Context);
  if (!ctx) throw new Error("useOnboarding must be used within OnboardingProvider");
  return ctx;
}
