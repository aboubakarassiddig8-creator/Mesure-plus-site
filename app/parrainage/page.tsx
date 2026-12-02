import type { Metadata } from "next";
import { LegalFooter } from "@/components/legal";
import { ReferralCard } from "@/components/referral";

// Page du lien de parrainage (programme d'affiliation, décision 7) : affiche
// le code reçu dans l'adresse et les boutons de téléchargement. Pas indexée :
// une adresse par code, sans intérêt pour la recherche.
export const metadata: Metadata = {
  title: "Ton code promo Mesure Plus",
  description: "Installe Mesure Plus et saisis ton code promo au moment de payer ton abonnement.",
  alternates: { canonical: "/parrainage" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <>
      <ReferralCard />
      <LegalFooter />
    </>
  );
}
