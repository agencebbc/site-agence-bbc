// Données de l'agence : source unique utilisée par toutes les pages et par les données structurées.
// Toute valeur contenant A_COMPLETER est signalée par `npm run check:lancement`.

import { typo } from './typo';

export const A_COMPLETER = '[à compléter]';

export const INDEXATION = process.env.INDEXATION === 'true';

export const AGENCE = {
  nom: 'Agence BBC — Assurance & Banque',
  nomCourt: 'Agence BBC',
  // Nom affiché aujourd'hui sur la fiche Google Business Profile : à harmoniser avec le nom du site.
  nomFicheGoogle: 'AXA Assurance et Banque Baurain Couralet',
  signature: 'Prévoir, protéger, transmettre',
  description:
    "Agence d'assurance et de banque à Narbonne : assurances des particuliers, des professionnels et des entreprises, épargne, retraite et prévoyance. Agents généraux d'assurance et activité de courtage.",
  adresse: {
    rue: '7 boulevard Marcel Sembat',
    codePostal: '11100',
    ville: 'Narbonne',
    departement: 'Aude',
    region: 'Occitanie',
    pays: 'FR',
  },
  geo: { latitude: 43.18761, longitude: 3.00485 },
  telephone: '04\u00a068\u00a041\u00a003\u00a012',
  telephoneIntl: '+33468410312',
  email: 'agence.bbc@axa.fr',
  horaires: {
    texte: typo('Du lundi au vendredi, de 9 h à 12 h et de 14 h à 18 h (le jeudi matin à partir de 10 h). Le samedi matin sur rendez-vous'),
    jours: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    plages: [
      { jours: ['Monday', 'Tuesday', 'Wednesday', 'Friday'], ouvre: '09:00', ferme: '12:00' },
      { jours: ['Thursday'], ouvre: '10:00', ferme: '12:00' },
      { jours: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], ouvre: '14:00', ferme: '18:00' },
    ],
  },
  google: {
    placeId: 'ChIJ4a8IjW6ssRIRId41ycwSTo8',
    fiche: 'https://www.google.com/maps/place/?q=place_id:ChIJ4a8IjW6ssRIRId41ycwSTo8',
    avis: 'https://search.google.com/local/reviews?placeid=ChIJ4a8IjW6ssRIRId41ycwSTo8',
    itineraire:
      'https://www.google.com/maps/dir/?api=1&destination=7+boulevard+Marcel+Sembat+11100+Narbonne&destination_place_id=ChIJ4a8IjW6ssRIRId41ycwSTo8',
  },
  effectif: 9,
  // Expérience de l'agence (validée par Cédric le 08/12/2026) : reprise par l'encart « Notre expérience ».
  experience: {
    clients: '4\u00a0000',
    entreprises: '300',
    points: [
      { chiffre: '+ de 4\u00a0000', texte: 'particuliers accompagnés' },
      { chiffre: '300', texte: 'entreprises accompagnées partout en France' },
      { chiffre: 'En agence', texte: 'vos sinistres gérés par l’équipe qui vous connaît' },
      { chiffre: 'Global', texte: 'assurances, prévoyance et épargne étudiées ensemble' },
    ],
  },
  zone: ['Narbonne', 'Grand Narbonne', 'Aude', 'Occitanie'],
  reglementaire: {
    statut: "Agents généraux d'assurance et intermédiaires en assurance exerçant une activité de courtage",
    orias: ['21006184', '24003571', '26013273'], // le dernier : Chloé Bouyssou
    structure: "SPEC Baurain & Couralet (société en participation d'exercice conjoint)",
    siren: '106\u00a0067\u00a0838',
    siret: '106\u00a0067\u00a0838\u00a000016',
    iobsp: "immatriculation au registre de l'ORIAS sous les numéros ci-dessus",
    mediateur: {
      nom: "La Médiation de l'Assurance",
      adresse: 'TSA 50110, 75441 Paris Cedex 09',
      site: 'https://www.mediation-assurance.org',
    },
    acpr: {
      nom: 'Autorité de contrôle prudentiel et de résolution (ACPR)',
      adresse: '4 place de Budapest, CS 92459, 75436 Paris Cedex 09',
    },
  },
  hebergeur: {
    nom: 'Netlify, Inc.',
    adresse: '101 2nd Street, Suite 575, San Francisco, CA 94105, États-Unis',
    site: 'https://www.netlify.com',
  },
  directeurPublication: 'Cédric Couralet',
};

export type Auteur = {
  id: string;
  nom: string;
  fonction: string;
  bio: string;
};

export const AUTEURS: Record<string, Auteur> = {
  'sebastien-baurain': {
    id: 'sebastien-baurain',
    nom: 'Sébastien Baurain',
    fonction: "Agent général d'assurances",
    bio: "Agent général de l'agence à Narbonne.",
  },
  'chloe-bouyssou': {
    id: 'chloe-bouyssou',
    nom: 'Chloé Bouyssou',
    fonction: "Agent général d'assurances",
    bio: "Agent général de l'agence à Narbonne.",
  },
  'cedric-couralet': {
    id: 'cedric-couralet',
    nom: 'Cédric Couralet',
    fonction: "Agent général d'assurances",
    bio: "Agent général de l'agence à Narbonne, il accompagne particuliers, indépendants et chefs d'entreprise sur leurs assurances, leur prévoyance, leur épargne et leur retraite.",
  },
};

// « Sébastien Baurain, Chloé Bouyssou et Cédric Couralet »
const noms = Object.values(AUTEURS).map((p) => p.nom);
export const NOMS_AGENTS = `${noms.slice(0, -1).join(', ')} et ${noms[noms.length - 1]}`;
export const NB_AGENTS = noms.length;

// « a, b et c »
export const liste = (l: string[], sep = ' et ') => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')}${sep}${l[l.length - 1]}`);

export const CATEGORIES = {
  particuliers: {
    titre: 'Particuliers',
    page: '/particuliers/',
    accroche: 'Auto, habitation, santé, assurance emprunteur',
    photo: 'cles',
  },
  professionnels: {
    titre: 'Professionnels et indépendants',
    page: '/entreprises/',
    accroche: 'Artisans, commerçants, professions libérales : protection, prévoyance, retraite',
    photo: 'atelier',
  },
  'epargne-retraite': {
    titre: 'Patrimoine, épargne et retraite',
    page: '/patrimoine/',
    accroche: 'Assurance vie, PER, transmission',
    photo: 'couple',
  },
  entreprises: {
    titre: 'Entreprises',
    page: '/entreprises/',
    accroche: 'Flotte, dommages, responsabilité civile, santé et prévoyance collectives',
    photo: 'chantier',
  },
} as const;

export type Categorie = keyof typeof CATEGORIES;
