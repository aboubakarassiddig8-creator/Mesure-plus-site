// Textes légaux du site : politique de confidentialité (/confidentialite) et
// conditions d'utilisation (/conditions), en français et en anglais.
//
// Gardés à part de lib/content.ts pour ne pas mélanger ces longs textes avec
// ceux de la page d'accueil. Même principe : `LegalContent` est le type du
// texte français, donc TypeScript refuse une clé anglaise manquante.
//
// Version 1 (décembre 2026), rédigée à partir du fonctionnement réel de
// l'app et des décisions du porteur du projet du 2026-12-02. Un point encore
// inconnu peut être marqué « [À COMPLÉTER : …] » (EN : « [TO COMPLETE: …] ») :
// il s'affiche alors surligné dans la page (voir TODO_PATTERN).

import type { Lang } from "@/lib/content";

export const PRIVACY_PATH = "/confidentialite";
export const TERMS_PATH = "/conditions";

/** Un paragraphe (texte) ou une liste à puces (tableau de textes). */
export type LegalBlock = string | string[];
export type LegalSection = { title: string; blocks: LegalBlock[] };
export type LegalDoc = { title: string; version: string; intro: string[]; sections: LegalSection[] };

/** Repère d'un point à compléter, affiché surligné dans la page. */
export const TODO_PATTERN = /(\[(?:À COMPLÉTER|TO COMPLETE)[^\]]*\])/;

/* ── Français ─────────────────────────────────────────────────────────── */

