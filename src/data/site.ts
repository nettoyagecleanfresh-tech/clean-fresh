export const SITE_URL = "https://cleanetfresh.fr";
export const OG_IMAGE = `${SITE_URL}/realisations/photo-02.webp`;
export const GOOGLE_REVIEWS_URL = "https://www.google.com/maps?cid=13567664120853672354";

/** Nombre d'avis Google — à mettre à jour ici pour propager partout */
export const GOOGLE_REVIEW_COUNT = 146;
export const GOOGLE_REVIEW_RATING = 4.9;
export const GOOGLE_REVIEW_RATING_FR = GOOGLE_REVIEW_RATING.toLocaleString("fr-FR");

export const COMPANY = {
  name: "Clean&Fresh",
  slogan: "On redonne vie à vos intérieurs et extérieurs",
  phone: "07 67 12 75 00",
  phoneHref: "tel:+33767127500",
  email: "nettoyagecleanfresh@gmail.com",
  city: "Toulouse",
  streetAddress: "173 avenue Jean Chaubet",
  postalCode: "31500",
  region: "Haute-Garonne",
  booking: "https://cleanetfresh.fr/formules",
};

export const DISPLACEMENT_RULES = {
  freeKm: 20, // Offert jusqu'à 20 km
  baseFee: 10, // 10€ de 21 à 34 km
  extraFeePerTier: 10, // +10€ chaque tranche de 15km (ex: 35-49km = 20€)
  tierSizeKm: 15,
};

export const COMMUNES = [
  "Toulouse",
  "Colomiers",
  "Tournefeuille",
  "Blagnac",
  "Muret",
  "Cugnaux",
  "Balma",
  "Ramonville-Saint-Agne",
  "Castanet-Tolosan",
  "Plaisance-du-Touch",
  "Saint-Orens-de-Gameville",
  "L'Union",
  "Fonsorbes",
  "Villeneuve-Tolosane",
  "Portet-sur-Garonne",
  "Aucamville",
  "Castelginest",
  "Launaguet",
  "Saint-Jean",
  "Frouzins",
  "Seysses",
  "Cornebarrieu",
  "Beauzelle",
  "Aussonne",
  "Pibrac",
  "Léguevin",
  "Escalquens",
  "Labège",
  "Saint-Alban",
  "Fenouillet",
  "Quint-Fonsegrives",
  "Saint-Lys",
  "Eaunes",
  "Roques",
  "Bruguières",
  "La Salvetat-Saint-Gilles",
  "Castelmaurou",
  "Auzeville-Tolosane",
  "Pins-Justaret",
  "Gratentour",
];

export type PriceRow = { label: string; price: string; items?: string[]; note?: string; formuleId?: string };

export type FaqItem = { q: string; a: string };

export type Service = {
  slug: string;
  navLabel: string;
  h1: string;
  short: string;
  subtitle: string;
  metaTitle: string;
  metaDescription: string;
  group: "textile" | "batiment";
  detailTitle: string;
  methodTitle: string;
  relatedSlugs: string[];
  guide?: { text: string; path: string; link: string };
  booking?: boolean;
  intro: string[];
  treated: string[];
  problems: string[];
  prices?: PriceRow[];
  priceNote?: string;
  soils?: string[];
  method: string[];
  faq?: FaqItem[];
};

