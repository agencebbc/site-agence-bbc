// Questionnaires de demande de devis : un par risque (pages produit) et un par univers.
// Chaque réponse arrive dans Netlify Forms (formulaire « nom »), avec une notification par e-mail à l'agence.
// La dernière étape, commune à tous, recueille les coordonnées (voir Questionnaire.astro).
//
// Règles :
// - Aucune question sur l'état de santé (donnée sensible) : elle se traite en rendez-vous.
// - `si` : la question ne s'affiche que si une réponse précédente fait partie des valeurs indiquées.
// - Un `nom` de champ ne sert qu'une fois par questionnaire.

export type Champ = {
  nom: string;
  label: string;
  requis?: boolean;
  placeholder?: string;
  type?: 'text' | 'number' | 'date' | 'email' | 'tel';
  min?: number;
  max?: number;
  unite?: string;
  autocomplete?: string;
};
export type Condition = { nom: string; valeurs: string[] };
type Base = { question: string; aide?: string; si?: Condition };
export type Question =
  | (Base & { type: 'choix'; nom: string; options: string[] })
  | (Base & { type: 'multi'; nom: string; options: string[] })
  | (Base & { type: 'texte'; champs: Champ[] });

export type Questionnaire = { nom: string; titre: string; intro: string; sujet: string; produit?: string; questions: Question[] };

const annee = new Date().getFullYear();

// ---------- Questions réutilisées ----------
const SINISTRES_3_ANS = (nom = 'sinistres'): Question => ({
  type: 'choix', nom, question: 'Combien de sinistres avez-vous déclarés ces 3 dernières années ?',
  aide: 'Tous types confondus, responsables ou non.',
  options: ['Aucun', '1', '2', '3 ou plus'],
});
const RESILIATION: Question = {
  type: 'choix', nom: 'resiliation', question: 'Un assureur a-t-il résilié l’un de vos contrats ces 3 dernières années ?',
  options: ['Non', 'Oui, après des sinistres', 'Oui, pour non-paiement', 'Oui, pour un autre motif'],
};
const ECHEANCE: Question = {
  type: 'choix', nom: 'echeance', question: 'Quand votre contrat actuel arrive-t-il à échéance ?',
  aide: 'Après un an de contrat, la plupart des assurances auto, habitation et santé se résilient à tout moment.',
  options: ['Dans moins d’un mois', 'Dans 1 à 3 mois', 'Dans plus de 3 mois', 'Je n’ai pas de contrat', 'Je ne sais pas'],
};
const STATIONNEMENT: Question = {
  type: 'choix', nom: 'stationnement', question: 'Où stationne-t-il la nuit ?',
  options: ['Garage fermé individuel', 'Parking fermé collectif', 'Cour ou parking privé ouvert', 'Dans la rue'],
};
const CONDUCTEUR: Question = {
  type: 'texte', question: 'Le conducteur principal',
  champs: [
    { nom: 'naissance-conducteur', label: 'Date de naissance', type: 'date', requis: true, autocomplete: 'bday' },
    { nom: 'date-permis', label: 'Date d’obtention du permis', type: 'date', requis: true },
  ],
};