const privacyFr: LegalDoc = {
  title: "Politique de confidentialité",
  version: "Version 1 — décembre 2026",
  intro: [
    "Cette politique explique quelles données Mesure Plus utilise, pourquoi, avec qui elles sont partagées, combien de temps elles sont gardées et quels sont vos droits. Elle s’applique à l’application Android, à la version web (app.mesureplus.com) et au site mesureplus.com.",
    "Elle est rédigée pour respecter la loi camerounaise n° 2024/017 relative à la protection des données à caractère personnel.",
  ],
  sections: [
    {
      title: "Qui est responsable de vos données",
      blocks: [
        "Mesure Plus est édité par Hadi Mins, particulier (sans société enregistrée), Ngaoundéré, Cameroun.",
        "Il y a deux cas différents :",
        [
          "Les données de votre compte (adresse email, nom de l’atelier, abonnement, paiements) : Mesure Plus en est responsable.",
          "Les données de vos propres clients (noms, téléphones, mesures, photos, commandes) : c’est vous, l’atelier, qui décidez de les enregistrer et de les utiliser. Vous en êtes responsable. Mesure Plus les garde pour vous et ne s’en sert que pour faire fonctionner l’application.",
        ],
        "En tant qu’atelier, vous devez donc prévenir vos clients que leurs informations sont enregistrées dans Mesure Plus, et n’enregistrer que ce qui est utile à votre travail.",
      ],
    },
    {
      title: "Les données que nous traitons",
      blocks: [
        "Votre compte :",
        [
          "votre adresse email et votre mot de passe (le mot de passe est enregistré sous une forme protégée : personne chez Mesure Plus ne peut le lire) ;",
          "si vous vous connectez avec Google : votre adresse email et les informations de base que Google transmet (par exemple votre nom et votre photo de profil) ;",
          "le nom de votre atelier.",
        ],
        "Les informations de votre atelier, si vous les remplissez : nom, slogan, adresse, téléphone et logo. Elles apparaissent sur vos factures.",
        "Les données de vos clients, que vous saisissez vous-même :",
        [
          "nom complet, numéro de téléphone et adresse ;",
          "les mesures du corps, par type de vêtement. Ce sont des informations personnelles à traiter avec soin ;",
          "les commandes : type de vêtement, quantité, dates, notes, prix, avance versée et reste à payer ;",
          "les photos du tissu et du modèle (et, pour d’anciennes commandes, une photo du client).",
        ],
        "Si vous utilisez l’offre Entreprise : la liste des membres de l’atelier (compte, nom saisi en rejoignant, rôle). Quand le propriétaire partage une commande avec un employé, l’employé reçoit une copie limitée : nom du client, type de vêtement, mesures, date de livraison, notes et photos. Il ne voit ni le téléphone du client, ni les prix.",
        "Vos paiements d’abonnement : formule choisie, montant, date, statut, référence, service de paiement utilisé et code promo éventuel. Le numéro Mobile Money que vous saisissez est transmis au service de paiement pour envoyer la demande sur votre téléphone ; il peut aussi apparaître dans nos journaux techniques. Pour un paiement manuel par le support, nous notons le numéro qui a envoyé l’argent et la référence du SMS reçu.",
        "Nous ne demandons jamais votre code secret Mobile Money. Vous le tapez uniquement sur votre téléphone, dans la demande envoyée par votre opérateur (MTN ou Orange). Personne de Mesure Plus ne vous le demandera, ni par téléphone ni par WhatsApp.",
        "Données techniques : nos serveurs enregistrent des journaux (date, adresse IP, erreurs, réponses des services de paiement) pour faire fonctionner et sécuriser le service.",
        "Sur votre appareil : l’application Android garde une copie de vos données sur le téléphone pour fonctionner sans internet. La version web garde des données dans le navigateur. Le site mesureplus.com ne garde que votre choix de thème (clair ou sombre).",
        "Autorisations du téléphone : l’appareil photo (photos des commandes, lecture du QR d’invitation d’un atelier), les notifications (rappels de livraison, programmés sur le téléphone) et le choix d’un contact. Pour ce dernier, Android vous laisse choisir un seul contact : l’application n’a pas accès à votre carnet d’adresses.",
        "Nous n’utilisons ni publicité, ni outil de mesure d’audience, et nous ne vendons aucune donnée.",
      ],
    },
    {
      title: "Pourquoi nous utilisons ces données",
      blocks: [
        [
          "Fournir le service : votre compte, la sauvegarde et la synchronisation de vos données entre vos appareils, les factures, le partage avec les membres de votre atelier.",
          "Gérer votre abonnement et vos paiements : vérifier chaque paiement auprès du service de paiement, activer l’abonnement, appliquer les codes promo et les offres.",
          "Empêcher les abus : par exemple, faire respecter la limite du palier gratuit ou bloquer les tentatives de paiement répétées.",
          "Vous aider quand vous contactez le support.",
          "Respecter nos obligations légales, notamment comptables.",
        ],
        "Quand un paiement utilise le code promo d’un influenceur, nous l’enregistrons pour appliquer la remise et calculer la rémunération de cet influenceur. L’influenceur voit seulement des chiffres : jamais votre nom, votre email ni vos données.",
        "Ces utilisations reposent sur : l’exécution du contrat qui nous lie (votre compte, les données de votre atelier, le paiement de l’abonnement) ; le respect d’une obligation légale (la conservation des pièces comptables) ; notre intérêt légitime (la sécurité du service, la prévention de la fraude et l’empreinte qui empêche de contourner le palier gratuit ou l’offre de Bienvenue, voir « Supprimer votre compte »).",
      ],
    },
    {
      title: "Qui peut voir vos données",
      blocks: [
        [
          "Vous, depuis votre compte.",
          "Les membres de votre atelier, si vous utilisez l’offre Entreprise, selon leur rôle : l’Admin 2 travaille dans les données de l’atelier ; un employé ne voit que les commandes partagées avec lui, sans aucun montant.",
          "L’équipe Mesure Plus, seulement quand c’est nécessaire : support, vérification d’un paiement, activation manuelle, lutte contre la fraude. Ces actions sont enregistrées dans un journal.",
          "Les autorités, si la loi nous y oblige.",
        ],
        "Nous faisons aussi appel à des prestataires, qui ne reçoivent que ce qui est nécessaire à leur rôle :",
        [
          "Supabase : base de données, comptes, stockage des photos et fonctions du serveur. Les serveurs sont situés hors du Cameroun, dans l’Union européenne (Irlande, région eu-west-1).",
          "K-Pay et SaSPay : services de paiement Mobile Money (numéro, montant, référence). Ils transmettent la demande à MTN Mobile Money ou Orange Money.",
          "Brevo : envoi des emails (codes de confirmation à 6 chiffres).",
          "Google : connexion avec Google. La version web charge aussi des éléments d’affichage depuis les serveurs de Google. Apple : connexion avec Apple, si cette option est proposée.",
          "Cloudflare : hébergement de la version web (app.mesureplus.com).",
          "Vercel : hébergement du site mesureplus.com et transmission des confirmations de paiement de K-Pay.",
          "WhatsApp : seulement quand vous choisissez de contacter le support ou de partager une facture ou des mesures.",
        ],
      ],
    },
    {
      title: "Transfert des données hors du Cameroun",
      blocks: [
        "Plusieurs de nos prestataires (dont Supabase, qui garde la base de données) conservent les données sur des serveurs situés hors du Cameroun.",
        "Ce transfert est nécessaire pour fournir le service. Nous choisissons nos prestataires pour leurs garanties de sécurité, et le transfert est effectué dans le respect des conditions prévues par la loi n° 2024/017.",
      ],
    },
    {
      title: "Combien de temps nous gardons les données",
      blocks: [
        [
          "Compte et données de l’atelier : tant que le compte existe. Après la suppression du compte : effacés définitivement 30 jours plus tard (voir « Supprimer votre compte »).",
          "Clients et commandes que vous supprimez dans l’application : ils disparaissent de vos écrans, mais restent marqués « supprimés » sur nos serveurs, notamment pour la synchronisation entre appareils et pour le décompte du palier gratuit. Ils restent ainsi tant que le compte existe, puis sont effacés définitivement avec lui, 30 jours après sa suppression.",
          "Paiements et journal des actions de l’équipe : 10 ans, car ce sont des pièces comptables (droit OHADA).",
          "Journaux techniques des serveurs : 90 jours au plus.",
          "Données gardées sur votre appareil : jusqu’à ce que vous vous déconnectiez ou effaciez les données de l’application. Sur la version web, l’option « Ordinateur partagé » efface les données du navigateur à la déconnexion.",
        ],
      ],
    },
    {
      title: "Sécurité",
      blocks: [
        [
          "Les échanges entre l’application et nos serveurs sont chiffrés (https).",
          "Chaque compte ne peut lire que ses propres données : cette règle est contrôlée par le serveur, pas seulement par l’application.",
          "Un abonnement n’est activé qu’après vérification du paiement auprès du service de paiement.",
          "L’accès de l’équipe Mesure Plus est protégé par une double vérification, et chaque action est enregistrée.",
          "Les photos partagées avec des employés sont gardées dans un espace privé.",
        ],
        "Aucun système n’est sans risque. Vous pouvez nous aider : gardez votre mot de passe pour vous, protégez votre téléphone par un code (vos données y sont gardées pour le hors-ligne) et, sur un ordinateur partagé, cochez « Ordinateur partagé » et déconnectez-vous en partant.",
        "En cas de fuite de données, nous informons l’autorité compétente et les personnes concernées sans retard injustifié, dans les conditions prévues par la loi, en indiquant les mesures prises.",
      ],
    },
    {
      title: "Vos droits",
      blocks: [
        "Vous pouvez à tout moment demander à accéder à vos données, à les corriger, à les faire supprimer ou à vous opposer à leur utilisation, ainsi qu’exercer les autres droits prévus par la loi n° 2024/017. La plupart des informations se corrigent directement dans l’application.",
        "Pour faire une demande : écrivez au support WhatsApp ou par email (voir « Contact »). Nous pourrons vous demander de confirmer que le compte est bien le vôtre, par exemple depuis l’adresse email du compte. Délai de réponse : 30 jours au plus.",
        "Si vous êtes client d’un atelier, adressez-vous d’abord à l’atelier, qui est responsable de vos données. Nous l’aiderons à répondre.",
        "Vous pouvez aussi saisir l’autorité chargée de la protection des données personnelles prévue par la loi n° 2024/017.",
      ],
    },
    {
      title: "Supprimer votre compte",
      blocks: [
        "Vous pouvez supprimer votre compte depuis l’application (Réglages → « Supprimer mon compte »), dès que votre version le propose, ou en envoyant votre demande au support WhatsApp (+237 678 30 54 19 ou +237 655 37 02 62) ou par email, en indiquant l’adresse email du compte.",
        "Avant : le propriétaire d’un atelier qui a des membres doit d’abord les retirer de l’atelier ; un influenceur doit d’abord retirer sa cagnotte.",
        "Votre compte est désactivé tout de suite. Les données de votre atelier (clients, mesures, commandes, photos) sont effacées définitivement 30 jours plus tard. Pendant ces 30 jours, vous pouvez annuler la suppression en contactant le support.",
        "Nous gardons seulement :",
        [
          "la trace des paiements, que la loi nous oblige à conserver (obligation comptable) ;",
          "une empreinte illisible de votre adresse email, avec le nombre de clients déjà créés et le fait d’avoir déjà payé. Elle sert uniquement à empêcher de retrouver le palier gratuit ou l’offre de Bienvenue en recréant un compte avec la même adresse email. Elle est effacée 3 ans après la suppression du compte.",
        ],
        "Après 30 jours, la suppression est définitive : pensez à garder ce dont vous avez besoin avant de la demander. La période d’abonnement restante n’est pas remboursée.",
      ],
    },
    {
      title: "Âge minimum",
      blocks: ["Mesure Plus est un outil professionnel. Il est réservé aux personnes âgées d’au moins 18 ans."],
    },
    {
      title: "Modifications de cette politique",
      blocks: [
        "Chaque nouvelle version porte un numéro et une date. En cas de changement important, nous vous prévenons dans l’application et vous demandons d’accepter la nouvelle version.",
      ],
    },
    {
      title: "Contact",
      blocks: [
        [
          "Support WhatsApp : +237 678 30 54 19 ou +237 655 37 02 62.",
          "Email : hadimin367@gmail.com.",
          "Courrier : Ngaoundéré, Cameroun.",
        ],
      ],
    },
  ],
};

