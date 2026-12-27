import type { Metadata } from "next";
import { LegalFooter } from "@/components/legal";
import { ReferralCard } from "@/components/referral";

// Page du lien de parrainage (programme d'affiliation, décision 7) : affiche
// le code reçu dans l'adresse et les boutons de téléchargement. Pas indexée :
// une adresse par code, sans intérêt pour la recherche.
export const metadata: Metadata = {
  title: "Découvre Mesure Plus",
  description: "Installe Mesure Plus, l’appli gratuite qui remplace ton cahier de couture.",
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