export const QUESTIONNAIRES = {
  // ======================= PARTICULIERS : un questionnaire par risque =======================
  'assurance-auto': {
    nom: 'devis-auto', sujet: 'particuliers', produit: 'Assurance auto',
    titre: 'Votre devis assurance auto',
    intro: 'Quelques questions sur votre véhicule et vos besoins : un conseiller vous rappelle avec une proposition chiffrée.',
    questions: [
      { type: 'choix', nom: 'projet', question: 'Quel est votre projet ?', options: ['Assurer un véhicule que je viens d’acheter', 'Changer d’assurance pour mon véhicule', 'Assurer un jeune conducteur', 'Faire vérifier mon contrat actuel'] },
      { type: 'texte', question: 'Votre véhicule', aide: 'Les informations figurent sur la carte grise.', champs: [
        { nom: 'marque', label: 'Marque', requis: true, placeholder: 'Peugeot' },
        { nom: 'modele', label: 'Modèle et version', requis: true, placeholder: '208 1.2 PureTech 100' },
        { nom: 'mise-en-circulation', label: 'Année de 1re mise en circulation', type: 'number', min: 1950, max: annee + 1, requis: true, placeholder: String(annee - 4) },
        { nom: 'immatriculation', label: 'Immatriculation (facultatif)', placeholder: 'AB-123-CD' },
      ] },
      { type: 'choix', nom: 'energie', question: 'Quelle est sa motorisation ?', options: ['Essence', 'Diesel', 'Hybride', 'Électrique', 'GPL ou autre'] },
      { type: 'choix', nom: 'financement', question: 'Comment est-il financé ?', options: ['Payé comptant', 'Crédit auto', 'Location avec option d’achat (LOA)', 'Location longue durée (LLD)'] },
      { type: 'choix', nom: 'usage', question: 'Quel usage en faites-vous ?', options: ['Privé uniquement', 'Privé et trajets domicile-travail', 'Professionnel occasionnel', 'Professionnel régulier (tournées, clients)'] },
      { type: 'choix', nom: 'kilometrage', question: 'Combien de kilomètres parcourez-vous par an ?', options: ['Moins de 8 000 km', '8 000 à 15 000 km', '15 000 à 25 000 km', 'Plus de 25 000 km'] },
      STATIONNEMENT,
      CONDUCTEUR,
      { type: 'choix', nom: 'conducteur-secondaire', question: 'Y a-t-il un conducteur secondaire ?', options: ['Non', 'Oui, mon conjoint', 'Oui, un enfant jeune conducteur', 'Oui, une autre personne'] },
      { type: 'texte', question: 'Le conducteur secondaire', si: { nom: 'conducteur-secondaire', valeurs: ['Oui, mon conjoint', 'Oui, un enfant jeune conducteur', 'Oui, une autre personne'] }, champs: [
        { nom: 'naissance-conducteur-2', label: 'Date de naissance', type: 'date' },
        { nom: 'date-permis-2', label: 'Date d’obtention du permis', type: 'date' },
      ] },
      { type: 'choix', nom: 'conduite-accompagnee', question: 'Le jeune conducteur a-t-il suivi la conduite accompagnée ?', si: { nom: 'projet', valeurs: ['Assurer un jeune conducteur'] }, options: ['Oui', 'Non'] },
      { type: 'choix', nom: 'assure-depuis', question: 'Depuis combien de temps êtes-vous assuré en auto à votre nom ?', options: ['Jamais', 'Moins de 3 ans', '3 à 10 ans', 'Plus de 10 ans'] },
      { type: 'choix', nom: 'bonus', question: 'Quel est votre coefficient bonus-malus ?', aide: 'Il figure sur votre relevé d’information ou votre avis d’échéance.', options: ['0,50 (bonus maximal)', '0,51 à 0,75', '0,76 à 0,99', '1 ou plus', 'Je ne sais pas'] },
      SINISTRES_3_ANS(),
      RESILIATION,
      { type: 'choix', nom: 'formule', question: 'Quelle formule envisagez-vous ?', options: ['Au tiers', 'Tiers + vol, incendie, bris de glace', 'Tous risques', 'Je souhaite un conseil'] },
      { type: 'multi', nom: 'options', question: 'Quelles garanties vous intéressent ?', aide: 'Plusieurs réponses possibles.', options: ['Garantie du conducteur renforcée', 'Assistance dès 0 km', 'Véhicule de remplacement', 'Valeur à neuf', 'Contenu et accessoires', 'Protection juridique'] },
      ECHEANCE,
    ],
  },

  'assurance-moto-scooter': {
    nom: 'devis-moto', sujet: 'particuliers', produit: 'Assurance moto et scooter',
    titre: 'Votre devis assurance moto ou scooter',
    intro: 'Votre deux-roues, votre expérience et vos besoins : un conseiller vous rappelle avec une proposition.',
    questions: [
      { type: 'choix', nom: 'type-deux-roues', question: 'Que souhaitez-vous assurer ?', options: ['Scooter ou cyclomoteur 50 cm³', 'Scooter ou moto 125 cm³', 'Moto de plus de 125 cm³', 'Trois-roues', 'Quad', 'Moto de collection'] },
      { type: 'texte', question: 'Votre deux-roues', champs: [
        { nom: 'marque', label: 'Marque', requis: true, placeholder: 'Yamaha' },
        { nom: 'modele', label: 'Modèle', requis: true, placeholder: 'MT-07' },
        { nom: 'mise-en-circulation', label: 'Année de 1re mise en circulation', type: 'number', min: 1950, max: annee + 1, requis: true },
        { nom: 'cylindree', label: 'Cylindrée', type: 'number', min: 49, max: 2500, unite: 'cm³' },
      ] },
      { type: 'choix', nom: 'usage', question: 'Comment l’utilisez-vous ?', options: ['Trajets quotidiens', 'Balades le week-end', 'Voyages', 'Usage professionnel'] },
      { type: 'choix', nom: 'kilometrage', question: 'Combien de kilomètres par an ?', options: ['Moins de 3 000 km', '3 000 à 8 000 km', '8 000 à 15 000 km', 'Plus de 15 000 km'] },
      STATIONNEMENT,
      { type: 'multi', nom: 'antivol', question: 'Quelles protections contre le vol ?', aide: 'Plusieurs réponses possibles.', options: ['Antivol homologué (U, chaîne)', 'Traceur GPS', 'Alarme', 'Marquage', 'Aucune'] },
      CONDUCTEUR,
      { type: 'choix', nom: 'permis', question: 'Quel permis avez-vous ?', options: ['AM (ex-BSR)', 'A1', 'A2', 'A', 'B + formation 7 heures'] },
      { type: 'choix', nom: 'experience', question: 'Depuis combien de temps êtes-vous assuré en deux-roues à votre nom ?', options: ['Jamais', 'Moins de 2 ans', '2 à 5 ans', 'Plus de 5 ans'] },
      { type: 'choix', nom: 'bonus', question: 'Votre coefficient bonus-malus moto (ou auto)', options: ['0,50 (bonus maximal)', '0,51 à 0,75', '0,76 à 0,99', '1 ou plus', 'Je ne sais pas'] },
      SINISTRES_3_ANS(),
      RESILIATION,
      { type: 'choix', nom: 'formule', question: 'Quelle formule envisagez-vous ?', options: ['Au tiers', 'Tiers + vol et incendie', 'Tous risques', 'Je souhaite un conseil'] },
      { type: 'choix', nom: 'equipement', question: 'Valeur de votre équipement (casque, blouson, gants, airbag…)', options: ['Moins de 500 €', '500 à 1 500 €', '1 500 à 3 000 €', 'Plus de 3 000 €'] },
      { type: 'multi', nom: 'options', question: 'Quelles garanties vous intéressent ?', aide: 'Plusieurs réponses possibles.', options: ['Garantie du pilote renforcée', 'Équipement du motard', 'Assistance dès 0 km', 'Formule hivernage', 'Passager', 'Protection juridique'] },
      ECHEANCE,
    ],
  },

  'assurance-habitation': {
    nom: 'devis-habitation', sujet: 'particuliers', produit: 'Assurance habitation',
    titre: 'Votre devis assurance habitation',
    intro: 'Votre logement, vos biens et vos besoins : un conseiller vous rappelle avec une proposition adaptée.',
    questions: [
      { type: 'choix', nom: 'statut', question: 'Vous êtes…', options: ['Propriétaire', 'Copropriétaire', 'Locataire', 'Occupant à titre gratuit'] },
      { type: 'choix', nom: 'type-logement', question: 'Quel type de logement ?', options: ['Maison', 'Appartement'] },
      { type: 'choix', nom: 'occupation', question: 'Comment l’occupez-vous ?', options: ['Résidence principale', 'Résidence secondaire', 'Résidence principale louée en saisonnier une partie de l’année', 'Résidence secondaire louée en saisonnier'] },
      { type: 'texte', question: 'Votre logement', champs: [
        { nom: 'commune-logement', label: 'Commune du logement', requis: true, placeholder: 'Narbonne' },
        { nom: 'pieces', label: 'Nombre de pièces principales', type: 'number', min: 1, max: 30, requis: true },
        { nom: 'surface', label: 'Surface habitable', type: 'number', min: 9, max: 2000, unite: 'm²', requis: true },
        { nom: 'annee-construction', label: 'Année de construction (approximative)', type: 'number', min: 1500, max: annee + 1 },
      ] },
      { type: 'choix', nom: 'etage', question: 'À quel étage se trouve l’appartement ?', si: { nom: 'type-logement', valeurs: ['Appartement'] }, options: ['Rez-de-chaussée', 'Étage intermédiaire', 'Dernier étage'] },
      { type: 'multi', nom: 'dependances', question: 'Le logement comprend-il… ?', aide: 'Plusieurs réponses possibles.', options: ['Garage', 'Cave ou cellier', 'Piscine', 'Véranda', 'Abri de jardin', 'Panneaux solaires', 'Aucun de ces éléments'] },
      { type: 'texte', question: 'Surface des dépendances', aide: 'Garage, cave, abri : une estimation suffit.', si: { nom: 'dependances', valeurs: ['Garage', 'Cave ou cellier', 'Véranda', 'Abri de jardin'] }, champs: [
        { nom: 'surface-dependances', label: 'Surface totale des dépendances', type: 'number', min: 1, max: 2000, unite: 'm²' },
      ] },
      { type: 'choix', nom: 'occupants', question: 'Combien de personnes vivent dans le logement ?', options: ['1', '2', '3 ou 4', '5 ou plus'] },
      { type: 'choix', nom: 'mobilier', question: 'À combien estimez-vous vos biens (meubles, électroménager, vêtements…) ?', aide: 'Au prix où vous les rachèteriez aujourd’hui.', options: ['Moins de 15 000 €', '15 000 à 30 000 €', '30 000 à 60 000 €', 'Plus de 60 000 €', 'Je souhaite un conseil'] },
      { type: 'choix', nom: 'objets-valeur', question: 'Avez-vous des objets de valeur (bijoux, tableaux, montres…) ?', options: ['Non', 'Oui, moins de 10 000 €', 'Oui, 10 000 à 30 000 €', 'Oui, plus de 30 000 €'] },
      { type: 'multi', nom: 'protections', question: 'Quelles protections contre le vol ?', aide: 'Plusieurs réponses possibles.', options: ['Alarme', 'Porte blindée ou serrure 3 points', 'Volets sur les ouvertures', 'Télésurveillance', 'Aucune'] },
      SINISTRES_3_ANS(),
      RESILIATION,
      { type: 'multi', nom: 'options', question: 'Quelles garanties vous intéressent ?', aide: 'Plusieurs réponses possibles.', options: ['Rééquipement à neuf', 'Dommages électriques', 'Jardin et piscine', 'Assurance scolaire', 'Protection juridique', 'Assistance au domicile'] },
      ECHEANCE,
    ],
  },

  'assurance-proprietaire-non-occupant': {
    nom: 'devis-pno', sujet: 'particuliers', produit: 'Propriétaire non occupant',
    titre: 'Votre devis propriétaire non occupant',
    intro: 'Décrivez le ou les biens que vous louez : un conseiller vous rappelle avec une proposition.',
    questions: [
      { type: 'choix', nom: 'nombre-biens', question: 'Combien de biens souhaitez-vous assurer ?', options: ['1', '2 ou 3', '4 à 9', '10 ou plus'] },
      { type: 'choix', nom: 'type-bien', question: 'De quel type de bien s’agit-il ?', aide: 'S’il y en a plusieurs, choisissez le principal.', options: ['Appartement en copropriété', 'Maison', 'Immeuble entier', 'Local commercial ou professionnel'] },
      { type: 'choix', nom: 'type-location', question: 'Comment est-il loué ?', options: ['Location nue', 'Location meublée', 'Location saisonnière', 'Il est vide actuellement'] },
      { type: 'texte', question: 'Le bien', champs: [
        { nom: 'commune-bien', label: 'Commune du bien', requis: true, placeholder: 'Narbonne' },
        { nom: 'surface', label: 'Surface', type: 'number', min: 9, max: 5000, unite: 'm²', requis: true },
        { nom: 'pieces', label: 'Nombre de pièces', type: 'number', min: 1, max: 100 },
        { nom: 'annee-construction', label: 'Année de construction (approximative)', type: 'number', min: 1500, max: annee + 1 },
      ] },
      { type: 'choix', nom: 'loyer', question: 'Quel est le loyer mensuel, charges comprises ?', si: { nom: 'type-location', valeurs: ['Location nue', 'Location meublée'] }, options: ['Moins de 500 €', '500 à 800 €', '800 à 1 200 €', 'Plus de 1 200 €'] },
      { type: 'choix', nom: 'mobilier-loue', question: 'Valeur du mobilier mis à disposition', si: { nom: 'type-location', valeurs: ['Location meublée', 'Location saisonnière'] }, options: ['Moins de 5 000 €', '5 000 à 15 000 €', '15 000 à 30 000 €', 'Plus de 30 000 €'] },
      { type: 'choix', nom: 'assure-actuellement', question: 'Le bien est-il assuré aujourd’hui en PNO ?', options: ['Oui', 'Non', 'Je ne sais pas'] },
      SINISTRES_3_ANS(),
      { type: 'multi', nom: 'options', question: 'Quelles garanties vous intéressent ?', aide: 'Plusieurs réponses possibles.', options: ['Loyers impayés', 'Perte de loyers après sinistre', 'Protection juridique du bailleur', 'Vol et vandalisme logement vide', 'Mobilier du meublé'] },
      ECHEANCE,
    ],
  },

  'complementaire-sante': {
    nom: 'devis-sante', sujet: 'particuliers', produit: 'Complémentaire santé',
    titre: 'Votre devis complémentaire santé',
    intro: 'Votre situation et vos priorités de remboursement : un conseiller vous rappelle avec une proposition sur mesure.',
    questions: [
      { type: 'choix', nom: 'csp', question: 'Quelle est votre situation professionnelle ?', options: ['Salarié du privé', 'Fonctionnaire', 'Travailleur indépendant, artisan, commerçant', 'Profession libérale', 'Exploitant agricole ou viticulteur', 'Retraité', 'Étudiant', 'Sans activité'] },
      { type: 'choix', nom: 'mutuelle-entreprise', question: 'Bénéficiez-vous de la mutuelle de votre entreprise ?', si: { nom: 'csp', valeurs: ['Salarié du privé', 'Fonctionnaire'] }, options: ['Oui, je cherche une surcomplémentaire', 'Oui, mais elle prend fin bientôt', 'Non, j’en suis dispensé', 'Non'] },
      { type: 'choix', nom: 'regime', question: 'Quel est votre régime obligatoire ?', options: ['Régime général (CPAM)', 'Régime agricole (MSA)', 'Régime d’Alsace-Moselle', 'Autre ou je ne sais pas'] },
      { type: 'choix', nom: 'personnes', question: 'Qui souhaitez-vous assurer ?', options: ['Moi seul', 'Mon conjoint et moi', 'Ma famille avec enfants', 'Moi et mes enfants'] },
      { type: 'texte', question: 'Les dates de naissance', aide: 'L’âge des personnes assurées détermine le tarif.', champs: [
        { nom: 'naissance', label: 'Votre date de naissance', type: 'date', requis: true, autocomplete: 'bday' },
        { nom: 'naissance-conjoint', label: 'Date de naissance du conjoint', type: 'date' },
        { nom: 'nombre-enfants', label: 'Nombre d’enfants à assurer', type: 'number', min: 0, max: 12 },
        { nom: 'age-enfants', label: 'Âge des enfants', placeholder: '4, 9 et 15 ans' },
      ] },
      { type: 'multi', nom: 'priorites', question: 'Quels postes sont prioritaires pour vous ?', aide: 'Plusieurs réponses possibles.', options: ['Hospitalisation', 'Consultations et spécialistes', 'Dépassements d’honoraires', 'Optique', 'Dentaire', 'Orthodontie', 'Audition', 'Médecines douces', 'Maternité', 'Cures thermales'] },
      { type: 'choix', nom: 'niveau', question: 'Quel niveau de couverture recherchez-vous ?', options: ['Essentiel : hospitalisation et soins courants', 'Équilibré', 'Renforcé sur l’optique et le dentaire', 'Le plus complet possible'] },
      { type: 'choix', nom: 'couverture-actuelle', question: 'Avez-vous une complémentaire santé aujourd’hui ?', options: ['Oui, un contrat individuel', 'Oui, un contrat d’entreprise', 'Oui, la Complémentaire santé solidaire', 'Non'] },
      { type: 'choix', nom: 'anciennete-contrat', question: 'Depuis combien de temps avez-vous ce contrat ?', aide: 'Après un an, il se résilie à tout moment, sans frais.', si: { nom: 'couverture-actuelle', valeurs: ['Oui, un contrat individuel'] }, options: ['Moins d’un an', 'Plus d’un an'] },
      { type: 'choix', nom: 'budget', question: 'Quel budget mensuel envisagez-vous pour l’ensemble du foyer ?', options: ['Moins de 50 €', '50 à 100 €', '100 à 200 €', '200 à 300 €', 'Plus de 300 €', 'Je souhaite un conseil'] },
      { type: 'choix', nom: 'date-effet', question: 'Pour quand souhaitez-vous être couvert ?', options: ['Dès que possible', 'Dans le mois', 'Dans 1 à 3 mois', 'Je compare simplement'] },
    ],
  },

  prevoyance: {
    nom: 'devis-prevoyance', sujet: 'particuliers', produit: 'Prévoyance',
    titre: 'Votre étude prévoyance',
    intro: 'Votre activité, vos revenus et votre famille : un conseiller prépare une étude de vos besoins.',
    questions: [
      { type: 'choix', nom: 'csp', question: 'Quelle est votre situation professionnelle ?', options: ['Salarié non cadre', 'Salarié cadre', 'Travailleur indépendant, artisan, commerçant', 'Profession libérale', 'Dirigeant assimilé salarié (SAS)', 'Exploitant agricole ou viticulteur', 'Fonctionnaire'] },
      { type: 'texte', question: 'Votre profil', champs: [
        { nom: 'profession', label: 'Profession exercée', requis: true, placeholder: 'Infirmière libérale, plombier, comptable…' },
        { nom: 'naissance', label: 'Date de naissance', type: 'date', requis: true, autocomplete: 'bday' },
        { nom: 'debut-activite', label: 'Année de début de l’activité actuelle', type: 'number', min: 1960, max: annee },
      ] },
      { type: 'choix', nom: 'revenus', question: 'Quels sont vos revenus professionnels nets annuels ?', options: ['Moins de 25 000 €', '25 000 à 40 000 €', '40 000 à 60 000 €', '60 000 à 100 000 €', 'Plus de 100 000 €', 'Je préfère en parler'] },
      { type: 'choix', nom: 'statut-fiscal', question: 'Quel est votre régime d’imposition ?', si: { nom: 'csp', valeurs: ['Travailleur indépendant, artisan, commerçant', 'Profession libérale', 'Exploitant agricole ou viticulteur'] }, options: ['Micro-entreprise', 'Réel (BIC, BNC ou BA)', 'Société à l’IS', 'Je ne sais pas'] },
      { type: 'choix', nom: 'famille', question: 'Votre situation familiale', options: ['Célibataire', 'En couple sans enfant', 'En couple avec enfants', 'Parent seul avec enfants'] },
      { type: 'texte', question: 'Vos enfants à charge', si: { nom: 'famille', valeurs: ['En couple avec enfants', 'Parent seul avec enfants'] }, champs: [
        { nom: 'nombre-enfants', label: 'Nombre d’enfants à charge', type: 'number', min: 1, max: 12 },
        { nom: 'age-enfants', label: 'Âge des enfants', placeholder: '6 et 11 ans' },
      ] },
      { type: 'choix', nom: 'revenus-conjoint', question: 'Votre conjoint a-t-il des revenus ?', si: { nom: 'famille', valeurs: ['En couple sans enfant', 'En couple avec enfants'] }, options: ['Oui, supérieurs aux miens', 'Oui, comparables', 'Oui, inférieurs', 'Non'] },
      { type: 'choix', nom: 'credits', question: 'Avez-vous des crédits en cours ?', options: ['Crédit immobilier', 'Crédit professionnel', 'Les deux', 'Aucun'] },
      { type: 'choix', nom: 'reserve', question: 'Combien de temps pourriez-vous vivre sur votre épargne sans revenu ?', options: ['Moins d’un mois', '1 à 3 mois', '3 à 6 mois', 'Plus de 6 mois'] },
      { type: 'multi', nom: 'garanties', question: 'Quelles protections recherchez-vous ?', aide: 'Plusieurs réponses possibles.', options: ['Arrêt de travail (indemnités journalières)', 'Invalidité', 'Capital décès', 'Rente éducation', 'Rente de conjoint', 'Frais professionnels', 'Obsèques'] },
      { type: 'choix', nom: 'couverture-actuelle', question: 'Êtes-vous déjà couvert en prévoyance ?', options: ['Oui, par mon entreprise', 'Oui, contrat individuel', 'Non', 'Je ne sais pas'] },
    ],
  },

  'garantie-accidents-de-la-vie': {
    nom: 'devis-gav', sujet: 'particuliers', produit: 'Garantie des accidents de la vie',
    titre: 'Votre devis garantie des accidents de la vie',
    intro: 'Votre famille et vos activités : un conseiller vous rappelle avec une proposition.',
    questions: [
      { type: 'choix', nom: 'personnes', question: 'Qui souhaitez-vous protéger ?', options: ['Moi seul', 'Mon conjoint et moi', 'Ma famille avec enfants', 'Moi et mes enfants'] },
      { type: 'texte', question: 'Les personnes à assurer', champs: [
        { nom: 'naissance', label: 'Votre date de naissance', type: 'date', requis: true, autocomplete: 'bday' },
        { nom: 'naissance-conjoint', label: 'Date de naissance du conjoint', type: 'date' },
        { nom: 'nombre-enfants', label: 'Nombre d’enfants', type: 'number', min: 0, max: 12 },
        { nom: 'age-enfants', label: 'Âge des enfants', placeholder: '3 et 8 ans' },
      ] },
      { type: 'choix', nom: 'csp', question: 'Votre situation professionnelle', options: ['Salarié', 'Indépendant ou profession libérale', 'Retraité', 'Étudiant', 'Sans activité'] },
      { type: 'multi', nom: 'activites', question: 'Quelles activités pratiquez-vous en famille ?', aide: 'Plusieurs réponses possibles.', options: ['Bricolage, jardinage', 'Vélo', 'Ski et sports de montagne', 'Sports nautiques, plongée', 'Équitation', 'Sports de combat', 'Sports mécaniques', 'Aucune en particulier'] },
      { type: 'choix', nom: 'seuil', question: 'À partir de quel niveau de séquelles souhaitez-vous être indemnisé ?', aide: 'Plus le seuil est bas, plus d’accidents sont couverts.', options: ['Dès 5 %', 'Dès 10 %', 'Dès 30 %', 'Je souhaite un conseil'] },
      { type: 'choix', nom: 'couverture-actuelle', question: 'Avez-vous déjà une protection de ce type ?', options: ['Oui, une GAV', 'Une assurance scolaire seulement', 'Une individuelle accident', 'Non', 'Je ne sais pas'] },
    ],
  },

  'assurance-emprunteur': {
    nom: 'devis-emprunteur', sujet: 'particuliers', produit: 'Assurance de prêt',
    titre: 'Votre étude assurance de prêt',
    intro: 'Votre prêt et votre profil : un conseiller compare les garanties et vous rappelle avec une proposition.',
    questions: [
      { type: 'choix', nom: 'projet', question: 'Quel est votre projet ?', options: ['Nouveau prêt immobilier', 'Changer l’assurance d’un prêt en cours', 'Renégocier ou racheter un prêt'] },
      { type: 'choix', nom: 'bien', question: 'Le prêt finance…', options: ['Ma résidence principale', 'Une résidence secondaire', 'Un investissement locatif', 'Un local professionnel'] },
      { type: 'texte', question: 'Votre prêt', aide: 'Les montants figurent sur l’offre de prêt ou le tableau d’amortissement.', champs: [
        { nom: 'montant', label: 'Montant emprunté', type: 'number', min: 1000, max: 10000000, unite: '€', requis: true },
        { nom: 'duree', label: 'Durée du prêt', type: 'number', min: 1, max: 35, unite: 'ans', requis: true },
        { nom: 'taux', label: 'Taux du crédit (facultatif)', placeholder: '3,45 %' },
        { nom: 'date-pret', label: 'Date de signature (ou prévue)', type: 'date' },
      ] },
      { type: 'texte', question: 'Votre prêt en cours', si: { nom: 'projet', valeurs: ['Changer l’assurance d’un prêt en cours', 'Renégocier ou racheter un prêt'] }, champs: [
        { nom: 'banque', label: 'Banque prêteuse', placeholder: 'Nom de la banque' },
        { nom: 'capital-restant', label: 'Capital restant dû', type: 'number', min: 0, max: 10000000, unite: '€' },
        { nom: 'cout-assurance', label: 'Coût mensuel actuel de l’assurance', type: 'number', min: 0, max: 5000, unite: '€' },
      ] },
      { type: 'choix', nom: 'contrat-actuel', question: 'Votre assurance actuelle est…', si: { nom: 'projet', valeurs: ['Changer l’assurance d’un prêt en cours', 'Renégocier ou racheter un prêt'] }, options: ['Le contrat de la banque', 'Un contrat externe (délégation)', 'Je ne sais pas'] },
      { type: 'choix', nom: 'emprunteurs', question: 'Combien d’emprunteurs ?', options: ['Un seul', 'Deux'] },
      { type: 'texte', question: 'Premier emprunteur', champs: [
        { nom: 'naissance', label: 'Date de naissance', type: 'date', requis: true, autocomplete: 'bday' },
        { nom: 'profession', label: 'Profession', requis: true },
      ] },
      { type: 'texte', question: 'Second emprunteur', si: { nom: 'emprunteurs', valeurs: ['Deux'] }, champs: [
        { nom: 'naissance-2', label: 'Date de naissance', type: 'date' },
        { nom: 'profession-2', label: 'Profession' },
      ] },
      { type: 'choix', nom: 'quotites', question: 'Quelle répartition de la couverture (quotités) ?', si: { nom: 'emprunteurs', valeurs: ['Deux'] }, options: ['50 % / 50 %', '100 % / 100 %', 'Une autre répartition', 'Je souhaite un conseil'] },
      { type: 'multi', nom: 'risques', question: 'Êtes-vous concerné par… ?', aide: 'Ces éléments influent sur les garanties proposées. Plusieurs réponses possibles.', options: ['Déplacements professionnels fréquents', 'Travail manuel ou en hauteur', 'Sport à risque (plongée, sports aériens…)', 'Rien de tout cela'] },
      { type: 'multi', nom: 'garanties', question: 'Quelles garanties souhaitez-vous ?', aide: 'Plusieurs réponses possibles.', options: ['Décès et perte d’autonomie', 'Invalidité', 'Arrêt de travail', 'Couverture du dos et des affections psychiques', 'Perte d’emploi', 'Je souhaite un conseil'] },
    ],
  },

  'protection-juridique': {
    nom: 'devis-protection-juridique', sujet: 'particuliers', produit: 'Protection juridique',
    titre: 'Votre devis protection juridique',
    intro: 'Votre situation et les domaines à couvrir : un conseiller vous rappelle avec une proposition.',
    questions: [
      { type: 'choix', nom: 'statut', question: 'Vous êtes…', options: ['Locataire', 'Propriétaire occupant', 'Propriétaire bailleur', 'Hébergé'] },
      { type: 'choix', nom: 'csp', question: 'Votre situation professionnelle', options: ['Salarié', 'Fonctionnaire', 'Indépendant ou profession libérale', 'Retraité', 'Étudiant', 'Sans activité'] },
      { type: 'choix', nom: 'personnes', question: 'Qui souhaitez-vous protéger ?', options: ['Moi seul', 'Tout mon foyer'] },
      { type: 'multi', nom: 'domaines', question: 'Quels domaines vous importent ?', aide: 'Plusieurs réponses possibles.', options: ['Consommation et achats', 'Travaux et artisans', 'Voisinage', 'Logement (bail, copropriété)', 'Travail (litige avec l’employeur)', 'Santé et accidents médicaux', 'Succession', 'Internet et e-réputation', 'Véhicule'] },
      { type: 'choix', nom: 'litige', question: 'Avez-vous un litige en ce moment ?', aide: 'Un contrat ne couvre que les litiges nés après sa souscription : un conseiller vous orientera dans tous les cas.', options: ['Non, je veux être protégé', 'Oui, un litige commence', 'Oui, un litige est en cours'] },
      { type: 'choix', nom: 'travaux', question: 'Prévoyez-vous des travaux dans les 12 prochains mois ?', options: ['Oui', 'Non', 'Peut-être'] },
      { type: 'choix', nom: 'couverture-actuelle', question: 'Avez-vous déjà une protection juridique ?', options: ['Oui, dans mon contrat habitation', 'Oui, un contrat dédié', 'Non', 'Je ne sais pas'] },
    ],
  },

  // ======================= UNIVERS =======================
  particuliers: {
    nom: 'devis-particuliers',
    sujet: 'particuliers',
    titre: 'Votre devis en 1 minute',
    intro: 'Dites-nous ce que vous souhaitez assurer, puis un conseiller vous rappelle avec une proposition.',
    questions: [
      { type: 'multi', nom: 'besoin', question: 'Que souhaitez-vous assurer ?', aide: 'Plusieurs réponses possibles.', options: ['Ma voiture', 'Ma moto ou mon scooter', 'Mon logement', 'Un logement que je loue', 'Ma santé', 'Mes revenus et ma famille (prévoyance)', 'Les accidents de la vie', 'Mon prêt immobilier', 'Mes litiges (protection juridique)', 'Faire le point sur tous mes contrats'] },
      { type: 'choix', nom: 'situation', question: 'Votre situation professionnelle', options: ['Salarié', 'Fonctionnaire', 'Indépendant ou profession libérale', 'Exploitant agricole ou viticulteur', 'Retraité', 'Étudiant ou sans activité'] },
      { type: 'choix', nom: 'famille', question: 'Votre situation familiale', options: ['Célibataire', 'En couple sans enfant', 'En couple avec enfants', 'Parent seul avec enfants'] },
      { type: 'choix', nom: 'logement', question: 'Pour votre logement, vous êtes…', options: ['Propriétaire', 'Locataire', 'Hébergé ou autre'] },
      { type: 'texte', question: 'Votre âge', champs: [{ nom: 'naissance', label: 'Date de naissance', type: 'date', autocomplete: 'bday' }] },
      ECHEANCE,
    ],
  },
  patrimoine: {
    nom: 'bilan-patrimoine',
    sujet: 'epargne-retraite',
    titre: 'Votre bilan patrimonial',
    intro: 'Quelques questions pour préparer votre rendez-vous avec un agent général.',
    questions: [
      { type: 'choix', nom: 'objectif', question: 'Quel est votre objectif principal ?', options: ['Faire fructifier mon épargne', 'Préparer ma retraite', 'Réduire mes impôts', 'Protéger mes proches', 'Préparer la transmission', 'Faire un bilan complet'] },
      { type: 'choix', nom: 'situation', question: 'Vous êtes…', options: ['Salarié', 'Chef d’entreprise ou indépendant', 'Profession libérale', 'Retraité'] },
      { type: 'choix', nom: 'montant', question: 'Quel montant envisagez-vous de placer ?', options: ['Moins de 10 000 €', '10 000 à 50 000 €', '50 000 à 150 000 €', 'Plus de 150 000 €', 'Des versements réguliers', 'Je préfère en parler'] },
      { type: 'choix', nom: 'horizon', question: 'Dans combien de temps aurez-vous besoin de cet argent ?', options: ['Moins de 3 ans', '3 à 8 ans', 'Plus de 8 ans', 'À la retraite'] },
    ],
  },
  entreprises: {
    nom: 'devis-entreprises',
    sujet: 'entreprises',
    titre: 'Faites auditer vos contrats',
    intro: 'Décrivez votre entreprise en une minute : nous revenons vers vous avec une première analyse.',
    questions: [
      { type: 'choix', nom: 'secteur', question: 'Votre secteur d’activité', options: ['Viticulture et négoce', 'Artisan, bâtiment', 'Commerce, restauration', 'Transport, logistique', 'Profession libérale', 'Autre activité'] },
      { type: 'choix', nom: 'effectif', question: 'Combien de salariés ?', options: ['Aucun', '1 à 5', '6 à 20', '21 à 50', 'Plus de 50'] },
      { type: 'multi', nom: 'besoins', question: 'Que souhaitez-vous assurer ?', aide: 'Plusieurs réponses possibles.', options: ['Locaux, matériel, stock', 'Responsabilité civile', 'Décennale', 'Véhicules, flotte', 'Santé et prévoyance des salariés', 'Protection du dirigeant', 'Tout revoir'] },
      { type: 'texte', question: 'Votre entreprise', champs: [{ nom: 'entreprise', label: 'Nom de l’entreprise', requis: true }, { nom: 'siret', label: 'SIRET (facultatif)', placeholder: '123 456 789 00012' }] },
    ],
  },
  passion: {
    nom: 'devis-passion',
    sujet: 'passion',
    titre: 'Assurez votre passion',
    intro: 'Quatre questions, puis un conseiller vous rappelle avec une proposition adaptée.',
    questions: [
      { type: 'choix', nom: 'vehicule', question: 'Que souhaitez-vous assurer ?', options: ['Voiture de collection', 'Camping-car ou van', 'Moto ou scooter', 'Bateau', 'Trottinette ou vélo électrique'] },
      { type: 'texte', question: 'Parlez-nous de lui', champs: [{ nom: 'modele', label: 'Marque et modèle', requis: true }, { nom: 'annee', label: 'Année', placeholder: '1972' }] },
      { type: 'choix', nom: 'usage', question: 'Comment l’utilisez-vous ?', options: ['Sorties occasionnelles', 'Régulièrement', 'Au quotidien', 'Longs voyages'] },
      { type: 'choix', nom: 'valeur', question: 'Sa valeur approximative', options: ['Moins de 5 000 €', '5 000 à 20 000 €', '20 000 à 50 000 €', 'Plus de 50 000 €'] },
    ],
  },
} satisfies Record<string, Questionnaire>;

export type CleQuestionnaire = keyof typeof QUESTIONNAIRES;
export const questionnaire = (cle: string): Questionnaire =>
  (QUESTIONNAIRES as Record<string, Questionnaire>)[cle] ?? QUESTIONNAIRES.particuliers;