export const SERVICES: Service[] = [
  {
    slug: "/nettoyage-canape-toulouse",
    guide: { text: "Un canapé avec des assises en cuir demande un nettoyage manuel. Si votre canapé mélange cuir et tissu, signalez les deux matières avant de choisir la formule. Consultez le", path: "/nettoyage-cuir-toulouse", link: "nettoyage des assises en cuir" },
    navLabel: "Nettoyage de canapé en tissu",
    h1: "Nettoyage de canapé à domicile à Toulouse",
    short: "Canapés, fauteuils et chaises en tissu",
    subtitle:
      "Le fauteuil en tissu coûte 49 €, le canapé droit de 2 ou 3 places 79 €. Pour un canapé de 4 ou 5 places ou un modèle d’angle avec méridienne, comptez 99 €.",
    metaTitle: "Nettoyage canapé Toulouse : à domicile, dès 79 € | Clean&Fresh",
    metaDescription: "Faites nettoyer votre canapé en tissu à domicile à Toulouse. Un 2 ou 3 places coûte 79 €, un canapé d’angle 99 €. Choisissez votre formule et votre créneau.",
    group: "textile",
    booking: true,
    detailTitle: "Quelle formule choisir pour votre canapé en tissu ?",
    methodTitle: "Les étapes du nettoyage de votre canapé",
    relatedSlugs: ["/nettoyage-cuir-toulouse", "/nettoyage-tapis-toulouse", "/nettoyage-matelas-toulouse", "/nettoyage-moquette-toulouse", "/nettoyage-auto-a-domicile-toulouse", "/nettoyage-dappartement-ou-maison"],
    intro: [
      "Pour un canapé droit, comptez les places assises. Pour un modèle en L ou en U, choisissez la formule d’angle, même si les coussins sont séparés. Vous pouvez ajouter un fauteuil ou un lot de chaises rembourrées à la même réservation.",
      "Sur un canapé non déhoussable, nous nettoyons l’assise, le dossier et les coussins sur place après vérification du tissu. Une auréole est apparue après un premier essai de détachage ? Indiquez le produit utilisé pour que nous puissions adapter le shampouinage à la zone touchée.",
      "Choisissez le format de votre canapé, puis les options utiles : poils d'animaux, détachage intensif, traitement anti-odeur ou anti-acariens. Le prix de la formule et des suppléments est visible avant de réserver ; le règlement s'effectue en fin de prestation.",
      "Sur les tissus compatibles, l'injection-extraction associe une solution nettoyante et l'aspiration des salissures. La fibre, les couleurs et l'étiquette d'entretien sont vérifiées au préalable. La vapeur est un complément réservé aux matières qui la supportent. Un canapé en cuir reçoit un nettoyage manuel spécifique.",
      "La galerie permet notamment de comparer le résultat sur un canapé côtelé, un convertible gris et un canapé d’angle à coussins. Une tache ancienne, une décoloration ou une usure peuvent rester visibles : nous expliquons les possibilités de traitement après diagnostic, sans promettre un résultat identique sur tous les meubles.",
      "Préparez l'accès au canapé, retirez les objets et prévoyez une prise électrique accessible. Le séchage demande généralement 2 à 4 heures, parfois davantage selon le tissu et l'aération. Les créneaux disponibles à Toulouse, Blagnac, Colomiers, Balma et alentours se consultent directement en ligne."
    ],
    treated: [
      "Canapés 2, 3, 4 et 5 places",
      "Canapés d'angle, en U, modulables et convertibles",
      "Fauteuils et banquettes",
      "Chaises rembourrées et poufs",
      "Microfibre, velours, coton, lin et mélanges",
    ],
    problems: [
      "Taches incrustées et auréoles",
      "Acariens et allergènes",
      "Mauvaises odeurs persistantes",
      "Tissu terni par l'usage quotidien",
    ],
    prices: [
      { label: "Fauteuil", price: "49 €", items: ["Nettoyage assise, dossier et coussin", "Traitement courant des taches et auréoles", "Nettoyage courant des odeurs ; traitement intensif en option", "Séchage variable selon la matière et l’aération"], formuleId: "fauteuil" },
      { label: "Canapé 2/3 places", price: "79 €", items: ["Nettoyage assise, dossier et coussins", "Traitement courant des taches et auréoles", "Nettoyage courant des odeurs ; traitement intensif en option", "Séchage variable selon la matière et l’aération"], formuleId: "canape-2" },
      { label: "Canapé 4/5 places", price: "99 €", items: ["Nettoyage assise, dossier et coussins", "Traitement courant des taches et auréoles", "Nettoyage courant des odeurs ; traitement intensif en option", "Séchage variable selon la matière et l’aération"], formuleId: "canape-45" },
      { label: "Canapé textile d’angle ou en U", price: "99 €", note: "Par canapé, d’angle ou en U. Options en supplément.", items: ["Grande surface traitée en profondeur", "Traitement courant des taches et auréoles", "Nettoyage courant des odeurs ; traitement intensif en option", "Séchage variable selon la matière et l’aération"], formuleId: "canape-angle" },
      { label: "Pouf", price: "19 €", items: ["Tissu et velours compatibles après diagnostic", "Traitement courant des taches et auréoles", "Nettoyage courant des odeurs ; traitement intensif en option"], formuleId: "pouf" },
      { label: "Lot de 4 chaises rembourrées", price: "69 €", items: ["Assises et dossiers traités en profondeur", "Traitement courant des taches et auréoles", "1 h d’intervention"], formuleId: "chaise" },
      { label: "Lot de 5 chaises rembourrées", price: "79 €", items: ["Assises et dossiers traités en profondeur", "Traitement courant des taches et auréoles", "1 h d’intervention"], formuleId: "chaises-5" },
      { label: "Lot de 6 chaises rembourrées", price: "89 €", items: ["Assises et dossiers traités en profondeur", "Traitement courant des taches et auréoles", "1 h d’intervention", "Chaise supplémentaire : +15 €"], formuleId: "chaises-6" },
    ],
    priceNote:
      "Inclus : nettoyage courant de l'assise, du dossier et des coussins compatibles. Les traitements intensifs des taches anciennes, odeurs persistantes, poils et résidus organiques sont proposés en option selon l'état du support.",
    soils: [
      "Pipi de chat et de chien",
      "Transpiration",
      "Nourriture et boissons",
      "Odeur de cigarette",
      "Taches incrustées",
    ],
    method: [
      "Diagnostic du tissu et test de compatibilité avant traitement.",
      "Détachage ciblé des zones les plus marquées.",
      "Injection-extraction : la solution nettoyante est injectée dans la fibre puis aspirée avec les salissures.",
      "Extraction de l’humidité et conseils de séchage. Les odeurs incrustées peuvent nécessiter un traitement complémentaire.",
    ],
    faq: [
      { q: "Quelle formule choisir pour un canapé avec méridienne ?", a: "Pour un canapé textile d’angle ou en U, sélectionnez la formule angle/U à 99 €. Indiquez la matière du revêtement et les zones marquées. Pour un modèle droit de deux ou trois places, la formule est à 79 €." },
      { q: "Peut-on nettoyer un canapé non déhoussable à domicile ?", a: "Oui, si la matière et les consignes du fabricant le permettent. Le nettoyage porte sur les parties accessibles, sans avoir à laver les housses en machine. Envoyez une photo de l’ensemble et de l’étiquette en cas de doute sur le tissu." },
      { q: "Faut-il choisir la vapeur ou le shampouinage du canapé ?", a: "Le choix dépend du revêtement. L’injection-extraction sert à retirer la solution de nettoyage et les salissures des tissus compatibles ; la vapeur peut être un complément. Une matière fragile ou un canapé en cuir demande une autre méthode." },
      {
        "q": "Combien coûte un nettoyage de canapé à Toulouse ?",
        "a": "Le fauteuil est à 49 €, le canapé 2/3 places à 79 €, le canapé 4/5 places ou d'angle/en U à 99 €. Les options et les éventuels frais de déplacement s'ajoutent au prix affiché avant confirmation."
      },
      {
        "q": "Que comprend le nettoyage du canapé ?",
        "a": "La formule comprend le nettoyage courant de l'assise, du dossier et des coussins compatibles. Les poils d'animaux, les taches anciennes et les odeurs persistantes peuvent demander une option spécifique, choisie avant la confirmation."
      },
      {
        "q": "Combien de temps dure l'intervention et le séchage ?",
        "a": "Prévoyez environ 45 minutes à 1 h 30 selon le format et l'état. Le séchage prend généralement 2 à 4 heures, parfois davantage. Aérez la pièce et attendez que le textile soit complètement sec avant de vous asseoir."
      },
      {
        "q": "Une ancienne tache de café, de vin ou d'urine peut-elle disparaître ?",
        "a": "Un détachage ciblé peut atténuer ou retirer la tache selon sa nature, son ancienneté et les produits déjà utilisés. Certaines marques restent fixées dans la fibre. Des photos permettent d'évaluer le besoin d'un détachage intensif ou d'un traitement enzymatique."
      },
      {
        "q": "Nettoyez-vous les canapés en cuir ?",
        "a": "Oui, avec un nettoyage manuel adapté au cuir, sans injection-extraction. Le soin nourrissant et protecteur est proposé en option. Cette prestation traite les salissures, mais ne recolore pas les zones usées et ne répare pas les craquelures."
      },
      {
        "q": "Puis-je ajouter un matelas ou un tapis à ma réservation ?",
        "a": "Oui, vous pouvez ajouter plusieurs prestations à votre réservation. Vérifiez le récapitulatif, les options et la durée totale avant de choisir votre créneau."
      }
    ],
  },
  {
    slug: "/nettoyage-matelas-toulouse",
    guide: { text: "Pour un canapé convertible, mesurez le matelas déplié. Si les accoudoirs ou les coussins doivent aussi être nettoyés, ajoutez le", path: "/nettoyage-canape-toulouse", link: "nettoyage de la partie canapé" },
    navLabel: "Nettoyage de matelas",
    h1: "Nettoyage de matelas à Toulouse, les deux faces incluses",
    short: "Nettoyage de matelas",
    subtitle:
      "Nous intervenons chez vous. Mesurez la largeur du matelas pour choisir la formule, puis prévoyez quelques heures de séchage avant de refaire le lit.",
    metaTitle: "Nettoyage de matelas à Toulouse, 2 faces | Clean&Fresh",
    metaDescription: "Nettoyage de matelas à domicile à Toulouse, deux faces incluses. Matelas enfant 49 €, une place 69 €, deux places 99 €. Consultez les créneaux disponibles.",
    group: "textile",
    booking: true,
    detailTitle: "Quelle formule pour la largeur de votre matelas ?",
    methodTitle: "Notre méthode pour les matelas",
    relatedSlugs: ["/nettoyage-canape-toulouse", "/nettoyage-tapis-toulouse", "/nettoyage-moquette-toulouse", "/nettoyage-cuir-toulouse", "/nettoyage-dappartement-ou-maison", "/nettoyage-fin-de-bail-toulouse"],
    intro: [
      "Mesurez le matelas lui-même. La formule enfant couvre les largeurs inférieures à 90 cm, la formule une place va de 90 à 130 cm et la formule deux places commence à 140 cm. Si votre largeur se situe en dehors de ces formats, appelez-nous avant de réserver. Pour deux matelas indépendants sur un même sommier, mesurez chaque pièce séparément.",
      "Retirez les draps et l’alèse et laissez un passage de chaque côté du lit pour que nous puissions retourner le matelas. Signalez les auréoles et les produits déjà utilisés. Le nettoyage courant des deux faces est compris dans chaque formule.",
      "Pour un matelas jauni ou marqué par la transpiration, l’objectif est de nettoyer le textile compatible et de traiter les salissures, pas de blanchir la matière à tout prix. Une trace visible peut persister même après le nettoyage. Prévoyez le passage assez tôt et une pièce aérée pour laisser sécher les deux faces avant de remettre une alèse et les draps.",
      "La formule comprend l'injection-extraction des textiles compatibles et le traitement courant des taches et auréoles. Vous pouvez ajouter un détachage intensif, un traitement anti-odeur, anti-acariens ou enzymatique selon le besoin. Les options sélectionnées figurent dans le récapitulatif de réservation.",
      "Pour les traces d'urine ou de transpiration, précisez l'ancienneté de la tache et les produits déjà appliqués. Le traitement dépend de la fibre et de la profondeur des salissures. Les photos avant/après de matelas présentées sur cette page illustrent des résultats obtenus, sans garantir la disparition de toutes les auréoles.",
      "Un nettoyage aide à retirer les poussières et allergènes accumulés. Il ne répare pas une mousse affaissée et ne suffit pas à rendre utilisable un matelas dont l'intérieur est dégradé ou contaminé. En cas de moisissures importantes, envoyez des photos avant de réserver pour vérifier si la prestation convient.",
      "Dégagez les côtés du lit pour permettre le retournement du matelas et prévoyez une prise électrique accessible. Le séchage prend généralement 3 à 6 heures, parfois davantage selon l'épaisseur et l'aération. Réservez de préférence assez tôt pour laisser le couchage sécher complètement avant la nuit."
    ],
    treated: [
      "Matelas enfant, une place et deux places",
      "Grands formats après vérification des dimensions",
      "Matelas mousse, ressorts ou latex compatibles après diagnostic",
      "Sommiers tapissiers et têtes de lit sur demande distincte"
    ],
    problems: [
      "Poussières et allergènes accumulés",
      "Auréoles de transpiration et d'urine",
      "Taches du quotidien",
      "Odeurs selon leur origine et la profondeur des salissures"
    ],
    prices: [
      { label: "Matelas enfant (< 90 cm)", price: "49 €", note: "Deux faces incluses", items: ["Nettoyage des deux faces inclus", "Séchage généralement dans la journée", "Traitement courant des taches et auréoles", "Option anti-odeur disponible"], formuleId: "matelas-enfant" },
      { label: "Matelas 1 place", price: "69 €", note: "Deux faces incluses", items: ["Nettoyage des deux faces inclus", "Réutilisation après séchage complet", "Traitement courant des taches et auréoles", "Nettoyage courant des odeurs ; traitement intensif en option"], formuleId: "matelas-1" },
      { label: "Matelas 2 places", price: "99 €", note: "Deux faces incluses", items: ["Nettoyage des deux faces inclus", "Réutilisation après séchage complet", "Traitement courant des taches et auréoles", "Nettoyage courant des odeurs ; traitement intensif en option"], formuleId: "matelas-2" },
    ],
    priceNote: "Tarifs applicables aux formats indiqués et à un état standard. Format hors catégorie ou état exceptionnel : estimation préalable sur photos.",
    soils: [
      "Urine",
      "Transpiration",
      "Sang",
      "Taches de boissons",
      "Odeurs de renfermé"
    ],
    method: [
      "Vérification de la matière et de l'état du matelas, puis aspiration des salissures de surface.",
      "Traitement courant des taches ; application des options choisies sur les textiles compatibles.",
      "Injection-extraction des deux faces avec maîtrise de l'humidité.",
      "Extraction finale, contrôle du résultat et conseils de séchage avant réutilisation."
    ],
    faq: [
      { q: "Que faut-il prévoir pour sécher un matelas nettoyé sur ses deux faces ?", a: "Prévoyez une pièce ventilée et attendez que les deux faces soient sèches avant de remettre l’alèse et les draps. Signalez les auréoles ou odeurs dès la réservation pour permettre une évaluation du tissu." },
      { q: "Peut-on nettoyer un matelas jauni par la transpiration ?", a: "Les auréoles peuvent être atténuées par un traitement adapté après diagnostic. Le résultat dépend de l’ancienneté des traces, du tissu et des produits déjà utilisés. Le nettoyage ne garantit pas le retour à une couleur blanche uniforme." },
      { q: "Nettoyez-vous un matelas de canapé convertible ?", a: "La possibilité dépend de son format, de son épaisseur et de son accessibilité. Indiquez qu’il s’agit d’un convertible et transmettez une photo avant de choisir une formule. Le nettoyage de l’assise du canapé est une prestation distincte." },
      {
        "q": "Quel est le prix d'un nettoyage de matelas à Toulouse ?",
        "a": "Le matelas enfant de moins de 90 cm est à 49 €, le matelas 1 place à 69 € et le matelas 2 places à 99 €. Les deux faces sont incluses. Les options et éventuels frais de déplacement sont précisés avant confirmation."
      },
      {
        "q": "Les deux faces du matelas sont-elles comprises ?",
        "a": "Oui, le nettoyage des deux faces est inclus pour chaque format. Dégagez l'accès autour du lit ; signalez un matelas très lourd ou difficile à retourner afin de préparer l'intervention."
      },
      {
        "q": "Quel traitement choisir pour une tache d'urine ?",
        "a": "Un traitement enzymatique peut être ajouté après vérification de la matière. Il complète le nettoyage pour les résidus organiques ; un détachage intensif peut aussi être utile. Une auréole ancienne peut subsister malgré le traitement."
      },
      {
        "q": "Quand puis-je dormir à nouveau sur mon matelas ?",
        "a": "Attendez le séchage complet, généralement 3 à 6 heures et parfois davantage selon la matière, l'épaisseur et la ventilation. Privilégiez un créneau en matinée si vous souhaitez réutiliser le lit le soir."
      },
      {
        "q": "Le traitement anti-acariens est-il compris ?",
        "a": "Le nettoyage courant est inclus ; le traitement complémentaire anti-acariens est une option. Il est appliqué uniquement sur les matières compatibles. Le nettoyage du matelas ne remplace pas les conseils de votre professionnel de santé."
      },
      {
        "q": "Faut-il enlever les draps et protéger le sommier ?",
        "a": "Retirez les draps, alèses, oreillers et objets autour du lit avant l'arrivée. Le technicien vérifie l'installation pour travailler sur les deux faces. Le nettoyage du sommier ou de la tête de lit doit être demandé séparément."
      }
    ],
  },
  {
    slug: "/nettoyage-tapis-toulouse",
    guide: { text: "Votre sol est recouvert d’un seul revêtement fixé dans toute la pièce ? Dans ce cas, mesurez la surface et consultez les", path: "/nettoyage-moquette-toulouse", link: "tarifs du nettoyage de moquette" },
    navLabel: "Nettoyage de tapis",
    h1: "Nettoyage de tapis à domicile à Toulouse",
    short: "Nettoyage de tapis à domicile",
    subtitle: `Un tapis coûte 49 €, deux tapis 79 € et trois tapis 99 €, jusqu’à 4 m² par pièce. Le déplacement est offert jusqu’à ${DISPLACEMENT_RULES.freeKm} km. Au-delà, les frais dépendent de votre adresse.`,
    metaTitle: "Nettoyage de tapis à Toulouse dès 49 € | Clean&Fresh",
    metaDescription: `Nettoyage de tapis à domicile à Toulouse dès 49 € pour un tapis standard jusqu’à 4 m². Déplacement offert jusqu’à ${DISPLACEMENT_RULES.freeKm} km. Grand format sur devis.`,
    group: "textile",
    booking: true,
    detailTitle: "Comment mesurer votre tapis avant de réserver ?",
    methodTitle: "Les étapes du nettoyage de vos tapis",
    relatedSlugs: ["/nettoyage-moquette-toulouse", "/nettoyage-canape-toulouse", "/nettoyage-matelas-toulouse", "/nettoyage-cuir-toulouse", "/nettoyage-dappartement-ou-maison", "/nettoyage-fin-de-bail-toulouse"],
    intro: [
      "Multipliez la longueur par la largeur de chaque tapis. Un tapis de salon de 1,60 m sur 2,30 m couvre 3,68 m² et entre dans la formule à 49 € si sa fibre est compatible. Pour un tapis de 2 m sur 3 m, envoyez les dimensions et une photo avant de réserver. Chaque tapis du lot doit respecter la limite de 4 m².",
      "Pour un lot professionnel, indiquez les dimensions de chaque tapis et l’heure à laquelle la salle doit rouvrir. À Montaudran, nous avons nettoyé six tapis du Théâtre du Capitole, soit 41,5 m² au total. La galerie montre les tapis rouges avant notre passage et le résultat sur l’un d’eux.",
      "Un tapis amovible se distingue d’une moquette fixée au sol : son envers, ses franges et le sol situé dessous doivent être examinés. Pour un tapis à poils longs, signalez l’épaisseur et les zones tassées. Les formules par quantité concernent des tapis standards ; un tapis ancien, fragile ou de grande valeur nécessite une évaluation avant toute réservation.",
      "Le nettoyage courant traite les poussières et les salissures du tapis. Le détachage intensif, le traitement anti-odeur ou anti-acariens et le nettoyage recto-verso sont proposés en option selon la compatibilité. Les grands formats et les fibres délicates demandent une estimation sur photos.",
      "L'injection-extraction est utilisée sur les tapis qui la supportent : une solution nettoyante est appliquée puis aspirée avec les salissures. La laine, la viscose, la soie ou un tapis artisanal exigent une attention particulière. Nous ne confirmons pas une méthode uniquement à partir de l'apparence du tapis.",
      "Pour les traces de café, de nourriture ou d'urine d'animaux, indiquez leur origine et les produits déjà utilisés. Une odeur présente dans l'envers ou le sol peut nécessiter un traitement complémentaire ; une décoloration ou une fibre usée ne disparaît pas avec le nettoyage.",
      "Dégagez le tapis avant notre arrivée et prévoyez un espace ventilé pour le séchage, dont la durée dépend de l'épaisseur et de la matière. Vous pouvez ajouter un canapé ou un matelas à votre réservation. Pour une moquette fixée au sol, choisissez la prestation dédiée au nettoyage de moquette."
    ],
    treated: [
      "Tapis synthétiques et fibres compatibles après diagnostic",
      "Tapis de salon, descentes de lit et tapis d'entrée",
      "Formats standards jusqu'à 4 m² par tapis",
      "Grands formats, laine et fibres délicates sur estimation"
    ],
    problems: [
      "Taches alimentaires et boissons",
      "Fibres tassées et ternies",
      "Acariens et poussière incrustée",
      "Odeurs d'animaux",
    ],
    prices: [
      { label: "1 tapis", price: "49 €", items: ["Nettoyage en profondeur par injection-extraction", "Fibres et couleurs ravivées", "Traitement courant des taches et auréoles", "Nettoyage courant des odeurs ; traitement intensif en option"], formuleId: "tapis-1" },
      { label: "2 tapis", price: "79 €", items: ["Nettoyage en profondeur par injection-extraction", "Fibres et couleurs ravivées", "Traitement courant des taches et auréoles", "Nettoyage courant des odeurs ; traitement intensif en option"], formuleId: "tapis-2" },
      { label: "3 tapis", price: "99 €", items: ["Nettoyage en profondeur par injection-extraction", "Fibres et couleurs ravivées", "Traitement courant des taches et auréoles", "Nettoyage courant des odeurs ; traitement intensif en option"], formuleId: "tapis-3" },
    ],
    priceNote: "Les formules couvrent respectivement 1, 2 ou 3 tapis, jusqu'à 4 m² chacun. Grand format, fibre délicate ou état exceptionnel : estimation préalable sur photos.",
    soils: ["Pipi d'animaux", "Café et vin", "Nourriture", "Boue et terre", "Tabac"],
    method: [
      "Identification de la fibre, vérification des couleurs et de l'envers, puis dépoussiérage.",
      "Traitement des taches et application des options retenues selon la matière.",
      "Injection-extraction ou méthode adaptée sur les supports compatibles.",
      "Extraction de l'humidité, finition et conseils pour un séchage complet."
    ],
    faq: [
      { q: "Comment faire nettoyer plusieurs tapis dans un établissement ?", a: "Pour un hôtel, un restaurant ou une salle de spectacle, indiquez le nombre de tapis, leurs dimensions et les heures où la zone peut rester libre pour sécher. À Toulouse, Clean&Fresh est intervenu sur six tapis du Théâtre du Capitole. Les lots professionnels sont évalués selon les fibres et les contraintes d’accès." },
      { q: "Nettoyez-vous les tapis à poils longs ?", a: "La faisabilité dépend de la fibre, de la densité et de l’envers. Un tapis épais retient davantage l’humidité et peut demander un séchage plus long. Une photo et l’étiquette permettent de vérifier si la formule standard convient." },
      { q: "Quelle prestation choisir pour une moquette fixée au sol ?", a: "Choisissez le nettoyage de moquette, tarifé selon la surface accessible. Les formules 1, 2 ou 3 tapis concernent des tapis amovibles jusqu’à 4 m² chacun ; elles ne correspondent pas au nettoyage d’une pièce entièrement moquettée." },
      {
        "q": "Combien coûte un nettoyage de tapis à Toulouse ?",
        "a": "La formule 1 tapis est à 49 €, 2 tapis à 79 € et 3 tapis à 99 €, jusqu'à 4 m² chacun. Les grands formats, les fibres délicates et les états exceptionnels nécessitent une estimation préalable. Les options sont en supplément."
      },
      {
        "q": "Pouvez-vous nettoyer un tapis en laine, en viscose ou en soie ?",
        "a": "Envoyez une photo du tapis et, si possible, de son étiquette. Nous vérifions la matière, les couleurs et l'envers. Certaines fibres ou finitions ne conviennent pas à l'injection-extraction ni au nettoyage à domicile."
      },
      {
        "q": "Le nettoyage des deux faces est-il inclus ?",
        "a": "Le nettoyage recto-verso est une option à 25 €, lorsque la matière et l'envers du tapis le permettent. Il est distinct de la formule courante et doit être sélectionné ou confirmé avant l'intervention."
      },
      {
        "q": "Comment traiter une odeur d'urine sur un tapis ?",
        "a": "Précisez la zone concernée et les produits déjà utilisés. Un traitement anti-odeur ou enzymatique peut compléter le nettoyage selon le diagnostic. Une contamination de l'envers ou du sol peut empêcher la disparition complète de l'odeur."
      },
      {
        "q": "Combien de temps dure le nettoyage et le séchage ?",
        "a": "Le temps d'intervention dépend du nombre, du format et de l'état des tapis. Le séchage demande généralement plusieurs heures et varie selon la fibre, l'épaisseur et l'aération. Attendez qu'il soit complet avant de replacer du mobilier."
      },
      {
        "q": "Faut-il vous déposer le tapis ?",
        "a": "Non, la prestation est réalisée à votre adresse à Toulouse ou dans l'agglomération. Dégagez le tapis, prévoyez une prise électrique accessible et signalez un sol fragile pour préparer l'installation."
      }
    ],
  },
  {
    slug: "/nettoyage-auto-a-domicile-toulouse",
    guide: { text: "Si votre demande concerne uniquement des sièges en cuir, indiquez leur état et le nombre de places. Vous trouverez aussi le détail du", path: "/nettoyage-cuir-toulouse", link: "nettoyage des sièges en cuir" },
    navLabel: "Nettoyage intérieur de voiture",
    h1: "Nettoyage intérieur de voiture à domicile à Toulouse",
    short: "Nettoyage intérieur de voiture",
    subtitle:
      "Chez vous ou sur votre lieu de travail, choisissez les sièges seuls à 59 € ou un pack habitacle de 69 à 129 € selon les surfaces à nettoyer.",
    metaTitle: "Nettoyage auto à domicile à Toulouse | Intérieur de voiture",
    metaDescription: "Nettoyage intérieur de voiture à domicile à Toulouse. Sièges seuls 59 €, habitacle dès 69 €, sièges et vitres avec le pack Argent à 99 €. Réservation en ligne.",
    group: "textile",
    booking: true,
    detailTitle: "Sièges seuls ou habitacle complet, quelle formule choisir ?",
    methodTitle: "Les étapes du nettoyage de l’habitacle",
    relatedSlugs: ["/nettoyage-cuir-toulouse", "/nettoyage-canape-toulouse", "/nettoyage-tapis-toulouse", "/nettoyage-matelas-toulouse", "/nettoyage-moquette-toulouse", "/nettoyage-dappartement-ou-maison"],
    intro: [
      "Le pack Bronze (1 h) comprend l’aspiration de l’habitacle et du coffre et le dégraissage des plastiques. Argent (1 h 30) ajoute le nettoyage des sièges et des vitres intérieures. Choisissez Or (2 h) si vous souhaitez aussi shampouiner les moquettes de l’habitacle et du coffre ainsi que les tapis. Ces durées sont hors séchage.",
      "Pour une tache sur la banquette sans besoin de nettoyer le reste de la voiture, la formule sièges seuls couvre tous les sièges. Nous adaptons la méthode au revêtement de chacun. Pour un intérieur très chargé en poils ou imprégné de tabac, précisez les zones concernées avant de choisir vos options.",
      "Nous intervenons aussi dans l’agglomération toulousaine. Nous avons notamment nettoyé un intérieur de voiture à Colomiers en septembre 2026 et un autre à Tournefeuille en octobre 2026.",
      "Les sièges en tissu compatibles sont traités par injection-extraction. Le cuir bénéficie d'un nettoyage manuel adapté, avec un soin nourrissant proposé en option. La formule de nettoyage des sièges ne comprend pas de réparation des coutures, de recoloration ni de restauration des revêtements usés.",
      "Avant une vente, après des trajets avec des animaux ou pour entretenir l'habitacle, choisissez le pack selon les zones à nettoyer. Une odeur de tabac ou d'urine peut avoir plusieurs sources : le traitement complète le nettoyage des surfaces accessibles et son efficacité dépend de l'état des matériaux.",
      "Avant notre arrivée, videz entièrement l’habitacle et le coffre de vos effets personnels. Une prise électrique à 60 m maximum du véhicule est indispensable. Signalez un SUV, un utilitaire ou un état particulièrement encrassé pour une estimation adaptée. Après un shampouinage, laissez les textiles sécher complètement avant utilisation."
    ],
    treated: [
      "Habitacle et coffre : aspiration selon le pack",
      "Sièges textiles ou cuir avec méthode adaptée",
      "Plastiques, tableau de bord et contre-portes",
      "Vitres, moquettes, tapis et contours selon la formule",
      "Véhicules particuliers ; SUV, utilitaires et flottes sur estimation"
    ],
    problems: [
      "Taches de nourriture et boissons",
      "Odeurs de tabac et d'animaux",
      "Poils d'animaux incrustés",
      "Poussière et sable dans les moquettes",
    ],
    prices: [
      { label: "🥉 Pack Bronze", price: "69 €", items: ["Aspiration complète de l'habitacle", "Aspiration complète du coffre", "Nettoyage et dégraissage de tous les plastiques", "Plastiques du coffre compris"], formuleId: "bronze" },
      { label: "🥈 Pack Argent", price: "99 €", items: ["Tout le Pack Bronze inclus", "Nettoyage de tous les sièges", "Injection-extraction sur tissu compatible, nettoyage manuel sur cuir", "Nettoyage des vitres intérieures"], formuleId: "argent" },
      { label: "🥇 Pack Or", price: "129 €", items: ["Tout le Pack Argent inclus", "Shampouinage de toute la moquette de l'habitacle et du coffre", "Shampouinage des tapis", "Contours et bas de portes et contour de coffre"], formuleId: "or" },
      { label: "Nettoyage des sièges seuls", price: "59 €", items: ["Tous les sièges du véhicule", "Shampouinage des textiles compatibles", "Nettoyage manuel des sièges en cuir", "Traitement courant des taches et auréoles"], formuleId: "siege" },
    ],
    priceNote: "Tarifs applicables aux véhicules particuliers en état standard. SUV, utilitaire, volume important ou état exceptionnel : estimation préalable sur photos.",
    soils: ["Nourriture et boissons", "Tabac", "Poils d'animaux", "Transpiration", "Boue"],
    method: [
      "Vérification du véhicule, du revêtement et des zones comprises dans le pack choisi.",
      "Aspiration de l'habitacle et du coffre, puis nettoyage des plastiques selon la formule.",
      "Nettoyage des sièges, vitres, moquettes et tapis prévus au récapitulatif ; options selon le besoin.",
      "Contrôle avec vous et conseils de séchage pour les textiles nettoyés."
    ],
    faq: [
      { q: "Quel pack réserver pour nettoyer les sièges et la moquette de ma voiture ?", a: "Le pack Argent ajoute le nettoyage des sièges et des vitres aux prestations du Bronze. Si les tapis et la moquette du plancher sont également à traiter, sélectionnez le pack Or. Précisez si les sièges sont en cuir." },
      { q: "Quel créneau choisir pour un nettoyage de voiture à Toulouse en hiver ?", a: "Privilégiez le matin ou le début d’après-midi afin de terminer en plein jour. Après 18 h, l’obscurité complique le nettoyage. Consultez les prévisions de pluie sur cette page et vérifiez-les la veille du rendez-vous." },
      { q: "Le lavage extérieur de la voiture est-il compris ?", a: "Les packs présentés ici concernent le nettoyage intérieur. Ils ne comprennent pas un lavage de carrosserie, un polissage ou une rénovation de peinture. Le récapitulatif décrit les zones de l’habitacle prises en charge." },
      { q: "Quelle formule choisir avant de vendre ma voiture ?", a: "Argent convient si vous souhaitez ajouter les sièges et les vitres à l’aspiration et aux plastiques. Or comprend aussi les moquettes, tapis et contours prévus dans la formule. Les poils ou odeurs persistantes peuvent nécessiter une option ; le choix dépend de l’état du véhicule." },
      {
        "q": "Que comprend le Pack Bronze à 69 € ?",
        "a": "Il comprend l'aspiration complète de l'habitacle et du coffre ainsi que le nettoyage et le dégraissage des plastiques, coffre compris. Le nettoyage des sièges et des vitres ne fait pas partie de ce pack de base."
      },
      {
        "q": "Quelle différence entre les Packs Argent et Or ?",
        "a": "Le Pack Argent à 99 € ajoute au Bronze le nettoyage de tous les sièges avec une méthode adaptée et les vitres. Le Pack Or à 129 € ajoute les moquettes de l'habitacle et du coffre, les tapis, les contours et bas de portes et le contour de coffre."
      },
      {
        "q": "Nettoyez-vous les sièges en cuir ou en Alcantara ?",
        "a": "La méthode dépend du revêtement et de son état. Le cuir est nettoyé manuellement ; les textiles et l'Alcantara sont traités après vérification de leur compatibilité. Le soin nourrissant du cuir est une option distincte."
      },
      {
        "q": "Que faut-il prévoir pour un nettoyage auto à domicile ?",
        "a": "Prévoyez un stationnement autorisé, assez de place pour ouvrir les portes et une prise électrique à 60 m maximum du véhicule. Avant notre arrivée, retirez tous vos effets personnels de l’habitacle et du coffre."
      },
      {
        "q": "Le traitement anti-odeur enlève-t-il toujours le tabac ou les odeurs d'animaux ?",
        "a": "Il aide à réduire les odeurs présentes sur les surfaces traitées. Le résultat dépend de leur origine et de leur profondeur : une source non accessible ou un matériau fortement imprégné peut conserver une odeur. Le traitement adapté est confirmé selon le diagnostic."
      },
      {
        "q": "Combien de temps dure le nettoyage de la voiture ?",
        "a": "Les durées indicatives sont de 1 h pour Bronze, 1 h 30 pour Argent et 2 h pour Or, hors besoins particuliers. Si des textiles sont shampouinés, prévoyez ensuite leur séchage complet ; le délai varie avec la matière et la ventilation."
      },
      {
        "q": "Les utilitaires et les flottes peuvent-ils être nettoyés ?",
        "a": "Oui, sur estimation selon le volume, l'état et le nombre de véhicules. Envoyez des photos et les informations utiles pour recevoir un devis et organiser les passages."
      }
    ],
  },
  {
    slug: "/nettoyage-de-vitres-toulouse",
    guide: { text: "Avant une remise de clés, le lavage des vitres peut être chiffré avec la cuisine, les sanitaires et les sols dans un", path: "/nettoyage-fin-de-bail-toulouse", link: "devis de nettoyage de fin de bail" },
    navLabel: "Nettoyage de vitres Toulouse",
    h1: "Nettoyage de vitres à Toulouse",
    short: "Lavage de vitres et de vitrines",
    subtitle: "Fenêtres d’appartement, baies vitrées ou vitrine de magasin : indiquez le nombre de vitrages et les faces accessibles. Rails et encadrements peuvent être inclus au devis.",
    metaTitle: "Nettoyage de vitres à Toulouse | Fenêtres et vitrines",
    metaDescription: "Un laveur de vitres à Toulouse pour vos fenêtres, baies vitrées et vitrines. Précisez les faces, rails et encadrements à nettoyer. Devis gratuit sous 24 h.",
    group: "batiment",
    detailTitle: "Quelles faces de vos fenêtres ou de votre vitrine faut-il laver ?",
    methodTitle: "Notre méthode de lavage des vitres",
    relatedSlugs: ["/nettoyage-dappartement-ou-maison", "/nettoyage-fin-de-bail-toulouse", "/nettoyage-de-fin-de-chantier-toulouse", "/nettoyage-terrasse-toulouse", "/nettoyage-moquette-toulouse"],
    intro: [
      "Pour une baie coulissante, indiquez si le lavage porte sur la face intérieure, la face extérieure ou les deux. Si de la poussière s’est accumulée dans les rails, signalez-la sur la photo : le devis peut inclure les rails, les contours et les rebords avec le verre.",
      "Pour une vitrine de commerce à Toulouse, précisez les horaires d’ouverture et les jours de passage possibles. Nous pouvons chiffrer un lavage ponctuel ou un entretien régulier. Pour une fenêtre en étage, une vue d’ensemble permet de vérifier l’accès extérieur avant de fixer le rendez-vous.",
      "Le devis précise les faces à traiter ainsi que les encadrements, rails et rebords inclus. Pour une petite demande, quelques photos d'ensemble et l'adresse suffisent pour commencer l'estimation ; nous vous indiquons si une précision supplémentaire est nécessaire.",
      "Traces de doigts, poussières et dépôts courants sont traités par lavage et essuyage adaptés au vitrage. Les traces de calcaire anciennes, résidus d'adhésif ou salissures de fin de travaux demandent un diagnostic, car un verre rayé ou altéré ne se répare pas par un nettoyage.",
      "Une intervention ponctuelle peut préparer un état des lieux ou remettre une vitrine au propre. Pour un entretien régulier, la fréquence et les horaires sont définis selon votre activité. Les accès et la hauteur sont vérifiés avant confirmation ; les travaux à plus de 3 mètres ne sont pas proposés.",
      "Nous intervenons à Toulouse et dans les communes voisines, notamment Blagnac, Colomiers, Balma et Ramonville. Dégagez l'accès aux fenêtres et signalez les vitrages difficiles à atteindre lors de votre demande de devis."
    ],
    treated: [
      "Fenêtres, baies vitrées et vérandas",
      "Vitrines de commerces et devantures",
      "Cloisons et vitrages de bureaux",
      "Encadrements, rails et rebords",
    ],
    problems: [
      "Traces de pluie et calcaire",
      "Pollution et poussière urbaine",
      "Traces de doigts sur les vitrines",
      "Résidus de travaux",
    ],
    priceNote: "Indiquez le nombre de fenêtres, baies ou vitrines, les faces à nettoyer et l’accès extérieur. Précisez si vous souhaitez aussi les rails et les encadrements.",
    method: [
      "Repérage des vitrages, de la hauteur et des faces accessibles.",
      "Lavage avec du matériel adapté à la nature et à l'état du verre.",
      "Traitement des encadrements, rails et rebords prévus au devis.",
      "Essuyage des finitions et contrôle des traces résiduelles."
    ],
    faq: [
      { q: "Que montrer sur les photos pour un devis de lavage de fenêtres ?", a: "Une vue d’ensemble permet de compter les ouvrants et les baies fixes. Précisez les faces accessibles, la hauteur, les rails à traiter et la présence éventuelle d’une véranda ou d’une vitrine." },
      { q: "Nettoyez-vous les baies vitrées d’un appartement occupé ?", a: "Oui, si les faces concernées sont accessibles. Dégagez les abords et signalez les meubles, stores ou objets fragiles. Quelques photos d’ensemble permettent de préciser le périmètre sans demander systématiquement les dimensions de chaque fenêtre." },
      { q: "Les traces entre les deux parois d’un double vitrage peuvent-elles partir ?", a: "Non, un lavage traite les faces accessibles du vitrage. Une buée ou des marques situées à l’intérieur du double vitrage relèvent d’un problème distinct à faire examiner par un professionnel de la menuiserie ou du vitrage." },
      {
        "q": "Quel est le tarif d'un nettoyage de vitres à Toulouse ?",
        "a": "Le devis dépend des vitrages, du nombre de faces à nettoyer, de l'accès et de l'état initial. Envoyez quelques photos et l'adresse pour une première estimation gratuite sous 24 h."
      },
      {
        "q": "Les rails et encadrements sont-ils compris ?",
        "a": "Ils peuvent être inclus avec les rebords et menuiseries. Le devis détaille le périmètre pour distinguer un lavage des vitres seules d'un nettoyage complet des fenêtres."
      },
      {
        "q": "Nettoyez-vous les faces intérieures et extérieures ?",
        "a": "Oui lorsque les deux faces sont accessibles dans de bonnes conditions. Précisez les accès particuliers et la hauteur ; les travaux à plus de 3 mètres ne sont pas proposés."
      },
      {
        "q": "Peut-on enlever des traces de calcaire ou de peinture ?",
        "a": "Un traitement adapté peut être étudié après examen. Certaines marques sont liées à une altération ou à des rayures du verre ; elles ne disparaissent pas avec un lavage. Les résidus de chantier sont à signaler avant l'estimation."
      },
      {
        "q": "Peut-on prévoir un passage régulier pour une vitrine ?",
        "a": "Oui, nous pouvons établir un devis pour un passage ponctuel ou régulier à Toulouse et dans l'agglomération, avec des horaires convenus selon l'ouverture du commerce."
      }
    ],
  },
  {
    slug: "/nettoyage-terrasse-toulouse",
    guide: { text: "Pour une terrasse attenante à une véranda, indiquez sa surface au sol. Si les baies vitrées sont aussi à nettoyer, consultez notre prestation de", path: "/nettoyage-de-vitres-toulouse", link: "nettoyage des vitres à Toulouse" },
    navLabel: "Nettoyage terrasse Toulouse",
    h1: "Nettoyage de terrasse à Toulouse",
    short: "Nettoyage de terrasses et de dalles",
    subtitle: "Dépôts verts sur les dalles, terre dans les joints ou traces sur le bois : envoyez une photo du sol et sa surface. Nous adaptons le nettoyage au matériau.",
    metaTitle: "Nettoyage de terrasse à Toulouse | Dalles, bois et pavés",
    metaDescription: "Faites nettoyer votre terrasse à Toulouse : dalles noircies, pavés, bois ou carrelage extérieur. Pression adaptée aux joints et au support. Devis sur photos.",
    group: "batiment",
    detailTitle: "Comment nettoyons-nous les dalles, les pavés et le bois ?",
    methodTitle: "Préparation et nettoyage de la terrasse",
    relatedSlugs: ["/nettoyage-de-vitres-toulouse", "/nettoyage-dappartement-ou-maison", "/nettoyage-de-fin-de-chantier-toulouse", "/nettoyage-fin-de-bail-toulouse"],
    intro: [
      "Sur une terrasse dallée, nous repérons les dépôts verts dans les zones à l’ombre et la terre accumulée entre les dalles. Avant de choisir la pression, nous vérifions la tenue des joints. Sur le bois ou le composite, nous examinons les lames et leur finition pour éviter de les marquer.",
      "Pour une maison avec une terrasse et une allée à nettoyer, indiquez la surface et le matériau de chacune. Une photo prise depuis l’accès montre la pente et l’endroit où les eaux de lavage pourront s’évacuer. Ces détails permettent de chiffrer chaque zone.",
      "Le devis tient compte de la surface, de l'état des joints et de l'évacuation des eaux de lavage. Dalles, béton, carrelage, bois ou composite ne se nettoient pas tous avec la même pression ni les mêmes produits.",
      "Avant l'intervention, nous vérifions le support et choisissons une méthode appropriée. Une pression excessive peut marquer le bois, fragiliser les joints ou altérer une surface : le nettoyage haute pression n'est donc pas systématique.",
      "Un traitement complémentaire anti-mousse ou hydrofuge peut être étudié selon le matériau et sera précisé dans le devis. Sa durée d'action dépend de l'exposition, de l'humidité et de l'entretien ; le nettoyage ne répare pas les dalles fissurées ni les joints abîmés.",
      "Envoyez des photos d'ensemble et des zones les plus marquées pour une estimation à Toulouse, Muret, Cugnaux, Tournefeuille ou alentours. Dégagez le mobilier et signalez les plantations, prises ou équipements à protéger."
    ],
    treated: [
      "Dalles et pavés",
      "Béton et béton désactivé",
      "Carrelage extérieur et grès cérame",
      "Terrasses bois et composite",
      "Allées, cours et abords de piscine",
    ],
    problems: [
      "Mousses, lichens et algues vertes",
      "Noircissement et sol glissant",
      "Traces de terre et de végétaux",
      "Salissures incrustées dans les joints",
    ],
    priceNote: "Pour chiffrer votre terrasse, indiquez sa surface approximative et son revêtement (bois, pierre ou carrelage).",
    method: [
      "Diagnostic du revêtement, des joints, des accès et de l'évacuation des eaux.",
      "Protection des abords et préparation des zones à nettoyer.",
      "Nettoyage avec une méthode et une pression adaptées au support.",
      "Rinçage ou finition selon la méthode, puis contrôle du résultat."
    ],
    faq: [
      { q: "Peut-on nettoyer une terrasse en bois sans l’abîmer ?", a: "La méthode dépend de l’essence, de la finition et de l’état des lames. Une haute pression mal adaptée peut marquer le bois : le support est examiné avant de confirmer la prestation. Le nettoyage ne remplace pas un ponçage ou une remise en état des lames." },
      { q: "Que faut-il préciser pour le nettoyage d’une allée ou d’une cour ?", a: "Indiquez la surface approximative, le matériau, les accès et l’endroit où les eaux de lavage peuvent s’écouler. Ajoutez une vue d’ensemble et une photo des zones les plus encrassées." },
      {
        "q": "Combien coûte le nettoyage d'une terrasse à Toulouse ?",
        "a": "Le tarif est établi sur devis selon la surface, le matériau, l'état, l'accès et les traitements éventuels. Des photos d'ensemble permettent de préparer une estimation gratuite sous 24 h."
      },
      {
        "q": "Utilisez-vous toujours un nettoyeur haute pression ?",
        "a": "Non. La pression et la méthode sont choisies après diagnostic. Le bois, les joints fragiles, certains carrelages et les surfaces dégradées nécessitent des précautions particulières ou une autre méthode."
      },
      {
        "q": "Le traitement anti-mousse est-il compris ?",
        "a": "Il est inclus uniquement lorsqu'il figure au devis. Son choix dépend du revêtement et des dépôts observés ; les conditions d'application et d'entretien sont précisées avant intervention."
      },
      {
        "q": "Le nettoyage répare-t-il les joints ou le bois grisé ?",
        "a": "Le nettoyage retire les salissures compatibles avec la méthode retenue. Il ne refait pas les joints, ne répare pas les fissures et ne constitue pas une rénovation du bois. Les éventuelles limites sont expliquées après examen."
      },
      {
        "q": "Comment préparer la terrasse avant votre venue ?",
        "a": "Retirez le mobilier et les objets, puis indiquez les surfaces ou équipements fragiles. La possibilité d'évacuer les eaux de lavage est vérifiée avant confirmation."
      }
    ],
  },
  {
    slug: "/nettoyage-dappartement-ou-maison",
    guide: { text: "Vous quittez le logement et avez déjà une date pour rendre les clés ? Consultez le détail du", path: "/nettoyage-fin-de-bail-toulouse", link: "nettoyage avant état des lieux de sortie" },
    navLabel: "Nettoyage d'appartement ou maison Toulouse",
    h1: "Nettoyage d'appartement ou de maison à Toulouse",
    short: "Grand nettoyage d’appartement et de maison",
    subtitle:
      "Grand ménage dans un logement occupé, préparation avant emménagement ou entretien régulier : choisissez les pièces à nettoyer. Nous établissons votre devis sur photos.",
    metaTitle: "Grand ménage à Toulouse – Nettoyage d’appartement et de maison",
    metaDescription: "Grand ménage d’appartement ou de maison à Toulouse, avant d’emménager ou dans un logement occupé. Cuisine, salle de bains et sols sur devis sous 24 h.",
    group: "batiment",
    detailTitle: "Un grand ménage défini pièce par pièce",
    methodTitle: "Notre organisation du nettoyage de logement",
    relatedSlugs: ["/nettoyage-fin-de-bail-toulouse", "/nettoyage-de-fin-de-chantier-toulouse", "/nettoyage-de-vitres-toulouse", "/nettoyage-canape-toulouse", "/nettoyage-matelas-toulouse", "/nettoyage-extreme-toulouse"],
    intro: [
      "Dans un appartement meublé, vous pouvez concentrer le grand ménage sur les pièces qui en ont besoin : dégraisser la cuisine, détartrer la douche ou reprendre les sols. Mentionnez les appareils et les placards à nettoyer à l’intérieur pour les faire figurer au devis.",
      "Dans une maison vide avant emménagement, le passage peut se prévoir avant l’arrivée des cartons, quand les plinthes, les placards et les menuiseries sont accessibles. Pour un entretien régulier, indiquez plutôt les pièces à reprendre à chaque visite et la fréquence souhaitée.",
      "Le devis détaille les zones à nettoyer : sols, surfaces accessibles, cuisine, salle de bain, WC, vitres et intérieur des placards selon le besoin. Les équipements à dégraisser ou détartrer sont précisés pour connaître exactement les prestations comprises.",
      "Le nettoyage de murs et plafonds est proposé uniquement en option après vérification de la compatibilité du revêtement. Canapés, matelas, tapis et moquettes nécessitent une prestation textile distincte, que vous pouvez ajouter à votre demande.",
      "Un logement peut rester meublé si les zones à traiter sont accessibles. Pour une remise en état plus complète, retirez les objets fragiles et videz les placards ou appareils dont vous souhaitez faire nettoyer l'intérieur. Gardez l’électricité en service jusqu’à notre passage.",
      "Nous établissons des devis à Toulouse et dans les communes voisines pour les particuliers comme pour des bureaux et locaux professionnels compatibles. Indiquez l'adresse, la surface approximative, la date souhaitée et joignez quelques photos pour recevoir une proposition claire."
    ],
    treated: [
      "Cuisine : surfaces, évier, placards et appareils prévus au devis",
      "Salle de bain et WC : nettoyage et détartrage adaptés",
      "Sols, plinthes, portes et interrupteurs accessibles",
      "Vitres et menuiseries selon le périmètre retenu",
      "Bureaux et locaux professionnels compatibles sur devis"
    ],
    problems: [
      "Calcaire et graisses accumulées",
      "Poussière et allergènes",
      "Logement laissé sale par un locataire",
      "Manque de temps pour l'entretien régulier",
    ],
    priceNote: "Indiquez la surface de l’appartement ou de la maison, les pièces prioritaires et les meubles qui resteront sur place. Pour un entretien régulier, précisez la fréquence souhaitée.",
    method: [
      "Visite ou échange détaillé pour cadrer le périmètre.",
      "Nettoyage pièce par pièce, du haut vers le bas.",
      "Détartrage et dégraissage des points sensibles.",
      "Contrôle qualité final avec vous.",
    ],
    faq: [
      { q: "Quelle différence entre un grand ménage et une fin de bail ?", a: "Le grand ménage répond aux besoins d’un logement occupé ou à préparer avant une installation. La fin de bail s’organise autour de l’état des lieux et du départ de l’occupant. Dans les deux cas, le devis définit les surfaces et équipements réellement inclus." },
      { q: "Peut-on adapter le nettoyage à des priorités et à un budget ?", a: "Oui, précisez les pièces et les tâches prioritaires, par exemple la cuisine et la salle de bain. Nous pouvons établir un périmètre adapté plutôt qu’annoncer un nettoyage intégral impossible à réaliser dans le budget disponible." },
      {
        "q": "Quel est le prix d'un nettoyage d'appartement à Toulouse ?",
        "a": "Le tarif dépend de la surface, de l'état et des prestations souhaitées. Un grand ménage ponctuel et un entretien régulier n'ont pas le même périmètre. Envoyez quelques photos pour un devis gratuit sous 24 h."
      },
      {
        "q": "Les murs, plafonds et textiles sont-ils inclus ?",
        "a": "Les murs et plafonds sont exclus du nettoyage standard ; une option peut être étudiée après contrôle de compatibilité. Canapés, matelas, tapis et moquettes font l'objet de prestations distinctes à préciser dans la demande."
      },
      {
        "q": "Faut-il vider le logement avant le nettoyage ?",
        "a": "Pas nécessairement. Dégagez les surfaces et les sols à traiter, retirez les objets fragiles et videz les placards ou appareils si leur intérieur doit être nettoyé. Les meubles lourds ne sont pas déplacés sans accord préalable."
      },
      {
        "q": "Intervenez-vous avant une entrée ou après un déménagement ?",
        "a": "Oui. Nous pouvons préparer un logement avant votre installation ou nettoyer après le départ d'un occupant. Pour un état des lieux de sortie, précisez la date et les priorités afin d'établir le devis fin de bail adapté."
      },
      {
        "q": "Proposez-vous un ménage régulier ?",
        "a": "Un entretien régulier peut être étudié selon l'adresse, la fréquence, les tâches et les disponibilités. Le devis précise la durée et le contenu de chaque passage."
      },
      {
        "q": "Comment confirmer un créneau pour un nettoyage sur devis ?",
        "a": "Après accord sur le devis et l'horaire, l'acompte demandé permet de bloquer définitivement le créneau. Le solde est réglé en fin de prestation selon les conditions indiquées sur le devis."
      }
    ],
  },
  {
    slug: "/nettoyage-de-fin-de-chantier-toulouse",
    guide: { text: "Sur les fenêtres neuves, précisez si des films, adhésifs ou traces de peinture restent en place. Pour un entretien de vitrages hors chantier, consultez le", path: "/nettoyage-de-vitres-toulouse", link: "lavage de vitres et de baies vitrées" },
    navLabel: "Nettoyage de fin de chantier Toulouse",
    h1: "Nettoyage de fin de chantier à Toulouse",
    short: "Nettoyage de fin de chantier",
    subtitle: "Avant la livraison du chantier, nous retirons les poussières de travaux et nettoyons les sols et vitrages prévus au devis. Précisez la surface rénovée et le nombre de fenêtres.",
    metaTitle: "Nettoyage de fin de chantier à Toulouse | Après rénovation",
    metaDescription: "Nettoyage après travaux à Toulouse pour particuliers et artisans. Poussière de plâtre, sols neufs et vitrages avant livraison. Devis sur photos sous 24 h.",
    group: "batiment",
    detailTitle: "Que comprend le nettoyage après travaux ?",
    methodTitle: "Les étapes du nettoyage de fin de chantier",
    relatedSlugs: ["/nettoyage-de-vitres-toulouse", "/nettoyage-dappartement-ou-maison", "/nettoyage-fin-de-bail-toulouse", "/nettoyage-moquette-toulouse", "/nettoyage-terrasse-toulouse"],
    intro: [
      "Après des travaux de plâtrerie ou de ponçage, la poussière se dépose aussi sur les rebords, les radiateurs et dans les rails de fenêtres. Nous commençons par les surfaces accessibles en hauteur avant de reprendre les menuiseries puis les sols, selon les zones prévues au devis.",
      "Avant la réception d’un chantier, indiquez quels artisans doivent encore passer et à quelle date vous livrez les lieux. Une photo du revêtement et un gros plan des traces de colle, de peinture ou d’enduit permettent d’évaluer leur retrait en respectant les consignes du poseur.",
      "Cuisine, salle de bain, placards, plinthes, radiateurs et rails de fenêtres sont repérés avec vous. Les résidus de colle, peinture ou enduit font l'objet d'un diagnostic pour choisir une méthode compatible avec le revêtement neuf.",
      "Le nettoyage est organisé après le départ des artisans afin de limiter les nouveaux dépôts de poussière. Les gravats, déchets lourds et travaux inachevés ne relèvent pas d'un nettoyage courant : leur prise en charge éventuelle doit être précisée séparément.",
      "Un test est réalisé avant de traiter une trace adhérente. Le nettoyage ne corrige pas une rayure, un défaut de pose ou un dommage sur le sol ou le vitrage. Murs et plafonds ne sont traités que si une option compatible a été convenue au devis.",
      "Pour estimer l'intervention à Toulouse et alentours, transmettez la surface, la nature des travaux, des photos et la date de livraison souhaitée. Nous confirmons les disponibilités et les conditions d’accès à l’électricité avant de fixer le créneau."
    ],
    treated: [
      "Sols : carrelage, parquet, béton ciré",
      "Vitres, menuiseries et garde-corps",
      "Sanitaires et cuisine neufs",
      "Placards, plinthes et radiateurs",
      "Parties communes et locaux professionnels",
    ],
    problems: [
      "Poussière de plâtre et de ponçage",
      "Traces de peinture et d'enduit",
      "Résidus de colle et d'adhésif",
      "Étiquettes et films de protection",
    ],
    priceNote: "Pour chiffrer le chantier, indiquez la surface rénovée en m², le nombre de vitrages et la date de livraison. Joignez une vue des pièces et des résidus sur les sols ou menuiseries.",
    method: [
      "Repérage des surfaces, des résidus et du périmètre après la fin des travaux.",
      "Aspiration et dépoussiérage des zones accessibles, du haut vers le bas.",
      "Traitement compatible des sols et des traces prévues au devis, après test.",
      "Nettoyage des vitres et finitions, puis contrôle avec vous avant restitution."
    ],
    faq: [
      { q: "Le nettoyage enlève-t-il un voile de ciment sur le carrelage ?", a: "La possibilité dépend du résidu et du matériau. Envoyez des photos et les références du revêtement si vous les avez. Un test est nécessaire : certains produits adaptés au ciment peuvent endommager une pierre naturelle ou des joints fragiles." },
      {
        "q": "Quel est le prix d'un nettoyage de fin de chantier à Toulouse ?",
        "a": "Le devis dépend de la surface, du type de travaux, de la quantité de poussière et des résidus à retirer. Des photos des pièces et des zones les plus marquées permettent une estimation gratuite sous 24 h."
      },
      {
        "q": "Quand faut-il programmer le nettoyage après travaux ?",
        "a": "Prévoyez le passage après la fin des travaux et le départ des artisans, avant l'installation du mobilier si possible. Indiquez la date de livraison souhaitée ; le créneau est confirmé selon les disponibilités."
      },
      {
        "q": "Pouvez-vous retirer les traces de peinture ou de colle ?",
        "a": "Nous étudions les traces selon leur nature et le support. Un test de compatibilité précède le traitement. Les marques qui nécessiteraient d'abîmer le revêtement ou qui correspondent à un défaut de surface ne peuvent pas être garanties comme éliminables."
      },
      {
        "q": "Les gravats, murs et plafonds sont-ils compris ?",
        "a": "Les gravats et déchets lourds ne sont pas inclus dans le nettoyage courant. Murs et plafonds ne sont traités que sur option après contrôle de compatibilité. Le devis précise les zones et les prestations retenues."
      },
      {
        "q": "Quels accès faut-il prévoir sur le chantier ?",
        "a": "Les pièces doivent être accessibles et les travaux terminés. Gardez l’électricité en service, dégagez les surfaces à nettoyer et signalez les matériaux fragiles ou les consignes des poseurs."
      },
      {
        "q": "Intervenez-vous pour les artisans et les agences ?",
        "a": "Oui, une prestation peut être organisée pour un particulier, un artisan, une agence ou un gestionnaire de locaux. Nous définissons le périmètre et les conditions d'accès avec la personne responsable du chantier."
      }
    ],
  },
  {
    slug: "/nettoyage-fin-de-bail-toulouse",
    guide: { text: "Les traces de plâtre, de peinture ou de colle après des travaux demandent un diagnostic différent. Pour les inclure dans le chiffrage, consultez le", path: "/nettoyage-de-fin-de-chantier-toulouse", link: "nettoyage après travaux" },
    navLabel: "Nettoyage fin de bail Toulouse",
    h1: "Nettoyage de fin de bail à Toulouse",
    short: "Nettoyage de fin de bail",
    subtitle: "Vous rendez les clés ? Indiquez la date de l’état des lieux de sortie et les équipements qui resteront dans le logement. Le devis détaille ce qui sera nettoyé avant votre départ.",
    metaTitle: "Nettoyage de fin de bail à Toulouse | Avant l’état des lieux",
    metaDescription: "Ménage avant état des lieux à Toulouse. Un duplex de 52 m² a été nettoyé pour 500 €. Votre devis détaille la cuisine, les sanitaires, les placards et les vitres.",
    group: "batiment",
    detailTitle: "Le nettoyage avant votre état des lieux",
    methodTitle: "Les étapes de votre nettoyage de fin de bail",
    relatedSlugs: ["/nettoyage-dappartement-ou-maison", "/nettoyage-de-vitres-toulouse", "/nettoyage-canape-toulouse", "/nettoyage-matelas-toulouse", "/nettoyage-moquette-toulouse", "/nettoyage-de-fin-de-chantier-toulouse"],
    intro: [
      "Prévoyez le ménage de fin de location entre le départ des meubles et l’état des lieux de sortie. Nous pouvons alors accéder aux placards, aux plinthes et aux vitrages. Si vous rendez un meublé, indiquez les appareils et les meubles qui resteront sur place.",
      "Un four à dégraisser, des rails de baie encrassés ou une paroi de douche entartrée ne demandent pas le même temps qu’un simple lavage des sols. Une photo de ces points, la surface du logement et la date de remise des clés permettent d’établir un devis adapté.",
      "Le périmètre standard comprend les sols, surfaces accessibles, cuisine, salle de bain, WC, vitres, interrupteurs, radiateurs et intérieur des placards. Le devis précise les appareils et équipements à nettoyer, notamment le four, la hotte ou le réfrigérateur lorsqu'ils sont concernés.",
      "Les murs et plafonds sont exclus de la prestation standard. Leur nettoyage peut être ajouté en option après vérification de la matière et de la tenue de la peinture. Les textiles — canapé, matelas, tapis ou moquette — sont à signaler pour une prestation distincte.",
      "Nous traitons les graisses, le calcaire et les salissures avec des méthodes adaptées aux supports. Le nettoyage ne répare pas les rayures du parquet, les trous, les joints dégradés ou les peintures abîmées. La restitution du dépôt de garantie reste une décision du bailleur, indépendante de la seule propreté.",
      "Envoyez la surface approximative, quelques photos, l'adresse et la date de l'état des lieux. Dégagez le logement et gardez l’électricité en service. Après accord et réception de l'acompte, le créneau convenu est définitivement bloqué."
    ],
    treated: [
      "Cuisine : évier, surfaces et équipements précisés au devis",
      "Salle de bain et WC : nettoyage et détartrage compatibles",
      "Sols, plinthes et surfaces accessibles",
      "Vitres, menuiseries intérieures et interrupteurs",
      "Radiateurs et intérieur des placards accessibles"
    ],
    problems: [
      "Graisses et calcaire avant l'état des lieux",
      "Cuisine et salle de bain encrassées",
      "Traces et salissures sur les sols",
      "Logement à remettre au propre après un déménagement"
    ],
    priceNote: "Le prix dépend de l’état des pièces, du nombre de vitrages et de l’électroménager à traiter. Les murs et plafonds peuvent être chiffrés en option après vérification du revêtement.",
    method: [
      "Évaluation sur photos ou visite et définition des prestations comprises au devis.",
      "Nettoyage des pièces et surfaces convenues, avec respect des revêtements.",
      "Dégraissage et détartrage des équipements compatibles ; options uniquement si retenues.",
      "Contrôle final avec vous et signalement des traces ou dégradations restantes."
    ],
    faq: [
      { q: "Nettoyez-vous les studios et petits appartements avant remise des clés ?", a: "Oui. Le devis dépend de l’état et des tâches, pas seulement du nombre de mètres carrés. Précisez si le logement est vide ou meublé et envoyez quelques photos de la cuisine, des sanitaires et des pièces principales." },
      { q: "Le four, la hotte et le réfrigérateur sont-ils inclus ?", a: "Le devis précise quels appareils et quelles parties doivent être nettoyés. Signalez-les lors de la demande. Videz les équipements concernés et organisez, si nécessaire, le dégivrage du réfrigérateur avant le passage." },
      {
        "q": "Quel est le prix d'un nettoyage de fin de bail à Toulouse ?",
        "a": "Il dépend de la surface, de l'état et des équipements à traiter. Envoyez quelques photos, la surface approximative et la date souhaitée pour recevoir un devis détaillé gratuit sous 24 h."
      },
      {
        "q": "Que comprend le nettoyage avant état des lieux ?",
        "a": "Le périmètre standard comprend sols, surfaces accessibles, cuisine, salle de bain, WC, vitres, interrupteurs, radiateurs et intérieur des placards. Le devis détaille les équipements, notamment l'électroménager, et les prestations effectivement retenues."
      },
      {
        "q": "Le nettoyage des murs et plafonds est-il inclus ?",
        "a": "Non, les murs et plafonds sont exclus de la formule standard. Une option peut être étudiée après vérification de la compatibilité du revêtement et de la peinture. Elle doit figurer au devis avant l'intervention."
      },
      {
        "q": "Nettoyez-vous aussi le canapé, le matelas ou les tapis ?",
        "a": "Ces textiles font l'objet d'une prestation distincte. Mentionnez-les dans votre demande avec leur format et leur état pour les intégrer au devis si vous le souhaitez."
      },
      {
        "q": "Le nettoyage garantit-il la restitution de ma caution ?",
        "a": "La prestation prépare le logement sur le plan de la propreté, mais la décision appartient au bailleur. Les rayures, l'usure, les peintures abîmées et les réparations ne sont pas corrigées par le nettoyage."
      },
      {
        "q": "Comment préparer le logement et confirmer le créneau ?",
        "a": "Dégagez les surfaces, videz les placards et appareils concernés et gardez l’électricité en service. Après accord sur le devis et réception de l'acompte, le créneau convenu est définitivement bloqué ; le solde est payé en fin de prestation."
      }
    ],
  },
  {
    slug: "/nettoyage-diogene-toulouse",
    guide: { text: "Pour voir les résultats d’interventions de Clean&Fresh dans des chambres, des cuisines et des salles de bains à Toulouse, parcourez les", path: "/nos-realisations", link: "photos de nos nettoyages avant et après intervention" },
    navLabel: "Nettoyage Diogène Toulouse",
    h1: "Nettoyage Diogène à Toulouse",
    short: "Débarras et nettoyage après un syndrome de Diogène",
    subtitle:
      "Nous convenons avec vous des papiers, souvenirs et meubles à garder avant de trier et de débarrasser le logement. Le devis confidentiel tient compte du volume à évacuer et des accès.",
    metaTitle: "Nettoyage Diogène à Toulouse | Tri et débarras du logement",
    metaDescription: "Nettoyage Diogène à Toulouse pour vous ou un proche. Tri des biens à conserver, débarras et nettoyage des pièces. Premier échange confidentiel par téléphone.",
    group: "batiment",
    detailTitle: "Après un syndrome de Diogène, que comprend le nettoyage ?",
    methodTitle: "Une intervention Diogène préparée avec vous",
    relatedSlugs: ["/nettoyage-extreme-toulouse", "/nettoyage-dappartement-ou-maison", "/nettoyage-fin-de-bail-toulouse", "/nettoyage-de-vitres-toulouse", "/nettoyage-moquette-toulouse", "/nettoyage-de-fin-de-chantier-toulouse"],
    intro: [
      "Si vous nous appelez pour vous ou pour un proche à Toulouse, commencez par décrire les pièces où l’on peut encore entrer et le passage que vous souhaitez dégager en premier. Nous convenons avec la personne concernée ou son représentant des meubles, documents et souvenirs à conserver.",
      "Le devis distingue le temps de tri, le débarras et le nettoyage des pièces libérées. L’étage, l’ascenseur et la distance jusqu’au véhicule comptent autant que la surface pour organiser l’évacuation. Pour une première discussion confidentielle, vous pouvez appeler avant de prendre des photos.",
      "Le devis distingue le tri, le débarras, l'évacuation, le nettoyage des surfaces compatibles et les traitements complémentaires nécessaires. Le volume, l'accessibilité et l'état du logement déterminent l'organisation et la durée du chantier.",
      "Avant tout enlèvement, les consignes concernant les documents, souvenirs et effets personnels sont convenues avec vous. Nous avançons selon ce périmètre ; un logement très encombré peut demander plusieurs étapes avant le nettoyage proprement dit.",
      "La désinfection et le traitement des odeurs sont définis selon le diagnostic et les surfaces accessibles. Les murs et plafonds nécessitent une vérification et un accord au devis. En présence de nuisibles, de déchets particuliers ou de supports dégradés, un traitement spécialisé ou des travaux distincts peuvent être nécessaires.",
      "Pour un premier échange, décrivez les pièces concernées et précisez qui nous pouvons rappeler et à quel moment. Si vous souhaitez joindre des photos, une vue générale de la pièce suffit pour commencer. Évitez de photographier les personnes et les documents personnels."
    ],
    treated: [
      "Logements fortement encombrés après évaluation",
      "Tri et débarras selon les consignes convenues",
      "Évacuation des encombrants identifiés au devis",
      "Nettoyage des sols, sanitaires et surfaces compatibles",
      "Désinfection et traitement des odeurs selon le besoin"
    ],
    problems: [
      "Accumulation d'objets et de déchets",
      "Zones de vie difficiles d'accès",
      "Salissures importantes et odeurs persistantes",
      "Logement à préparer avant une remise en usage"
    ],
    priceNote: "À surface égale, un appartement au quatrième étage sans ascenseur peut demander davantage de manutention qu’un rez-de-chaussée. Le devis distingue le tri, le transport des encombrants et le nettoyage des pièces dégagées. Pour une première estimation, indiquez les pièces concernées, l’étage et les accès.",
    method: [
      "Premier échange. Indiquez votre commune, les pièces auxquelles vous pouvez accéder et votre priorité, par exemple dégager le passage jusqu’à la salle de bains. Vous pouvez commencer par téléphone, sans photo.",
      "Préparation du tri. Avec la personne concernée ou son représentant, indiquez quels papiers, clés, photos et souvenirs mettre de côté. Précisez qui appeler si un objet soulève un doute.",
      "Intervention. Convenez avec nous de la remise des clés et des accès. Nous évacuons les éléments prévus au devis, puis nettoyons les sols, les sanitaires et les surfaces dégagées.",
      "Fin de chantier. Nous faisons le point avec vous sur les pièces traitées, les objets conservés et les éventuels travaux à prévoir."
    ],
    faq: [
      { q: "Qui organise le tri après un syndrome de Diogène ?", a: "La personne concernée, son proche ou son représentant nous indique quels papiers, photographies et objets garder. Avant le débarras, nous convenons ensemble des pièces accessibles et des consignes à suivre en cas de doute." },
      { q: "Comment est calculé le tarif du nettoyage Diogène ?", a: "Deux logements de même surface peuvent demander des interventions différentes. Le devis tient compte du volume à sortir, du trajet jusqu’au véhicule, des passages nécessaires et de l’état des sols et sanitaires une fois dégagés. Une vue de chaque pièce et des accès aide à distinguer débarras et nettoyage." },
      { q: "Faut-il trier soi-même avant une intervention Diogène ?", a: "Ce n’est pas une condition systématique. Le devis peut prévoir un tri selon vos consignes. Identifiez autant que possible les papiers, objets personnels et souvenirs à conserver ; les étapes sont convenues avant de commencer." },
      { q: "Puis-je prendre contact sans envoyer de photos du logement ?", a: "Oui, appelez-nous pour un premier échange. Pour une demande de devis en ligne, joignez au moins une photo de la zone à nettoyer." },
      {
        "q": "Le nettoyage comprend-il les murs et plafonds ?",
        "a": "Uniquement si leur traitement est prévu au devis et compatible avec les revêtements. Un mur dégradé, une peinture fragile ou une contamination profonde peuvent nécessiter un autre traitement ou des travaux."
      },
      {
        "q": "Pouvez-vous traiter les odeurs et les nuisibles ?",
        "a": "Le traitement des odeurs peut être inclus selon le diagnostic. La présence de nuisibles doit être signalée avant l'intervention : une désinsectisation ou dératisation spécialisée peut être nécessaire séparément du nettoyage."
      },
      {
        "q": "Puis-je organiser l'intervention pour un proche ?",
        "a": "Oui, nous pouvons échanger avec la famille ou le représentant chargé du logement, avec les accords nécessaires. Les décisions sur les biens à conserver et les accès sont clarifiées avant le début du chantier."
      }
    ],
  },
  {
    slug: "/nettoyage-extreme-toulouse",
    guide: { text: "Pour un devis, indiquez quelles pièces sont accessibles et joignez une photo des surfaces à nettoyer. Si vous avez aussi besoin d’aide pour trier les biens à garder avant de vider le logement, consultez notre prestation de", path: "/nettoyage-diogene-toulouse", link: "tri, débarras et nettoyage après un syndrome de Diogène" },
    navLabel: "Nettoyage de logement insalubre à Toulouse",
    h1: "Nettoyage de logement insalubre à Toulouse",
    short: "Nettoyage de logement insalubre",
    subtitle:
      "Cuisine très encrassée, sanitaires entartrés ou sols souillés : nous chiffrons la remise au propre pièce par pièce. Vous pouvez nous contacter discrètement pour votre logement ou celui d’un proche.",
    metaTitle: "Nettoyage de logement insalubre à Toulouse sur devis",
    metaDescription: "Appartement très sale ou maison insalubre à Toulouse ? Remise au propre des sols, cuisines et sanitaires. Photos avant/après et devis confidentiel sous 24 h.",
    group: "batiment",
    detailTitle: "Comment remettre au propre un appartement ou une maison très sale ?",
    methodTitle: "Les étapes d’un nettoyage extrême",
    relatedSlugs: ["/nettoyage-diogene-toulouse", "/nettoyage-dappartement-ou-maison", "/nettoyage-fin-de-bail-toulouse", "/nettoyage-de-fin-de-chantier-toulouse", "/nettoyage-de-vitres-toulouse", "/nettoyage-moquette-toulouse"],
    intro: [
      "Dans un logement très sale, commencez par les endroits dont vous avez besoin en premier : l’évier, les sanitaires ou le passage entre deux pièces. Nous évaluons séparément les graisses de cuisine, le calcaire et les dépôts au sol. Le devis précise ce qui peut être dégraissé, détartré ou désinfecté selon l’état des surfaces.",
      "Les photos de nos interventions à Toulouse montrent deux situations concrètes : une salle de bains très encrassée et une cuisine dont les surfaces et le sol ont été remis au propre. Pour votre estimation, une vue d’ensemble et un détail de la zone la plus marquée nous aident à apprécier le travail à prévoir.",
      "La prestation peut associer débarras, dégraissage, détartrage et nettoyage approfondi des zones compatibles. Le devis distingue chaque étape, l'évacuation éventuelle et les traitements complémentaires pour adapter l'intervention à votre besoin réel.",
      "Après un départ de locataire ou une période d'inoccupation, les priorités sont définies avec le propriétaire ou la personne responsable du logement. Les biens à conserver sont identifiés avant tout débarras. Un accès sûr au logement et une prise électrique sont nécessaires à l’intervention.",
      "Le nettoyage ne constitue pas une rénovation du bâtiment. Les surfaces dégradées, moisissures profondes, nuisibles ou déchets particuliers doivent être signalés dès la demande : une intervention spécialisée ou des réparations peuvent être nécessaires. Les murs et plafonds sont étudiés séparément selon leur compatibilité.",
      "Adresse, surface approximative, photos et contraintes d'accès permettent de préparer un devis confidentiel à Toulouse et dans l'agglomération. Le créneau et la durée sont confirmés après examen de la situation et accord sur les prestations."
    ],
    treated: [
      "Appartements très encrassés ou laissés à l'abandon",
      "Logements encombrés après évaluation",
      "Débarras des éléments prévus au devis",
      "Cuisine, sanitaires, sols et surfaces compatibles",
      "Désinfection et traitement des odeurs selon diagnostic"
    ],
    problems: [
      "Accumulation importante de déchets et d'objets",
      "Graisses et dépôts fortement incrustés",
      "Odeurs persistantes selon leur origine",
      "Logement à remettre au propre avant travaux ou réutilisation"
    ],
    priceNote: "Le devis dépend des pièces à remettre en état et de leur accessibilité. Indiquez les zones très encrassées, la surface et les éventuels objets à évacuer.",
    method: [
      "Évaluation confidentielle des accès, supports et besoins particuliers.",
      "Tri et évacuation des éléments convenus avec la personne responsable.",
      "Nettoyage approfondi des surfaces compatibles prévues au devis.",
      "Traitements complémentaires retenus et contrôle des zones nettoyées."
    ],
    faq: [
      { q: "Comment préparer un logement très encrassé ?", a: "Signalez les pièces à traiter, les surfaces fragiles, l’emplacement des prises électriques et les objets à laisser en place. Des photos d’ensemble puis des zones les plus marquées permettent de préciser les traitements au devis." },
      { q: "Quelle différence entre nettoyage extrême et nettoyage Diogène ?", a: "Le nettoyage extrême concerne un niveau important de salissures ou un logement très dégradé. Une situation de Diogène peut aussi impliquer un encombrement et un tri à organiser avec la personne concernée. Le diagnostic détermine les étapes nécessaires, sans déduire la situation personnelle de l’état du logement." },
      { q: "Un logement très sale peut-il être remis en usage en un passage ?", a: "Cela dépend de son état et des opérations nécessaires. Un nettoyage ne remet pas en état une installation défectueuse ni un revêtement irrécupérable. Le devis indique les travaux de nettoyage retenus et les éventuels besoins distincts à traiter avant la remise en usage." },
      {
        "q": "Quelle différence entre grand ménage et nettoyage extrême ?",
        "a": "Le nettoyage extrême concerne un état d'encrassement ou d'encombrement qui demande davantage de préparation, de matériel et de temps. Une évaluation permet de distinguer nettoyage, débarras et traitements spécifiques."
      },
      {
        "q": "Intervenez-vous dans un logement abandonné ou après un départ difficile ?",
        "a": "Oui, après vérification des accès, de la situation et du périmètre. La personne responsable du logement doit pouvoir autoriser l'accès et préciser les objets à conserver avant toute évacuation."
      },
      {
        "q": "Comment obtenir un devis à Toulouse ?",
        "a": "Envoyez la surface approximative, l'adresse, des photos représentatives et les contraintes d'accès. Le montant dépend de l'état, du volume éventuel à évacuer et des surfaces à traiter."
      },
      {
        "q": "Le nettoyage suffit-il pour rendre le logement habitable ?",
        "a": "Cela dépend de son état. Le nettoyage traite les salissures prévues au devis ; il ne corrige pas les défauts du bâtiment ni les dégradations. Des travaux ou un traitement spécialisé peuvent rester nécessaires."
      },
      {
        "q": "Les murs, plafonds et nuisibles sont-ils pris en charge ?",
        "a": "Les murs et plafonds sont étudiés après vérification de compatibilité et uniquement selon le devis. Les nuisibles doivent être signalés : leur traitement peut nécessiter un prestataire spécialisé distinct du nettoyage."
      },
      {
        "q": "L'évaluation est-elle confidentielle ?",
        "a": "Nous traitons la demande avec discrétion et utilisons les informations et photos pour préparer l'intervention. Les modalités d'accès et les personnes à contacter sont définies avec vous."
      }
    ],
  },
  {
    slug: "/nettoyage-moquette-toulouse",
    guide: { text: "Mesurez les parties de sol accessibles et précisez les meubles qui resteront en place. Si un tapis est simplement posé sur la moquette, il relève des", path: "/nettoyage-tapis-toulouse", link: "formules de nettoyage de tapis" },
    navLabel: "Nettoyage de moquette",
    h1: "Nettoyage de moquette à Toulouse, chez vous ou au bureau",
    short: "Nettoyage de moquette",
    subtitle:
      "Pour une chambre, un salon ou un bureau, mesurez les mètres carrés de moquette accessibles. Le premier forfait est à 99 € pour moins de 12 m².",
    metaTitle: "Nettoyage de moquette à Toulouse dès 99 € | Bureaux et logements",
    metaDescription: "Faites nettoyer votre moquette de maison ou de bureau à Toulouse. Comptez 99 € pour moins de 12 m², 149 € de 12 à 20 m². Réservez selon la surface à traiter.",
    group: "textile",
    booking: true,
    detailTitle: "Moquette de bureau ou de logement : quelle surface mesurer ?",
    methodTitle: "Notre méthode d’entretien des moquettes",
    relatedSlugs: ["/nettoyage-tapis-toulouse", "/nettoyage-canape-toulouse", "/nettoyage-matelas-toulouse", "/nettoyage-dappartement-ou-maison", "/nettoyage-de-fin-de-chantier-toulouse", "/nettoyage-fin-de-bail-toulouse"],
    intro: [
      "Une pièce entièrement dégagée de 3 m sur 5 m représente 15 m² de moquette et relève du forfait à 149 €. Si une armoire fixe masque une partie du sol, indiquez la surface qui restera accessible. Pour des bureaux, mesurez séparément l’accueil, les couloirs et les espaces de travail.",
      "À Balma, nous avons nettoyé une petite moquette en octobre 2026. Pour préparer votre intervention, signalez les taches de café et les zones de passage marquées. Dans un commerce ou un bureau, précisez aussi quand la circulation doit reprendre pour prévoir le séchage.",
      "L'injection-extraction est réalisée sur les moquettes compatibles après examen de la fibre, du dossier et de l'état de pose. Le nettoyage courant des taches est compris ; les traitements intensifs, anti-odeur ou autres compléments sont choisis selon le besoin.",
      "Une zone de passage encrassée, des traces de café ou des salissures d'animaux ne demandent pas toujours le même traitement. Indiquez l'origine des taches et les produits déjà utilisés. L'usure, les décolorations et certaines marques anciennes ne peuvent pas être réparées par le nettoyage.",
      "La surface accessible doit être dégagée avant l'arrivée. Signalez les meubles lourds, les raccords fragiles et les fibres naturelles comme le sisal : leur compatibilité avec un nettoyage humide doit être vérifiée et une autre solution peut être nécessaire.",
      "Le séchage prend généralement 2 à 5 heures, parfois davantage selon l'épaisseur, le support et l'aération. Pour un bureau ou un commerce, prévoyez un créneau permettant de limiter le passage sur la moquette humide. Les grandes surfaces et besoins particuliers sont vérifiés sur photos."
    ],
    treated: [
      "Moquettes velours ras et bouclées compatibles",
      "Dalles de moquette de bureaux et commerces",
      "Moquettes en rouleau après contrôle du support",
      "Fibres délicates ou naturelles sur diagnostic préalable"
    ],
    problems: [
      "Taches de café, boissons ou urine",
      "Odeurs et salissures des zones de passage",
      "Poussières accumulées dans les fibres",
      "Encrassement et aspect terni par l'usage"
    ],
    prices: [
      { label: "Petite surface (< 12 m²)", price: "99 €", items: ["Nettoyage par injection-extraction", "Traitement courant des taches et auréoles", "Séchage généralement en 2 à 5h"], formuleId: "moquette-petite" },
      { label: "Surface standard (12–20 m²)", price: "149 €", items: ["Nettoyage par injection-extraction", "Traitement courant des taches et auréoles", "Séchage généralement en 2 à 5h"], formuleId: "moquette-standard" },
      { label: "Grande surface (> 20 m²)", price: "199 €", items: ["Nettoyage par injection-extraction", "Traitement courant des taches et auréoles", "Diagnostic de la surface avant intervention"], formuleId: "moquette-grande" },
    ],
    priceNote: "Tarifs pour moquettes standards compatibles. Surface atypique, fibre délicate ou état exceptionnel : vérification préalable sur photos.",
    soils: ["Café et thé", "Vin et jus", "Urine", "Graisses", "Sable et boue"],
    method: [
      "Diagnostic de la fibre et du support, puis aspiration des zones accessibles.",
      "Traitement ciblé des taches et application des options retenues.",
      "Injection-extraction sur les surfaces compatibles, avec maîtrise de l'humidité.",
      "Extraction finale, contrôle et conseils de séchage avant remise en circulation."
    ],
    faq: [
      { q: "Comment organiser le nettoyage de moquette dans des bureaux ouverts ?", a: "Indiquez la surface accessible, les couloirs les plus fréquentés et les horaires de réouverture. Précisez où le mobilier peut être déplacé pour organiser les zones de passage et leur séchage." },
      { q: "Comment estimer la surface de moquette à nettoyer ?", a: "Indiquez la surface des pièces concernées et les zones rendues inaccessibles par du mobilier fixe. Pour plusieurs pièces ou un bureau, joignez un plan simple ou des photos. Une surface atypique est vérifiée avant confirmation de la formule." },
      { q: "Peut-on nettoyer des dalles de moquette sans les déposer ?", a: "Oui, lorsque la fibre, l’envers et la pose sont compatibles. Les dalles sont examinées avant le nettoyage ; signalez celles qui se décollent ou dont les raccords sont fragiles. La prestation ne comprend pas la réparation de la pose." },
      {
        "q": "Combien coûte un nettoyage de moquette à Toulouse ?",
        "a": "La petite surface de moins de 12 m² est à 99 €, la surface standard de 12 à 20 m² à 149 € et la grande surface de plus de 20 m² à 199 €. Une surface atypique, une fibre délicate ou un état exceptionnel nécessite une vérification préalable sur photos."
      },
      {
        "q": "Faut-il déplacer les meubles avant l'intervention ?",
        "a": "Dégagez la surface à nettoyer et retirez les objets au sol. Signalez les meubles lourds ou fixes pour définir la zone accessible et l'organisation ; leur déplacement n'est pas présumé inclus."
      },
      {
        "q": "Quand peut-on remarcher sur la moquette ?",
        "a": "Attendez le séchage complet, généralement 2 à 5 heures et parfois davantage selon l'épaisseur, le support et la ventilation. Limitez les passages pendant le séchage pour éviter de redéposer des salissures."
      },
      {
        "q": "Les anciennes taches de café ou de vin vont-elles disparaître ?",
        "a": "Le résultat dépend de l'ancienneté de la tache, de la fibre et des produits déjà appliqués. Un détachage ciblé peut être utile, mais une décoloration ou une marque fixée peut rester visible."
      },
      {
        "q": "Nettoyez-vous les moquettes de bureaux et de commerces ?",
        "a": "Oui, selon la surface, l'état et les contraintes d'accès. Pour une grande surface ou des passages réguliers, envoyez des photos et vos horaires afin d'établir un devis adapté."
      },
      {
        "q": "Le sisal et les fibres naturelles peuvent-ils être nettoyés à l'eau ?",
        "a": "Pas systématiquement. Ces supports peuvent réagir à l'humidité ; envoyez des photos et les informations de matière avant de réserver. La méthode est confirmée après diagnostic et certaines fibres ne conviennent pas à l'injection-extraction."
      }
    ],
  },
  {
    slug: "/nettoyage-cuir-toulouse",
    guide: { text: "Vous souhaitez aussi faire nettoyer des assises textiles ? Vous pouvez les ajouter à la même réservation. Découvrez le", path: "/nettoyage-canape-toulouse", link: "nettoyage de canapé en tissu à domicile à Toulouse" },
    navLabel: "Nettoyage de canapé et de sièges en cuir",
    h1: "Nettoyage de canapé et de sièges en cuir à Toulouse",
    short: "Nettoyage du mobilier en cuir",
    subtitle:
      "Nous nettoyons à la main fauteuils, canapés, chaises et sièges auto en cuir. Choisissez le nombre de places, puis le soin protecteur si votre cuir s’y prête.",
    metaTitle: "Nettoyage du cuir à Toulouse : canapé, fauteuil et sièges",
    metaDescription: "Nettoyage du cuir à domicile à Toulouse. Fauteuil 49 €, canapé 2 ou 3 places 79 €, sièges auto cuir 59 €. Nettoyage manuel et soin nourrissant en option.",
    group: "textile",
    booking: true,
    detailTitle: "Cuir brillant sur l’assise, terne ou usé sur les accoudoirs ?",
    methodTitle: "Notre méthode de nettoyage du cuir",
    relatedSlugs: ["/nettoyage-canape-toulouse", "/nettoyage-auto-a-domicile-toulouse", "/nettoyage-tapis-toulouse", "/nettoyage-matelas-toulouse", "/nettoyage-moquette-toulouse", "/nettoyage-dappartement-ou-maison"],
    intro: [
      "Un dépôt gras sur l’accoudoir ou l’appuie-tête peut rendre le cuir brillant. Nous testons la finition sur une partie discrète avant de nettoyer ces zones à la main. Si la couleur a disparu dans un pli ou si le revêtement pèle, envoyez une photo rapprochée pour évaluer ce que le nettoyage peut apporter.",
      "Pour un canapé en cuir, choisissez le nombre de places ou la formule d’angle. Pour une voiture, la formule à 59 € couvre l’ensemble des sièges en cuir. Le soin nourrissant est proposé séparément après le choix de votre formule.",
      "Choisissez le format de votre mobilier puis, si vous le souhaitez, le soin nourrissant et protecteur proposé en option. Le nettoyage du cuir est distinct du shampouinage des textiles : nous n'utilisons pas l'injection-extraction sur le cuir véritable.",
      "Avant de commencer, nous vérifions la matière, les coutures et les zones usées, puis réalisons un test discret. Un cuir pigmenté, un revêtement synthétique et une finition délicate ne réagissent pas de la même façon. Signalez tout traitement antérieur et envoyez des photos si la surface pèle ou se décolore.",
      "Le nettoyage vise les traces de gras, les salissures et l'aspect encrassé. Il ne répare pas les craquelures, les déchirures ou les zones dépigmentées et ne comprend pas de recoloration. Le soin complémentaire est appliqué uniquement lorsqu'il convient à la matière.",
      "Dégagez l'accès au canapé ou aux fauteuils, puis laissez les surfaces sécher avant de les réutiliser. Vous pouvez regrouper plusieurs éléments dans une réservation à Toulouse et dans l'agglomération ; le récapitulatif précise les formules et options choisies."
    ],
    treated: [
      "Canapés et fauteuils en cuir compatible",
      "Chaises et poufs en cuir",
      "Sièges automobiles en cuir",
      "Simili-cuir et autres finitions après diagnostic"
    ],
    problems: [
      "Salissures de surface et aspect encrassé",
      "Traces de transpiration et de gras",
      "Dépôts sur les zones de contact",
      "Besoin d'entretien du revêtement"
    ],
    prices: [
      { label: "Fauteuil cuir", price: "49 €", items: ["Nettoyage manuel doux", "Brosse adaptée", "Réutilisation après séchage du cuir"], formuleId: "cuir-fauteuil" },
      { label: "Canapé cuir 2/3 places", price: "79 €", items: ["Nettoyage manuel doux", "Brosse adaptée", "Réutilisation après séchage du cuir"], formuleId: "cuir-canape-2" },
      { label: "Canapé cuir 4–5 places", price: "99 €", items: ["Nettoyage manuel doux", "Brosse adaptée", "Réutilisation après séchage du cuir"], formuleId: "cuir-canape-4" },
      { label: "Canapé cuir en U ou en angle", price: "99 €", items: ["Nettoyage manuel doux", "Brosse adaptée", "Réutilisation après séchage du cuir"], formuleId: "cuir-canape-angle" },
      { label: "Pouf cuir", price: "19 €", items: ["Nettoyage manuel doux", "Brosse adaptée", "Réutilisation après séchage du cuir"], formuleId: "cuir-pouf" },
      { label: "Lot de 4 chaises en cuir", price: "69 €", items: ["Nettoyage manuel doux des assises et dossiers", "Produits adaptés au cuir", "1 h d’intervention"], formuleId: "cuir-chaise" },
      { label: "Lot de 5 chaises en cuir", price: "79 €", items: ["Nettoyage manuel doux des assises et dossiers", "Produits adaptés au cuir", "1 h d’intervention"], formuleId: "cuir-chaises-5" },
      { label: "Lot de 6 chaises en cuir", price: "89 €", items: ["Nettoyage manuel doux des assises et dossiers", "Produits adaptés au cuir", "1 h d’intervention", "Chaise supplémentaire : +15 €"], formuleId: "cuir-chaises-6" },
      { label: "Sièges auto cuir", price: "59 €", items: ["Nettoyage manuel doux", "Brosse adaptée", "Réutilisation après séchage du cuir", "Tous les sièges du véhicule en cuir sont nettoyés"], formuleId: "cuir-auto" },
    ],
    priceNote:
      "Le prix affiché comprend le nettoyage manuel. Si vous ajoutez le soin nourrissant et protecteur, son prix apparaît dans le récapitulatif de réservation.",
    soils: [
      "Salissures incrustées",
      "Traces de stylo légères",
      "Résidus gras",
    ],
    method: [
      "Identification du revêtement, examen de l'usure et test sur une zone discrète.",
      "Nettoyage manuel avec une brosse et un produit adaptés.",
      "Essuyage des salissures avec des microfibres propres.",
      "Soin nourrissant et protecteur si choisi et compatible, puis conseils de séchage."
    ],
    faq: [
      {
        "q": "Combien coûte un nettoyage de canapé en cuir à Toulouse ?",
        "a": "Le fauteuil est à 49 €, le canapé cuir 2/3 places à 79 €, le canapé 4/5 places ou d'angle/en U à 99 €. Les chaises, poufs et sièges auto disposent de formules dédiées. Le soin nourrissant et protecteur est en option."
      },
      {
        "q": "Le soin du cuir est-il inclus dans le nettoyage ?",
        "a": "La formule comprend le nettoyage manuel doux. Le soin nourrissant et protecteur est une option distincte, appliquée après nettoyage si elle est choisie et adaptée au revêtement."
      },
      {
        "q": "Pourquoi ne pas utiliser une shampouineuse sur le cuir ?",
        "a": "L'injection-extraction apporte une humidité inadaptée au cuir véritable. Nous privilégions un nettoyage de surface manuel et contrôlé, après test, avec un produit adapté à la finition."
      },
      {
        "q": "Pouvez-vous réparer les craquelures ou recolorer le cuir ?",
        "a": "Non. La prestation nettoie les salissures et peut inclure un soin d'entretien, mais ne répare pas les craquelures, les déchirures ou les pertes de couleur. Une restauration spécialisée est nécessaire pour ces défauts."
      },
      {
        "q": "Nettoyez-vous le simili-cuir et les cuirs délicats ?",
        "a": "La prise en charge dépend de leur état et de leur finition. Envoyez des photos si le revêtement pèle, se décolore ou présente une usure marquée ; un diagnostic et un test déterminent la méthode possible."
      },
      {
        "q": "Quand puis-je réutiliser mon canapé en cuir ?",
        "a": "Après séchage complet du nettoyage et, le cas échéant, du soin appliqué. Le délai dépend du revêtement et du produit ; les conseils sont donnés à la fin de l'intervention."
      }
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug)!;

export const MENU_TEXTILE = SERVICES.filter((s) => s.group === "textile");
export const MENU_BATIMENT = SERVICES.filter((s) => s.group === "batiment");

export const TESTIMONIALS = [
  {
    name: "Marion L.",
    city: "Toulouse",
    service: "Nettoyage canapé",
    text: "Canapé en tissu clair récupéré alors que je pensais le jeter. Résultat impeccable, plus une tache ni d'odeur. Je recommande les yeux fermés.",
  },
  {
    name: "Julien D.",
    city: "Blagnac",
    service: "Nettoyage matelas",
    text: "Très professionnel et ponctuel. Le matelas de mon fils a été traité anti-acariens, il dort beaucoup mieux depuis. Prix annoncé respecté.",
  },
  {
    name: "Sabrina M.",
    city: "Colomiers",
    service: "Intérieur auto",
    text: "Réactivité au top : devis le matin, intervention le lendemain devant chez moi. La voiture est comme neuve à l'intérieur.",
  },
  {
    name: "Antoine R.",
    city: "Toulouse",
    service: "Fin de chantier",
    text: "Appartement livré nickel après nos travaux. Équipe sérieuse, rien n'a été oublié, même les rails de fenêtres.",
  },
  {
    name: "Claire B.",
    city: "Tournefeuille",
    service: "Nettoyage tapis",
    text: "Un grand tapis de salon très encrassé retrouvé comme au premier jour. Travail soigné et conseils utiles pour l'entretien.",
  },
];
