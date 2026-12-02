import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";

// Politique de confidentialité (lot 4 du cahier « priorités web et iPhone »).
// Texte dans lib/legal.ts.
export const metadata: Metadata = {
  title: "Politique de confidentialité — Mesure Plus",
  description: "Quelles données Mesure Plus utilise, pourquoi, avec qui elles sont partagées et quels sont vos droits.",
  alternates: { canonical: "/confidentialite" },
};

export default function Page() {
  return <LegalPage kind="privacy" />;
}