const termsFr: LegalDoc = {
  title: "Conditions d’utilisation",
  version: "Version 1 — décembre 2026",
  intro: [
    "Ces conditions expliquent les règles d’utilisation de Mesure Plus : l’application Android, la version web (app.mesureplus.com) et le site mesureplus.com.",
    "En créant un compte, vous acceptez ces conditions et la politique de confidentialité. Si vous ne les acceptez pas, n’utilisez pas Mesure Plus.",
  ],
  sections: [
    {
      title: "Qui édite Mesure Plus",
      blocks: ["Mesure Plus est édité par Hadi Mins, particulier (sans société enregistrée), Ngaoundéré, Cameroun."],
    },
    {
      title: "Le service",
      blocks: [
        "Mesure Plus aide les couturiers et les ateliers à gérer leurs clients, les mesures, les commandes, les paiements des clients et les factures.",
        [
          "Sur Android, l’application fonctionne aussi sans internet ; vos données sont envoyées à nos serveurs dès que le réseau revient.",
          "La version web (ordinateur, iPhone) demande une connexion internet pour la première ouverture et pour envoyer vos données ; selon le navigateur, elle peut ensuite s’ouvrir sans internet.",
          "Tant que des données n’ont pas été envoyées depuis votre appareil, elles peuvent être perdues si l’appareil est perdu ou si les données de l’application ou du navigateur sont effacées. Connectez-vous régulièrement.",
        ],
      ],
    },
    {
      title: "Votre compte",
      blocks: [
        [
          "Vous créez votre compte avec une adresse email valide, que vous confirmez par un code, ou avec Google.",
          "Les informations que vous donnez doivent être exactes. Vous êtes responsable de ce qui est fait depuis votre compte : gardez votre mot de passe pour vous.",
          "Dans l’offre Entreprise, le propriétaire de l’atelier est responsable des personnes qu’il invite et de ce qu’il partage avec elles.",
        ],
      ],
    },
    {
      title: "Le palier gratuit",
      blocks: [
        "Mesure Plus est gratuit, avec toutes ses fonctions, jusqu’à 2 clients créés au total depuis l’ouverture du compte.",
        [
          "Ce nombre compte les clients créés, pas ceux qui restent : supprimer un client ne libère pas de place.",
          "Au-delà, un abonnement est nécessaire pour créer un nouveau client. Vos clients déjà enregistrés restent accessibles.",
          "Modifier le nom d’un client demande aussi un abonnement actif.",
          "La même limite s’applique sans internet, et nos serveurs la vérifient : une fiche créée hors connexion au-delà de la limite sera refusée au retour du réseau.",
        ],
      ],
    },
    {
      title: "L’abonnement personnel",
      blocks: [
        [
          "Prix : 1 500 F CFA par mois (30 jours) ou 12 000 F CFA par an (365 jours). Prix final, aucune taxe ajoutée.",
          "Paiement par MTN Mobile Money ou Orange Money, depuis l’application, par l’intermédiaire d’un service de paiement. Le prix à payer est calculé par nos serveurs et affiché avant le paiement ; c’est ce montant qui est demandé. Mesure Plus n’ajoute aucun frais.",
          "L’abonnement est activé quand le service de paiement a confirmé le paiement. Si une période est encore en cours, la nouvelle période s’ajoute à la fin.",
          "Il n’y a pas de reconduction automatique : à la fin de la période, l’abonnement s’arrête. Rien n’est prélevé sans votre action. Vous payez à nouveau si vous le souhaitez.",
          "Les paiements Mobile Money échouent parfois (réseau, solde). Un paiement échoué n’active rien et ne coûte rien ; vous pouvez réessayer. Si votre compte a été débité sans que l’abonnement soit activé, contactez le support avec la référence du paiement.",
          "Hors connexion, un abonné garde l’usage complet pendant 7 jours après la dernière vérification de son abonnement. Ensuite, la création de clients est bloquée jusqu’à la reconnexion.",
          "Remboursement : un abonnement entamé n’est pas remboursé. Nous remboursons seulement en cas d’erreur prouvée (par exemple un double débit, ou un paiement débité mais jamais activé), sur demande au support.",
        ],
        "Les comptes qui ont payé un abonnement avant le 2 décembre 2026 gardent le tarif de 1 000 F par mois et 10 000 F par an, à vie (voir « Tarif à vie »).",
        "Nous pouvons changer nos prix. Un changement ne touche jamais une période déjà payée et est annoncé dans l’application ou sur le site avant de s’appliquer.",
      ],
    },
    {
      title: "Offre de Bienvenue",
      blocks: [
        "Votre premier abonnement personnel payé sans code promo coûte 1 100 F le premier mois, ou 10 000 F la première année. L’offre ne vaut qu’une fois par compte et ne se cumule pas avec un code promo.",
      ],
    },
    {
      title: "Codes promo",
      blocks: [
        "Un code promo vous est donné par un partenaire de Mesure Plus (un influenceur, par exemple). Vous le saisissez dans le champ « Code promo » au moment de payer. La remise est calculée par nos serveurs et affichée avant le paiement.",
        [
          "Code Standard : 150 F de moins sur un mois, 1 200 F de moins sur un an. Une seule fois par compte (abonnement personnel et Entreprise confondus). Il ne s’applique pas au premier abonnement personnel, qui bénéficie déjà de l’offre de Bienvenue. Il est accepté pour l’offre Entreprise dès le premier paiement.",
          "Code Pro ou Ultra : votre abonnement personnel passe à 1 000 F par mois ou 10 000 F par an, dès le paiement avec ce code, puis à vie (voir ci-dessous). Ces codes ne s’appliquent pas à l’offre Entreprise.",
        ],
        "Un code n’est pas accepté s’il est expiré ou désactivé, si c’est votre propre code, ou si votre compte a déjà profité de ce type d’avantage. Un code ne peut être ni vendu ni échangé contre de l’argent.",
        "Pendant un abonnement personnel en cours, l’application ne propose pas de nouveau paiement : un code promo s’utilise au paiement suivant, après la fin de la période.",
      ],
    },
    {
      title: "Tarif à vie",
      blocks: [
        "Certains comptes bénéficient d’un tarif à vie de 1 000 F par mois ou 10 000 F par an pour l’abonnement personnel : après un code Pro ou Ultra, pour les comptes ayant payé avant le changement de prix, ou après certains abonnements offerts.",
        [
          "« À vie » veut dire : tant que le service Mesure Plus existe et que votre compte n’est ni fermé ni suspendu pour abus.",
          "Ce tarif est attaché à votre compte : il ne se transfère pas à un autre compte.",
          "Un compte ne peut avoir qu’un seul tarif à vie. Il ne s’applique pas à l’offre Entreprise.",
        ],
      ],
    },
    {
      title: "L’offre Entreprise",
      blocks: [
        "Pour un atelier qui travaille à plusieurs.",
        [
          "Prix par mois : 1 000 F + 500 F par place. Prix par an : 10 fois le prix mensuel (10 000 F + 5 000 F par place). De 1 à 20 places.",
          "L’offre inclut l’abonnement personnel du propriétaire.",
          "Les membres rejoignent l’atelier avec un code ou un QR d’invitation. Rôles : propriétaire, Admin 2 (aide à gérer l’atelier) et employé (voit seulement les commandes partagées avec lui, sans aucun montant).",
          "Si vous ajoutez des places en cours de période, le prix tient compte de la période déjà payée ; le montant exact est affiché avant le paiement.",
          "Pas de reconduction automatique. À l’expiration, la création de clients dans l’atelier est bloquée jusqu’au renouvellement ; les données restent.",
          "Le propriétaire peut retirer un membre à tout moment ; les copies de commandes partagées avec ce membre sont alors supprimées.",
        ],
      ],
    },
    {
      title: "Abonnements offerts",
      blocks: [
        "L’équipe Mesure Plus peut offrir un abonnement personnel ou un atelier Entreprise, pour 30 jours ou un an (partenariat, geste commercial, dédommagement…). C’est un choix de l’équipe, pas un droit. Un abonnement offert n’a pas de valeur en argent.",
        "Un abonnement personnel offert donne aussi le tarif à vie de 1 000 F par mois ou 10 000 F par an, si le compte n’en a pas déjà un. En contrepartie, le compte ne bénéficie plus de l’offre de Bienvenue ni des avantages des codes Pro et Ultra.",
      ],
    },
    {
      title: "Paiement manuel par le support",
      blocks: [
        "Si le paiement automatique ne marche pas, l’application propose « Payer autrement / Contacter le support ».",
        [
          "Vous envoyez le montant affiché par Mobile Money au numéro indiqué dans l’application, puis vous écrivez au support WhatsApp.",
          "L’abonnement est activé quand l’équipe a vérifié le SMS de réception sur son propre téléphone. Une capture d’écran ne suffit pas.",
          "Le montant reçu doit être au moins égal au prix affiché.",
          "Délai d’activation : en général quelques minutes ; au plus 24 h pour un paiement envoyé au support.",
          "N’envoyez jamais d’argent à un autre numéro qui se présenterait comme Mesure Plus.",
        ],
      ],
    },
    {
      title: "Vos données et celles de vos clients",
      blocks: [
        "Vos données restent les vôtres. Vous nous autorisez seulement à les garder et à les traiter pour faire fonctionner le service, comme décrit dans la politique de confidentialité.",
        "Vous êtes responsable des informations que vous enregistrez sur vos clients : vous devez avoir le droit de les enregistrer et prévenir vos clients.",
      ],
    },
    {
      title: "Ce qui est interdit",
      blocks: [
        [
          "Utiliser Mesure Plus pour une activité illégale.",
          "Enregistrer des informations sur des personnes sans raison liée à votre travail ou contre leur volonté.",
          "Contourner la limite du palier gratuit ou le paiement (par exemple en multipliant les comptes), ou tenter de modifier l’application ou nos serveurs.",
          "Abuser des codes promo : les vendre, utiliser de faux comptes, ou tout montage pour obtenir des remises ou des commissions.",
          "Utiliser le compte d’une autre personne sans son accord, ou vous faire passer pour Mesure Plus.",
          "Gêner le fonctionnement du service ou attaquer sa sécurité.",
        ],
      ],
    },
    {
      title: "Suspension et fermeture d’un compte",
      blocks: [
        "Nous pouvons suspendre ou fermer un compte qui ne respecte pas ces conditions, en cas de fraude ou de paiement frauduleux, ou si la loi l’exige. Nous vous envoyons alors un message par email avec le motif. Vous pouvez contester cette décision auprès du support dans les 15 jours. En cas de fraude, la période déjà payée n’est pas remboursée ; dans les autres cas, les jours restants sont remboursés.",
        "Vous pouvez arrêter d’utiliser Mesure Plus à tout moment et demander la suppression de votre compte (voir la politique de confidentialité).",
      ],
    },
    {
      title: "Disponibilité et mises à jour",
      blocks: [
        "Nous faisons de notre mieux pour que Mesure Plus fonctionne en permanence, mais le service peut être interrompu : maintenance, panne du réseau, d’un opérateur ou d’un service de paiement.",
        "Nous améliorons régulièrement l’application. Une mise à jour peut devenir obligatoire : une ancienne version peut alors cesser de fonctionner jusqu’à l’installation de la nouvelle.",
      ],
    },
    {
      title: "Responsabilité",
      blocks: [
        "Mesure Plus est un outil d’aide : vérifiez les mesures et les montants avant de couper un tissu ou d’encaisser un client.",
        "Nous ne sommes pas responsables des pertes causées par un téléphone perdu ou abîmé, des données jamais envoyées depuis un appareil resté hors connexion, d’une panne de réseau, d’un opérateur ou d’un service de paiement, ou d’une mauvaise utilisation du service.",
        "Si notre responsabilité est engagée, elle est limitée au montant que vous nous avez payé au cours des 12 derniers mois. Rien dans ces conditions ne limite notre responsabilité quand la loi l’interdit.",
      ],
    },
    {
      title: "Propriété intellectuelle",
      blocks: [
        "L’application, le site, le nom et le logo Mesure Plus appartiennent à Hadi Mins. Vous recevez le droit d’utiliser l’application pour votre activité, sans pouvoir la copier, la revendre ni la modifier.",
      ],
    },
    {
      title: "Programme d’influenceurs",
      blocks: [
        "Le programme d’influenceurs (codes promo, commissions, retraits) est régi par des conditions séparées, acceptées dans l’espace influenceur.",
      ],
    },
    {
      title: "Modifications de ces conditions",
      blocks: [
        "Chaque nouvelle version porte un numéro et une date. En cas de changement important, nous vous prévenons dans l’application et vous demandons d’accepter la nouvelle version.",
      ],
    },
    {
      title: "Droit applicable et litiges",
      blocks: [
        "Ces conditions sont soumises au droit camerounais. En cas de désaccord, contactez d’abord le support : nous chercherons une solution à l’amiable. À défaut, le litige sera porté devant les tribunaux de Ngaoundéré.",
      ],
    },
    {
      title: "Contact",
      blocks: [
        [
          "Support WhatsApp : +237 678 30 54 19 ou +237 655 37 02 62.",
          "Email : hadimin367@gmail.com.",
          "Courrier : Ngaoundéré, Cameroun.",
        ],
      ],
    },
  ],
};

