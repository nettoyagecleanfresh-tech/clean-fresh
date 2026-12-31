// Public editorial content only. Booking identifiers and prices live in the catalogue.
type Advice = { title: string; text: string; href: string; label: string };

export const serviceAdvice: Partial<Record<string, Advice>> = {
  "/nettoyage-canape-toulouse": {
    title: "Quel prix pour un canapé et un tapis dans le même salon ?",
    text: "Avec un canapé droit de 2 ou 3 places à 79 € et un tapis de 4 m² maximum à 49 €, comptez 128 € hors options et frais de déplacement éventuels. Vous pouvez ajouter le tapis avant de choisir le créneau.",
    href: "/nettoyage-tapis-toulouse",
    label: "Comparer les forfaits de nettoyage de tapis à Toulouse",
  },
  "/nettoyage-matelas-toulouse": {
    title: "Des auréoles sur les bords du matelas ?",
    text: "Une photo du dessus et une autre de la tranche permettent de distinguer les zones touchées. Le résultat varie avec la fibre et l’ancienneté de la trace.",
    href: "/nos-realisations#matelas-aureoles",
    label: "Voir les auréoles du matelas avant et après détachage",
  },
  "/nettoyage-tapis-toulouse": {
    title: "Combien coûte un lot de tapis, déplacement compris ?",
    text: "Pour deux tapis standards de 4 m² chacun, comptez 79 € jusqu’à 20 km de Toulouse, 89 € de 21 à 34 km et 99 € de 35 à 49 km, hors options. Un seul tapis de 8 m² demande une estimation sur photos.",
    href: "/nettoyage-canape-toulouse",
    label: "Consulter les tarifs de nettoyage de canapé à Toulouse",
  },
  "/nettoyage-auto-a-domicile-toulouse": {
    title: "Des poils sur la banquette et la moquette du coffre ?",
    text: "Pour le nettoyage intérieur à domicile, le pack Argent couvre les sièges et les vitres intérieures. Si les moquettes du coffre et les tapis sont aussi concernés, choisissez le pack Or. Pour les poils incrustés, vérifiez l’option de retrait des poils d’animaux.",
    href: "/nos-realisations#poils-banquette",
    label: "Voir la banquette et le plancher avant et après nettoyage",
  },
  "/nettoyage-de-vitres-toulouse": {
    title: "Comment compter une baie coulissante ?",
    text: "Pour une baie à deux vantaux, indiquez deux panneaux et précisez si vous voulez les deux faces. Une photo prise de l’intérieur permet de voir les rails et de repérer les faces fixes difficiles à atteindre.",
    href: "/nettoyage-terrasse-toulouse",
    label: "Préparer aussi le nettoyage de la terrasse attenante",
  },
  "/nettoyage-terrasse-toulouse": {
    title: "Quelle surface indiquer pour une terrasse en L ?",
    text: "Mesurez les deux rectangles sans compter deux fois l’angle. Par exemple, une partie de 4 m sur 3 et un retour de 2 m sur 2 représentent 16 m². Signalez séparément les marches et les bordures.",
    href: "/contactez-nous?service=terrasse",
    label: "Demander un devis avec les dimensions de ma terrasse",
  },
  "/nettoyage-dappartement-ou-maison": {
    title: "Que demander pour une cuisine avant emménagement ?",
    text: "Précisez si les placards seront vides, si le réfrigérateur restera en place et si les filtres de la hotte doivent être dégraissés. Ces détails permettent de distinguer le nettoyage des façades de celui des équipements.",
    href: "/nos-realisations#hotte-cuisine",
    label: "Voir le dégraissage d’une hotte à Toulouse",
  },
  "/nettoyage-de-fin-de-chantier-toulouse": {
    title: "Les travaux ont eu lieu dans une seule pièce ?",
    text: "Distinguez la surface rénovée des autres zones où la poussière a circulé. Si la salle de bains a été refaite, pensez à vérifier le couloir, les plinthes et le trajet des artisans jusqu’à la sortie.",
    href: "/nettoyage-dappartement-ou-maison",
    label: "Prévoir le ménage des autres pièces du logement",
  },
  "/nettoyage-fin-de-bail-toulouse": {
    title: "Que prévoir pour une location meublée ?",
    text: "Relisez l’inventaire avant la remise des clés. Signalez les traces sur les assises ou le couchage et joignez des photos. Le nettoyage des textiles se chiffre séparément du ménage des pièces.",
    href: "/nettoyage-matelas-toulouse",
    label: "Voir les tarifs pour les deux faces du matelas",
  },
  "/nettoyage-diogene-toulouse": {
    title: "Vous organisez le débarras pour un proche ?",
    text: "Avant le premier échange, notez qui pourra ouvrir le logement et qui décidera des objets à conserver. Pour protéger la vie privée de chacun, évitez les visages et les documents lisibles sur les photos.",
    href: "/contactez-nous?service=diogene",
    label: "Préparer une demande confidentielle pour le tri et le nettoyage",
  },
  "/nettoyage-extreme-toulouse": {
    title: "Quel devis pour un appartement très sale ou une maison insalubre ?",
    text: "Une vue depuis la porte aide à estimer la surface accessible. Ajoutez un gros plan sur les dépôts les plus tenaces, par exemple au fond de la douche ou autour des plaques de cuisson. Évitez les documents personnels dans le cadre.",
    href: "/contactez-nous?service=extreme",
    label: "Faire chiffrer la remise en état des pièces",
  },
  "/nettoyage-moquette-toulouse": {
    title: "Un passage marqué devant le canapé ?",
    text: "Mesurez la zone de moquette accessible, même si les traces se concentrent devant les assises. À Balma, nous sommes intervenus en octobre 2026 pour une petite moquette.",
    href: "/nettoyage-balma#local-intervention",
    label: "Consulter le détail du nettoyage de moquette à Balma",
  },
  "/nettoyage-cuir-toulouse": {
    title: "Sièges en cuir ou intérieur complet du véhicule ?",
    text: "Pour les sièges seuls, indiquez le nombre de places et montrez les zones d’usure. Si vous voulez aussi faire aspirer le coffre et nettoyer les plastiques ou les vitres, comparez les packs habitacle.",
    href: "/nettoyage-auto-a-domicile-toulouse",
    label: "Comparer les packs de nettoyage intérieur de voiture à Toulouse",
  },
};
