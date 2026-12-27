import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";

// Conditions d'utilisation (lot 4 du cahier « priorités web et iPhone »).
// Texte dans lib/legal.ts.
export const metadata: Metadata = {
  title: "Conditions d’utilisation — Mesure Plus",
  description: "Règles d’utilisation de Mesure Plus : application gratuite, travail en équipe, abonnements déjà payés.",
  alternates: { canonical: "/conditions" },
};

export default function Page() {
  return <LegalPage kind="terms" />;
}