const fr = {
  ui: {
    back: "Retour à l’accueil",
    langLabel: "Langue / Language",
    contents: "Sommaire",
    privacy: "Confidentialité",
    terms: "Conditions d’utilisation",
    seeAlsoPrivacy: "Lire aussi la politique de confidentialité",
    seeAlsoTerms: "Lire aussi les conditions d’utilisation",
    copyright: "© 2026 Mesure Plus",
  },
  privacy: privacyFr,
  terms: termsFr,
};

export type LegalContent = typeof fr;

/* ── English ──────────────────────────────────────────────────────────── */

const privacyEn: LegalDoc = {
  title: "Privacy policy",
  version: "Version 1 — December 2026",
  intro: [
    "This policy explains which data Mesure Plus uses, why, who it is shared with, how long it is kept and what your rights are. It applies to the Android app, the web version (app.mesureplus.com) and the mesureplus.com website.",
    "It is written to comply with Cameroon law No. 2024/017 on the protection of personal data.",
  ],
  sections: [
    {
      title: "Who is responsible for your data",
      blocks: [
        "Mesure Plus is published by Hadi Mins, an individual (no registered company), Ngaoundéré, Cameroon.",
        "There are two different cases:",
        [
          "Your account data (email address, workshop name, subscription, payments): Mesure Plus is responsible for it.",
          "Your own clients’ data (names, phone numbers, measurements, photos, orders): you, the workshop, decide to record and use it. You are responsible for it. Mesure Plus stores it for you and only uses it to run the app.",
        ],
        "As a workshop, you must therefore tell your clients that their information is recorded in Mesure Plus, and only record what is useful for your work.",
      ],
    },
    {
      title: "The data we process",
      blocks: [
        "Your account:",
        [
          "your email address and password (the password is stored in a protected form: nobody at Mesure Plus can read it);",
          "if you sign in with Google: your email address and the basic information Google sends (for example your name and profile picture);",
          "your workshop name.",
        ],
        "Your workshop details, if you fill them in: name, slogan, address, phone number and logo. They appear on your invoices.",
        "Your clients’ data, which you enter yourself:",
        [
          "full name, phone number and address;",
          "body measurements, per garment type. This is personal information to handle with care;",
          "orders: garment type, quantity, dates, notes, price, deposit paid and balance due;",
          "fabric and model photos (and, for older orders, a photo of the client).",
        ],
        "If you use the Business plan: the list of workshop members (account, name entered when joining, role). When the owner shares an order with an employee, the employee receives a limited copy: client name, garment type, measurements, delivery date, notes and photos. They see neither the client’s phone number nor any price.",
        "Your subscription payments: chosen plan, amount, date, status, reference, payment service used and any promo code. The Mobile Money number you enter is sent to the payment service so the request reaches your phone; it may also appear in our technical logs. For a manual payment through support, we record the number that sent the money and the reference of the SMS received.",
        "We never ask for your Mobile Money secret code (PIN). You only type it on your phone, in the request sent by your operator (MTN or Orange). Nobody from Mesure Plus will ever ask you for it, by phone or on WhatsApp.",
        "Technical data: our servers keep logs (date, IP address, errors, payment service responses) to run and secure the service.",
        "On your device: the Android app keeps a copy of your data on the phone so it works without internet. The web version keeps data in the browser. The mesureplus.com website only keeps your theme choice (light or dark).",
        "Phone permissions: the camera (order photos, scanning a workshop’s invitation QR code), notifications (delivery reminders, scheduled on the phone) and picking a contact. For the latter, Android lets you pick a single contact: the app has no access to your address book.",
        "We use no advertising and no audience measurement tools, and we sell no data.",
      ],
    },
    {
      title: "Why we use this data",
      blocks: [
        [
          "To provide the service: your account, backup and sync of your data across your devices, invoices, sharing with your workshop members.",
          "To manage your subscription and payments: check each payment with the payment service, activate the subscription, apply promo codes and offers.",
          "To prevent abuse: for example, enforce the free tier limit or block repeated payment attempts.",
          "To help you when you contact support.",
          "To meet our legal obligations, including accounting.",
        ],
        "When a payment uses an influencer’s promo code, we record it to apply the discount and calculate that influencer’s reward. The influencer only sees figures: never your name, your email or your data.",
        "These uses are based on: the performance of the contract between us (your account, your workshop’s data, the subscription payment); compliance with a legal obligation (keeping accounting records); our legitimate interest (security of the service, fraud prevention and the fingerprint that prevents getting around the free tier or the Welcome offer, see “Deleting your account”).",
      ],
    },
    {
      title: "Who can see your data",
      blocks: [
        [
          "You, from your account.",
          "Your workshop members, if you use the Business plan, depending on their role: the Admin 2 works in the workshop’s data; an employee only sees the orders shared with them, without any amount.",
          "The Mesure Plus team, only when necessary: support, checking a payment, manual activation, fighting fraud. These actions are recorded in a log.",
          "Authorities, if the law requires it.",
        ],
        "We also use service providers, who only receive what their role requires:",
        [
          "Supabase: database, accounts, photo storage and server functions. The servers are located outside Cameroon, in the European Union (Ireland, eu-west-1 region).",
          "K-Pay and SaSPay: Mobile Money payment services (number, amount, reference). They pass the request on to MTN Mobile Money or Orange Money.",
          "Brevo: sending emails (6-digit confirmation codes).",
          "Google: Sign in with Google. The web version also loads display components from Google’s servers. Apple: Sign in with Apple, if this option is offered.",
          "Cloudflare: hosting of the web version (app.mesureplus.com).",
          "Vercel: hosting of the mesureplus.com website and relaying of K-Pay payment confirmations.",
          "WhatsApp: only when you choose to contact support or to share an invoice or measurements.",
        ],
      ],
    },
    {
      title: "Transfer of data outside Cameroon",
      blocks: [
        "Several of our providers (including Supabase, which holds the database) store data on servers located outside Cameroon.",
        "This transfer is necessary to provide the service. We choose our providers for their security guarantees, and the transfer is carried out in compliance with the conditions set by law No. 2024/017.",
      ],
    },
    {
      title: "How long we keep data",
      blocks: [
        [
          "Account and workshop data: as long as the account exists. After the account is deleted: permanently erased 30 days later (see “Deleting your account”).",
          "Clients and orders you delete in the app: they disappear from your screens but stay marked as “deleted” on our servers, in particular for syncing between devices and for counting the free tier. They stay that way as long as the account exists, then are permanently erased with it, 30 days after it is deleted.",
          "Payments and the team’s action log: 10 years, because they are accounting records (OHADA law).",
          "Server technical logs: 90 days at most.",
          "Data kept on your device: until you sign out or clear the app’s data. On the web version, the “Shared computer” option clears the browser data when you sign out.",
        ],
      ],
    },
    {
      title: "Security",
      blocks: [
        [
          "Exchanges between the app and our servers are encrypted (https).",
          "Each account can only read its own data: this rule is enforced by the server, not just by the app.",
          "A subscription is only activated after the payment has been checked with the payment service.",
          "The Mesure Plus team’s access is protected by two-step verification, and every action is recorded.",
          "Photos shared with employees are kept in a private storage space.",
        ],
        "No system is risk-free. You can help: keep your password to yourself, protect your phone with a code (your data is kept there for offline use) and, on a shared computer, tick “Shared computer” and sign out when you leave.",
        "In case of a data breach, we inform the competent authority and the people concerned without undue delay, under the conditions set by law, stating the measures taken.",
      ],
    },
    {
      title: "Your rights",
      blocks: [
        "At any time, you can ask to access your data, correct it, have it deleted or object to its use, and exercise the other rights provided by law No. 2024/017. Most information can be corrected directly in the app.",
        "To make a request: write to WhatsApp support or by email (see “Contact”). We may ask you to confirm that the account is yours, for example from the account’s email address. Response time: 30 days at most.",
        "If you are a client of a workshop, first contact the workshop, which is responsible for your data. We will help it respond.",
        "You can also contact the authority in charge of personal data protection provided for by law No. 2024/017.",
      ],
    },
    {
      title: "Deleting your account",
      blocks: [
        "You can delete your account from the app (Settings → “Delete my account”), once your version offers it, or by sending your request to WhatsApp support (+237 678 30 54 19 or +237 655 37 02 62) or by email, stating the account’s email address.",
        "Before that: the owner of a workshop with members must first remove them from the workshop; an influencer must first withdraw their balance.",
        "Your account is deactivated immediately. Your workshop’s data (clients, measurements, orders, photos) is permanently erased 30 days later. During these 30 days, you can cancel the deletion by contacting support.",
        "We only keep:",
        [
          "payment records, which the law requires us to keep (accounting obligation);",
          "an unreadable fingerprint of your email address, with the number of clients already created and whether you have already paid. It is only used to prevent getting the free tier or the Welcome offer again by creating a new account with the same email address. It is deleted 3 years after the account is deleted.",
        ],
        "After 30 days, deletion is permanent: keep what you need before asking for it. The remaining subscription period is not refunded.",
      ],
    },
    {
      title: "Minimum age",
      blocks: ["Mesure Plus is a professional tool. It is reserved for people aged at least 18."],
    },
    {
      title: "Changes to this policy",
      blocks: [
        "Each new version has a number and a date. For an important change, we let you know in the app and ask you to accept the new version.",
      ],
    },
    {
      title: "Contact",
      blocks: [
        [
          "WhatsApp support: +237 678 30 54 19 or +237 655 37 02 62.",
          "Email: hadimin367@gmail.com.",
          "Mail: Ngaoundéré, Cameroon.",
        ],
      ],
    },
  ],
};

