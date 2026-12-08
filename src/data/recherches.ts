// « Vos questions » : réponses aux recherches Google les plus fréquentes de chaque thème.
// Chaque vignette de la page d'accueil pointe vers la rubrique de son thème (ancre #id).
// Les intitulés reprennent les recherches réelles relevées dans les suggestions Google (France)
// le 8 décembre 2026 (voir src/data/mots-cles/). Chiffres et règles vérifiés le 8 décembre 2026 :
// les sources sont listées dans `sources`. À revoir en janvier (PASS, loi de finances) et à chaque changement de règle.

export type Reponse = {
  q: string; // intitulé, formulé comme la recherche
  r: string[]; // paragraphes
  lien?: { href: string; texte: string };
};
export type Theme = {
  id: string; // ancre dans la page
  titre: string;
  chapo: string;
  recherches: string[]; // recherches Google traitées
  questions: Reponse[];
  sources: { titre: string; url?: string }[];
};

export const THEMES: Record<string, Theme> = {
  // ─── /patrimoine/ ────────────────────────────────────────────────────────────
  epargner: {
    id: 'epargner',
    titre: 'Épargner : vos questions',
    chapo: 'Assurance vie, taux, Livret A : les questions que l’on nous pose le plus, avec des réponses à jour en décembre 2026.',
    recherches: ['assurance vie fonctionnement', 'assurance vie taux', 'épargne livret a', 'épargne retraite'],
    questions: [
      {
        q: 'Assurance vie : comment ça fonctionne ?',
        r: [
          'Vous versez de l’argent sur un contrat, en une fois ou régulièrement. Il est placé sur deux types de supports : le fonds en euros, qui offre une garantie en capital, et les unités de compte (actions, obligations, immobilier), qui peuvent rapporter davantage mais présentent un risque de perte en capital.',
          'L’argent reste disponible : vous pouvez faire un retrait (on parle de rachat) à tout moment. Après huit ans, les gains retirés bénéficient chaque année d’un abattement de 4 600 € pour une personne seule et de 9 200 € pour un couple soumis à imposition commune.',
          'L’assurance vie sert aussi à transmettre : vous désignez librement les bénéficiaires, qui profitent d’une fiscalité allégée.',
        ],
        lien: { href: '#transmettre', texte: 'Assurance vie et succession' },
      },
      {
        q: 'Assurance vie : quel taux pour le fonds en euros ?',
        r: [
          'Le taux du fonds en euros est fixé chaque année par l’assureur, à l’issue de l’année. En 2025, le rendement moyen du marché a été de 2,63 %, net de frais de gestion mais avant prélèvements sociaux et impôt, selon l’Autorité de contrôle prudentiel et de résolution (ACPR).',
          'Ce taux varie d’un contrat à l’autre et d’une année à l’autre. Les rendements passés ne préjugent pas des rendements futurs.',
        ],
      },
      {
        q: 'Épargne : Livret A ou assurance vie ?',
        r: [
          'Les deux n’ont pas le même rôle. Le Livret A rapporte 1,7 % net d’impôt depuis le 1er août 2026, avec des versements plafonnés à 22 950 € : c’est la place de votre épargne de précaution, disponible immédiatement.',
          'L’assurance vie est faite pour l’épargne de moyen et long terme (au moins huit ans pour profiter de sa fiscalité) et pour la transmission. Nous conseillons généralement de garder quelques mois de dépenses sur un livret avant d’investir le reste.',
        ],
      },
    ],
    sources: [
      { titre: 'Service-public.gouv.fr : imposition des revenus d’un contrat d’assurance vie (vérifié le 15 avril 2026)', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F22414' },
      { titre: 'ACPR : revalorisation des contrats d’assurance vie en 2025 (30 juin 2026)', url: 'https://acpr.banque-france.fr/system/files/2026-06/20260630_AS180_revalorisation_2025.pdf' },
      { titre: 'Info.gouv.fr : le taux du Livret A passe à 1,7 % au 1er août 2026', url: 'https://www.info.gouv.fr/public/index.php/actualite/augmentation-du-taux-du-livret-a-a-compter-du-1er-aout-2026' },
    ],
  },

  retraite: {
    id: 'retraite',
    titre: 'Préparer sa retraite : vos questions',
    chapo: 'Plan d’épargne retraite, déduction d’impôts, à quel âge s’y prendre : nos réponses, chiffres 2026 à l’appui.',
    recherches: ['plan épargne retraite comment ça marche', 'plan épargne retraite déductible des impôts', 'préparer sa retraite financièrement', 'préparer sa retraite à 50 ans', 'retraite complémentaire des indépendants'],
    questions: [
      {
        q: 'Plan épargne retraite (PER) : comment ça marche ?',
        r: [
          'Le PER est un contrat d’épargne de long terme. Vous y versez librement pendant votre vie active ; l’argent est en principe bloqué jusqu’à la retraite, puis vous le récupérez en capital, en rente viagère ou en combinant les deux.',
          'La loi prévoit des sorties anticipées, notamment pour l’achat de votre résidence principale (pour les versements volontaires) et pour certains accidents de la vie : invalidité, décès du conjoint, surendettement, fin des droits au chômage.',
        ],
      },
      {
        q: 'Plan épargne retraite : les versements sont-ils déductibles des impôts ?',
        r: [
          'Oui, dans la limite d’un plafond. Pour les versements faits en 2026 par un salarié, il est égal à 10 % des revenus professionnels de 2025, dans la limite de 37 680 €, avec un minimum de 4 710 €.',
          'Un travailleur indépendant bénéficie d’un plafond plus élevé, qui peut atteindre 88 911 € en 2026. Les plafonds non utilisés se reportent sur les années suivantes : le montant disponible figure sur votre avis d’impôt, rubrique « plafond épargne retraite ».',
          'Plus votre tranche marginale d’imposition est élevée, plus la déduction est intéressante. En contrepartie, les sommes déduites sont imposées à la sortie.',
        ],
      },
      {
        q: 'Préparer sa retraite financièrement : par quoi commencer, à 50, 55 ou 60 ans ?',
        r: [
          'Commencez par votre relevé de carrière et une estimation de votre pension, disponibles sur info-retraite.fr. La différence entre vos revenus actuels et cette estimation donne l’effort à fournir.',
          'À 50 ans, il reste en général plus de dix ans pour épargner : c’est le bon moment pour ouvrir un PER ou renforcer une assurance vie. À 55 ou 60 ans, la priorité devient la sécurisation de l’épargne et l’organisation de la transmission.',
          'Indépendants, commerçants, artisans et professions libérales : vos régimes obligatoires sont souvent moins protecteurs que ceux des salariés, ce qui rend la préparation encore plus importante.',
        ],
        lien: { href: '/conseils/tns-per-prevoyance-madelin/', texte: 'Notre article sur le PER et la prévoyance des indépendants' },
      },
    ],
    sources: [
      { titre: 'Plafond annuel de la Sécurité sociale 2026 : 48 060 € ; plafonds de déduction PER 2026 (Bulletin officiel de la Sécurité sociale, notice fiscale PER 2026)' },
      { titre: 'Info-retraite.fr : relevé de carrière et estimation de la pension', url: 'https://www.info-retraite.fr' },
    ],
  },

  transmettre: {
    id: 'transmettre',
    titre: 'Transmettre : vos questions',
    chapo: 'Assurance vie et succession, donation de son vivant, protection du conjoint : les règles en vigueur en décembre 2026.',
    recherches: ['assurance vie succession', 'assurance vie apres 70 ans', 'donation de son vivant', 'donation au dernier vivant', 'donation petit enfant', 'succession assurance vie'],
    questions: [
      {
        q: 'Assurance vie et succession : comment ça se passe ?',
        r: [
          'Au décès, le capital est versé aux bénéficiaires que vous avez désignés. Il ne fait pas partie de la succession.',
          'Pour les sommes versées avant vos 70 ans, chaque bénéficiaire reçoit jusqu’à 152 500 € sans taxe. Au-delà, il paie 20 % jusqu’à 852 500 €, puis 31,25 %. Le conjoint ou le partenaire de PACS est totalement exonéré.',
          'La rédaction de la clause bénéficiaire est décisive : nous la revoyons avec vous à chaque changement de situation familiale.',
        ],
      },
      {
        q: 'Assurance vie après 70 ans : est-ce encore intéressant ?',
        r: [
          'Oui, mais les règles changent. Les versements faits après 70 ans bénéficient d’un abattement global de 30 500 €, partagé entre tous les bénéficiaires et tous les contrats ; au-delà, ils sont soumis aux droits de succession.',
          'En revanche, les gains produits par ces versements sont totalement exonérés, quel que soit leur montant.',
        ],
      },
      {
        q: 'Donation de son vivant : combien peut-on donner sans droits ?',
        r: [
          'Chaque parent peut donner 100 000 € à chacun de ses enfants sans droits, une fois tous les 15 ans. Chaque grand-parent peut donner 31 865 € à chaque petit-enfant.',
          'S’y ajoute le don familial de somme d’argent : 31 865 € de plus, si le donateur a moins de 80 ans et que le bénéficiaire est majeur.',
          'Jusqu’au 31 décembre 2026, un don d’argent supplémentaire peut être exonéré s’il sert à acheter un logement neuf ou à financer une rénovation énergétique. Une donation se prépare avec votre notaire ; nous l’intégrons à votre stratégie d’ensemble.',
        ],
      },
      {
        q: 'Donation au dernier vivant : à quoi sert-elle ?',
        r: [
          'Signée chez le notaire, elle permet d’augmenter la part du conjoint survivant dans la succession et de lui laisser le choix entre plusieurs options au décès. Elle complète utilement l’assurance vie pour protéger le conjoint.',
        ],
      },
    ],
    sources: [
      { titre: 'Impots.gouv.fr : fiscalité de l’assurance vie au décès (article 990 I du CGI)', url: 'https://impots.gouv.fr/node/13935' },
      { titre: 'Code général des impôts, article 757 B (versements après 70 ans)' },
      { titre: 'Impots.gouv.fr : que puis-je donner à mes enfants et petits-enfants sans droits ?', url: 'https://www.impots.gouv.fr/particulier/questions/que-puis-je-donner-mes-enfants-petits-enfants-sans-avoir-payer-de-droits' },
      { titre: 'Service-public.gouv.fr : droits de donation, don d’une somme d’argent (vérifié le 1er janvier 2026)', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F36656' },
    ],
  },

  // ─── /entreprises/ ───────────────────────────────────────────────────────────
  entreprise: {
    id: 'mon-entreprise',
    titre: 'Assurer mon entreprise : vos questions',
    chapo: 'Multirisque professionnelle, RC pro, décennale : ce qui est obligatoire et ce qui est indispensable.',
    recherches: ['multirisque professionnelle obligatoire', 'multirisque professionnelle définition', 'rc pro', 'rc pro auto entrepreneur', 'rc pro micro entreprise', 'assurance décennale auto entrepreneur'],
    questions: [
      {
        q: 'Multirisque professionnelle : définition et obligation',
        r: [
          'La multirisque professionnelle regroupe dans un seul contrat l’assurance de vos locaux, de votre matériel et de vos marchandises, la perte d’exploitation après un sinistre et, le plus souvent, votre responsabilité civile.',
          'La loi ne l’impose pas. Mais un bail commercial exige presque toujours une assurance des locaux, et un incendie ou un dégât des eaux non couvert peut mettre une entreprise en péril.',
        ],
      },
      {
        q: 'RC pro : est-elle obligatoire pour un auto-entrepreneur ou une micro-entreprise ?',
        r: [
          'La responsabilité civile professionnelle (RC pro) couvre les dommages que votre activité cause à des clients ou à des tiers. Elle est obligatoire pour les professions réglementées : santé, droit, immobilier, tourisme, et le bâtiment avec la garantie décennale.',
          'L’obligation dépend du métier, pas du statut : un micro-entrepreneur y est soumis comme une société. Pour les autres activités, elle n’est pas imposée par la loi, mais vos clients peuvent l’exiger et une seule réclamation peut coûter plus cher que des années de cotisation.',
        ],
        lien: { href: '/conseils/assurance-decennale/', texte: 'Assurance décennale : qui doit la souscrire' },
      },
    ],
    sources: [
      { titre: 'Code des assurances, article L241-1 (obligation d’assurance décennale)' },
      { titre: 'Service-public.gouv.fr (Entreprendre) : assurances obligatoires selon l’activité' },
    ],
  },

  salaries: {
    id: 'mes-salaries',
    titre: 'Protéger mes salariés : vos questions',
    chapo: 'Mutuelle d’entreprise, CDD, départ du salarié, prévoyance : les obligations de l’employeur en 2026.',
    recherches: ['mutuelle entreprise obligatoire', 'mutuelle entreprise obligatoire ou pas', 'mutuelle entreprise cdd', 'mutuelle entreprise demission', 'mutuelle entreprise depart retraite', 'prévoyance collective obligatoire', 'prévoyance collective entreprise'],
    questions: [
      {
        q: 'Mutuelle d’entreprise : est-elle obligatoire ?',
        r: [
          'Oui. Tout employeur du secteur privé, entreprise ou association, doit proposer une complémentaire santé collective à ses salariés, quelle que soit leur ancienneté.',
          'Il doit en financer au moins 50 %, et le contrat doit respecter un niveau minimal de garanties (le « panier de soins »). Votre convention collective peut imposer davantage.',
        ],
      },
      {
        q: 'Mutuelle d’entreprise et CDD : le salarié peut-il refuser ?',
        r: [
          'L’adhésion est obligatoire pour les salariés en CDD comme en CDI, dès le premier jour. Certains peuvent toutefois demander par écrit une dispense : par exemple les CDD de moins de trois mois, ou les salariés déjà couverts par un contrat individuel, jusqu’à son échéance.',
        ],
      },
      {
        q: 'Démission, fin de contrat, départ à la retraite : que devient la mutuelle ?',
        r: [
          'Après une rupture du contrat qui ouvre droit au chômage, l’ancien salarié garde gratuitement sa mutuelle pendant la durée de son indemnisation, dans la limite de la durée de son dernier contrat et de 12 mois : c’est la portabilité. Une démission n’y donne droit que si elle est reconnue légitime par l’Assurance chômage.',
          'Au départ à la retraite, la loi Évin permet de conserver la même couverture à titre individuel. La cotisation est alors entièrement à la charge du retraité, avec un tarif encadré pendant les trois premières années.',
        ],
      },
      {
        q: 'Prévoyance collective : est-elle obligatoire ?',
        r: [
          'Pour les cadres et assimilés, oui : l’employeur doit cotiser au moins 1,50 % de leur rémunération dans la limite du plafond de la Sécurité sociale, en priorité pour une garantie décès (accord national interprofessionnel du 17 novembre 2017).',
          'Pour les non-cadres, l’obligation dépend de votre convention collective, qui fixe souvent des garanties minimales. Nous vérifions avec vous ce qu’elle impose, notamment dans les filières viticole et agricole.',
        ],
      },
    ],
    sources: [
      { titre: 'Entreprendre.service-public.gouv.fr : obligation de l’employeur en matière de complémentaire santé (vérifié le 20 janvier 2026)', url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F33754' },
      { titre: 'Service-public.gouv.fr : garder la mutuelle de l’employeur à la fin du contrat', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F20744' },
      { titre: 'Accord national interprofessionnel du 17 novembre 2017 relatif à la prévoyance des cadres' },
    ],
  },

  // ─── /passion/ ───────────────────────────────────────────────────────────────
  passion: {
    id: 'vos-questions',
    titre: 'Assurer ma passion : vos questions',
    chapo: 'Voiture de collection, camping-car, moto 125, bateau, trottinette : les règles à connaître avant de vous assurer.',
    recherches: ['assurance voiture de collection conditions', 'assurance voiture de collection a partir de quel age', 'assurance camping-car poids lourds', 'assurance moto 125', 'assurance bateau obligatoire', 'assurance bateau obligatoire ou pas', 'assurance trottinette électrique obligatoire'],
    questions: [
      {
        q: 'Assurance voiture de collection : à partir de quel âge et sous quelles conditions ?',
        r: [
          'Pour obtenir une carte grise « véhicule de collection », la voiture doit avoir au moins 30 ans, ne plus être produite et ne pas avoir été modifiée. Le contrôle technique n’est alors exigé que tous les cinq ans.',
          'Les contrats « collection » sont conçus pour un usage de loisir, avec des garanties adaptées à la valeur du véhicule : faites-la estimer et déclarez-la précisément.',
        ],
      },
      {
        q: 'Assurance camping-car poids lourd : quel permis faut-il ?',
        r: [
          'Le permis B suffit pour un camping-car dont le poids total autorisé en charge (PTAC) ne dépasse pas 3,5 tonnes. Au-delà, il faut le permis C1, sauf si votre permis B a été délivré avant le 20 janvier 1975.',
          'Vérifiez le PTAC sur la carte grise avant d’acheter : beaucoup de camping-cars dépassent 3,5 tonnes une fois chargés. L’assureur vous demandera ce poids et votre catégorie de permis.',
        ],
      },
      {
        q: 'Assurance moto 125 : faut-il un permis moto ?',
        r: [
          'Non, si vous avez le permis B depuis au moins deux ans et que vous avez suivi une formation pratique de 7 heures. Sinon, il faut le permis A1, accessible dès 16 ans.',
          'Conservez l’attestation de formation : elle peut vous être demandée lors d’un contrôle et par votre assureur.',
        ],
      },
      {
        q: 'Assurance bateau : est-elle obligatoire ou pas ?',
        r: [
          'En France, la loi n’impose pas d’assurance pour un bateau de plaisance, sauf pour les très grandes unités. Mais les ports et les sociétés de gardiennage exigent une attestation de responsabilité civile pour vous attribuer une place.',
          'À l’étranger, certains pays rendent la responsabilité civile obligatoire. Une formule plus complète couvre aussi votre bateau, son équipement et ses occupants.',
        ],
      },
      {
        q: 'Assurance trottinette électrique : est-elle obligatoire ?',
        r: [
          'Oui. Une trottinette électrique est un engin de déplacement personnel motorisé : comme une voiture, elle doit être assurée au minimum en responsabilité civile (article L211-1 du Code des assurances). Rouler sans assurance expose à une amende pouvant atteindre 3 750 €.',
          'La responsabilité civile de votre assurance habitation ne couvre pas ces engins : il faut un contrat spécifique.',
        ],
      },
    ],
    sources: [
      { titre: 'Service-public.gouv.fr : certificat d’immatriculation véhicule de collection (vérifié le 19 juin 2026)', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F1925' },
      { titre: 'Service-public.gouv.fr : quels véhicules peut-on conduire avec le permis B ?', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F12096' },
      { titre: 'Service-public.gouv.fr : conduire une moto 125 avec le permis B', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F45' },
      { titre: 'DGCCRF : assurance de la navigation de plaisance', url: 'https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/assurance-de-la-navigation-de-plaisance-quelles-sont-les-garanties' },
      { titre: 'Code des assurances, article L211-1 ; Code de la route, article L324-2' },
    ],
  },

  // ─── /particuliers/ ──────────────────────────────────────────────────────────
  famille: {
    id: 'ma-famille',
    titre: 'Assurer ma famille : vos questions',
    chapo: 'Assurance auto, habitation, prêt immobilier, santé : les réponses aux questions que les familles se posent le plus.',
    recherches: ['assurance auto jeune conducteur', 'assurance auto pas cher', 'assurance habitation etudiant', 'assurance emprunteur immobilier', 'assurance emprunteur définition', 'garantie accidents de la vie', 'mutuelle santé senior'],
    questions: [
      {
        q: 'Assurance auto jeune conducteur : pourquoi est-elle plus chère ?',
        r: [
          'Pendant ses premières années de permis, un conducteur peut se voir appliquer une surprime. Le Code des assurances la plafonne à 100 % la première année, et à 50 % si le permis a été obtenu après la conduite accompagnée.',
          'Elle est divisée par deux après chaque année sans accident responsable, puis disparaît. Être désigné comme conducteur secondaire sur la voiture d’un parent permet aussi d’acquérir de l’expérience aux yeux des assureurs.',
        ],
      },
      {
        q: 'Assurance auto moins chère : qu’est-ce qui fait varier le prix ?',
        r: [
          'Le prix dépend du véhicule, de son usage et du kilométrage, du lieu de stationnement, de votre coefficient bonus-malus et du niveau de garanties et de franchises choisi.',
          'Le plus efficace est d’ajuster les garanties à la valeur réelle de la voiture et de regrouper vos contrats : nous comparons avec vous ce que vous payez et ce que vous êtes réellement couvert.',
        ],
      },
      {
        q: 'Assurance habitation étudiant : est-elle obligatoire ?',
        r: [
          'Oui. Tout locataire, étudiant compris, doit assurer son logement au minimum contre les risques locatifs : incendie, explosion et dégât des eaux. Le propriétaire peut demander l’attestation à la remise des clés, puis chaque année.',
          'Une multirisque habitation ajoute la protection de vos affaires et la responsabilité civile vie privée, souvent utile pour un étudiant.',
        ],
      },
      {
        q: 'Assurance emprunteur pour un prêt immobilier : peut-on en changer ?',
        r: [
          'Oui. Depuis la loi Lemoine de 2022, vous pouvez changer d’assurance de prêt immobilier à tout moment et sans frais, si le nouveau contrat offre des garanties au moins équivalentes à celles exigées par la banque.',
          'Le questionnaire de santé est supprimé si la part assurée ne dépasse pas 200 000 € par personne et si le prêt se termine avant vos 60 ans.',
        ],
      },
      {
        q: 'Garantie accidents de la vie : à quoi sert-elle ?',
        r: [
          'Elle indemnise les accidents de la vie privée qui n’ont pas de responsable : une chute dans l’escalier, un accident de bricolage ou de sport. Ce sont les accidents les plus fréquents, et les moins bien couverts par les autres contrats.',
          'Elle prend en charge les séquelles à partir d’un seuil d’invalidité fixé au contrat : c’est le point à comparer avant de choisir.',
        ],
      },
      {
        q: 'Mutuelle santé senior : comment rester bien couvert à la retraite ?',
        r: [
          'Si vous aviez une mutuelle d’entreprise, la loi Évin vous permet de la conserver à titre individuel au départ à la retraite, avec un tarif encadré pendant trois ans.',
          'Sinon, choisissez les garanties selon vos besoins réels : optique, dentaire, audiologie et hospitalisation pèsent davantage avec l’âge.',
        ],
      },
    ],
    sources: [
      { titre: 'Code des assurances, article A121-1-1 (surprime des conducteurs novices)' },
      { titre: 'Service-public.gouv.fr : assurance habitation du locataire', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F1349' },
      { titre: 'Loi n° 2022-270 du 28 février 2022 (loi Lemoine)' },
      { titre: 'Loi n° 89-1009 du 31 décembre 1989 (loi Évin), article 4' },
    ],
  },
};

export const faqJsonLd = (themes: Theme[], autres: { q: string; r: string }[] = []) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    ...themes.flatMap((t) => t.questions.map((x) => ({ q: x.q, r: x.r.join(' ') }))),
    ...autres,
  ].map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.r } })),
});