const termsEn: LegalDoc = {
  title: "Terms of use",
  version: "Version 1 — December 2026",
  intro: [
    "These terms set out the rules for using Mesure Plus: the Android app, the web version (app.mesureplus.com) and the mesureplus.com website.",
    "By creating an account, you accept these terms and the privacy policy. If you do not accept them, do not use Mesure Plus.",
  ],
  sections: [
    {
      title: "Who publishes Mesure Plus",
      blocks: ["Mesure Plus is published by Hadi Mins, an individual (no registered company), Ngaoundéré, Cameroon."],
    },
    {
      title: "The service",
      blocks: [
        "Mesure Plus helps tailors and workshops manage their clients, measurements, orders, client payments and invoices.",
        [
          "On Android, the app also works without internet; your data is sent to our servers as soon as the network is back.",
          "The web version (computer, iPhone) requires an internet connection for the first opening and to send your data; depending on the browser, it may then open without internet.",
          "As long as data has not been sent from your device, it can be lost if the device is lost or if the app’s or browser’s data is cleared. Connect regularly.",
        ],
      ],
    },
    {
      title: "Your account",
      blocks: [
        [
          "You create your account with a valid email address, which you confirm with a code, or with Google.",
          "The information you give must be accurate. You are responsible for what is done from your account: keep your password to yourself.",
          "In the Business plan, the workshop owner is responsible for the people they invite and for what they share with them.",
        ],
      ],
    },
    {
      title: "The free tier",
      blocks: [
        "Mesure Plus is free, with all its features, for up to 2 clients created in total since the account was opened.",
        [
          "This number counts clients created, not those remaining: deleting a client does not free up a slot.",
          "Beyond that, a subscription is required to create a new client. Clients already recorded remain accessible.",
          "Renaming a client also requires an active subscription.",
          "The same limit applies without internet, and our servers check it: a record created offline beyond the limit will be refused when the network is back.",
        ],
      ],
    },
    {
      title: "The personal subscription",
      blocks: [
        [
          "Price: 1,500 CFA francs per month (30 days) or 12,000 CFA francs per year (365 days). Final price, no tax added.",
          "Payment by MTN Mobile Money or Orange Money, from the app, through a payment service. The price to pay is calculated by our servers and shown before payment; that is the amount requested. Mesure Plus adds no fees.",
          "The subscription is activated once the payment service has confirmed the payment. If a period is still running, the new period is added at its end.",
          "There is no automatic renewal: at the end of the period, the subscription stops. Nothing is charged without your action. You pay again if you wish.",
          "Mobile Money payments sometimes fail (network, balance). A failed payment activates nothing and costs nothing; you can try again. If your account was charged but the subscription was not activated, contact support with the payment reference.",
          "Offline, a subscriber keeps full use for 7 days after the last check of their subscription. After that, creating clients is blocked until they reconnect.",
          "Refunds: a subscription period that has started is not refunded. We only refund in case of a proven error (for example a double charge, or a payment taken but never activated), on request to support.",
        ],
        "Accounts that paid for a subscription before 2 December 2026 keep the price of 1,000 F per month and 10,000 F per year, for life (see “Lifetime price”).",
        "We may change our prices. A change never affects a period already paid for and is announced in the app or on the website before it applies.",
      ],
    },
    {
      title: "Welcome offer",
      blocks: [
        "Your first personal subscription paid without a promo code costs 1,100 F for the first month, or 10,000 F for the first year. The offer applies only once per account and cannot be combined with a promo code.",
      ],
    },
    {
      title: "Promo codes",
      blocks: [
        "A promo code is given to you by a Mesure Plus partner (an influencer, for example). You enter it in the “Promo code” field when you pay. The discount is calculated by our servers and shown before payment.",
        [
          "Standard code: 150 F off a month, 1,200 F off a year. Only once per account (personal subscription and Business plan combined). It does not apply to the first personal subscription, which already gets the Welcome offer. It is accepted for the Business plan from the first payment.",
          "Pro or Ultra code: your personal subscription drops to 1,000 F per month or 10,000 F per year, from the payment with this code, and then for life (see below). These codes do not apply to the Business plan.",
        ],
        "A code is not accepted if it has expired or been disabled, if it is your own code, or if your account has already received this type of benefit. A code may not be sold or exchanged for money.",
        "While a personal subscription is running, the app does not offer a new payment: a promo code is used at the next payment, after the period ends.",
      ],
    },
    {
      title: "Lifetime price",
      blocks: [
        "Some accounts get a lifetime price of 1,000 F per month or 10,000 F per year for the personal subscription: after a Pro or Ultra code, for accounts that paid before the price change, or after certain gifted subscriptions.",
        [
          "“For life” means: as long as the Mesure Plus service exists and your account is neither closed nor suspended for abuse.",
          "This price is tied to your account: it cannot be transferred to another account.",
          "An account can only have one lifetime price. It does not apply to the Business plan.",
        ],
      ],
    },
    {
      title: "The Business plan",
      blocks: [
        "For a workshop with several people.",
        [
          "Monthly price: 1,000 F + 500 F per seat. Yearly price: 10 times the monthly price (10,000 F + 5,000 F per seat). From 1 to 20 seats.",
          "The plan includes the owner’s personal subscription.",
          "Members join the workshop with an invitation code or QR code. Roles: owner, Admin 2 (helps manage the workshop) and employee (only sees the orders shared with them, without any amount).",
          "If you add seats during a period, the price takes the period already paid into account; the exact amount is shown before payment.",
          "No automatic renewal. On expiry, creating clients in the workshop is blocked until renewal; the data remains.",
          "The owner can remove a member at any time; copies of orders shared with that member are then deleted.",
        ],
      ],
    },
    {
      title: "Gifted subscriptions",
      blocks: [
        "The Mesure Plus team may give a personal subscription or a Business workshop, for 30 days or one year (partnership, goodwill gesture, compensation…). This is the team’s choice, not a right. A gifted subscription has no cash value.",
        "A gifted personal subscription also gives the lifetime price of 1,000 F per month or 10,000 F per year, if the account does not already have one. In return, the account no longer gets the Welcome offer or the benefits of Pro and Ultra codes.",
      ],
    },
    {
      title: "Manual payment through support",
      blocks: [
        "If automatic payment does not work, the app offers “Pay another way / Contact support”.",
        [
          "You send the amount shown by Mobile Money to the number given in the app, then write to WhatsApp support.",
          "The subscription is activated once the team has checked the receipt SMS on its own phone. A screenshot is not enough.",
          "The amount received must be at least the price shown.",
          "Activation time: usually a few minutes; at most 24 hours for a payment sent to support.",
          "Never send money to another number claiming to be Mesure Plus.",
        ],
      ],
    },
    {
      title: "Your data and your clients’ data",
      blocks: [
        "Your data remains yours. You only allow us to store and process it to run the service, as described in the privacy policy.",
        "You are responsible for the information you record about your clients: you must have the right to record it and inform your clients.",
      ],
    },
    {
      title: "What is forbidden",
      blocks: [
        [
          "Using Mesure Plus for an illegal activity.",
          "Recording information about people for no reason related to your work or against their will.",
          "Getting around the free tier limit or payment (for example by creating multiple accounts), or trying to alter the app or our servers.",
          "Abusing promo codes: selling them, using fake accounts, or any scheme to obtain discounts or commissions.",
          "Using another person’s account without their consent, or pretending to be Mesure Plus.",
          "Disrupting the service or attacking its security.",
        ],
      ],
    },
    {
      title: "Suspension and closure of an account",
      blocks: [
        "We may suspend or close an account that does not respect these terms, in case of fraud or fraudulent payment, or if the law requires it. We then send you an email stating the reason. You can contest this decision with support within 15 days. In case of fraud, the period already paid is not refunded; in other cases, the remaining days are refunded.",
        "You can stop using Mesure Plus at any time and ask for your account to be deleted (see the privacy policy).",
      ],
    },
    {
      title: "Availability and updates",
      blocks: [
        "We do our best to keep Mesure Plus running at all times, but the service may be interrupted: maintenance, network outage, operator or payment service outage.",
        "We regularly improve the app. An update may become mandatory: an older version may then stop working until the new one is installed.",
      ],
    },
    {
      title: "Liability",
      blocks: [
        "Mesure Plus is a helper tool: check measurements and amounts before cutting fabric or collecting payment from a client.",
        "We are not responsible for losses caused by a lost or damaged phone, data never sent from a device that stayed offline, a network, operator or payment service outage, or misuse of the service.",
        "If we are liable, our liability is limited to the amount you paid us over the last 12 months. Nothing in these terms limits our liability where the law forbids it.",
      ],
    },
    {
      title: "Intellectual property",
      blocks: [
        "The app, the website, and the Mesure Plus name and logo belong to Hadi Mins. You receive the right to use the app for your business, without copying, reselling or modifying it.",
      ],
    },
    {
      title: "Influencer programme",
      blocks: [
        "The influencer programme (promo codes, commissions, withdrawals) is governed by separate terms, accepted in the influencer area.",
      ],
    },
    {
      title: "Changes to these terms",
      blocks: [
        "Each new version has a number and a date. For an important change, we let you know in the app and ask you to accept the new version.",
      ],
    },
    {
      title: "Applicable law and disputes",
      blocks: [
        "These terms are governed by Cameroonian law. In case of disagreement, first contact support: we will look for an amicable solution. Failing that, the dispute will be brought before the courts of Ngaoundéré.",
      ],
    },
    {
      title: "Contact",
      blocks: [
        [
          "WhatsApp support: +237 678 30 54 19 or +237 655 37 02 62.",
          "Email: hadimin367@gmail.com.",
          "Mail: Ngaoundéré, Cameroon.",
        ],
      ],
    },
  ],
};

const en: LegalContent = {
  ui: {
    back: "Back to home",
    langLabel: "Langue / Language",
    contents: "Contents",
    privacy: "Privacy",
    terms: "Terms of use",
    seeAlsoPrivacy: "Also read the privacy policy",
    seeAlsoTerms: "Also read the terms of use",
    copyright: "© 2026 Mesure Plus",
  },
  privacy: privacyEn,
  terms: termsEn,
};

export const legal: Record<Lang, LegalContent> = { fr, en };
