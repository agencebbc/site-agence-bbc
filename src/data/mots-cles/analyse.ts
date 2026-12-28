// Analyse du suivi des mots-clés : évolution des suggestions Google d'une semaine à l'autre
// et couverture de chaque recherche par le texte de la page cible du site.
// Utilisé par la page /suivi/mots-cles/ ; tout est calculé au moment de la construction du site.

import ciblesJson from './cibles.json';
import relevesJson from './releves.json';
import journalJson from './journal.json';
import gscJson from './search-console.json';

export type Univers = 'particuliers' | 'passion' | 'patrimoine' | 'professionnels' | 'entreprises' | 'local';
export type Cible = { expression: string; univers: Univers; page: string | null };
export type Releve = { date: string; semaine: string; source: string; note?: string; resultats: Record<string, string[]> };
export type Intention = 'question' | 'prix' | 'marque' | 'autre';
export type Couverture = 'couvert' | 'partiel' | 'absent';

export const UNIVERS: Record<Univers, string> = {
  particuliers: 'Particuliers',
  passion: 'Passion',
  patrimoine: 'Patrimoine, épargne, retraite',
  professionnels: 'Professionnels et indépendants',
  entreprises: 'Entreprises',
  local: 'Recherches locales',
};

export const CIBLES = ciblesJson.cibles as Cible[];
export const RELEVES = (relevesJson.releves as Releve[]).slice().sort((a, b) => a.date.localeCompare(b.date));
export const JOURNAL = journalJson.entrees;
export const GSC = gscJson as {
  periode: string | null;
  importeLe: string | null;
  requetes: { requete: string; clics: number; impressions: number; ctr: number; position: number }[];
};

// Noms d'assureurs, de banques et de comparateurs : ces recherches visent une marque, on ne les travaille pas.
// AXA en fait partie : aucune mention sur le site tant que la compagnie ne l'a pas validé.
const MARQUES = [
  'axa', 'allianz', 'maif', 'macif', 'maaf', 'gmf', 'mma', 'groupama', 'gan', 'generali', 'abeille', 'aviva', 'matmut',
  'credit agricole', 'credit mutuel', 'caisse epargne', 'caisse d epargne', 'banque postale', 'banque populaire', 'cic',
  'lcl', 'bnp', 'societe generale', 'swisslife', 'swiss life', 'april', 'amv', 'leclerc', 'mgen', 'mutex', 'pro btp',
  'direct assurance', 'olivier', 'leocare', 'hiscox', 'harmonie', 'malakoff', 'ag2r', 'agirc arrco', 'luko', 'acheel',
  'lesfurets', 'lelynx', 'assurland', 'hiway', 'alan', 'forum', 'avis',
];
const PRIX = ['prix', 'tarif', 'cher', 'chere', 'cout', 'combien', 'devis'];
const QUESTIONS = [
  'obligatoire', 'quoi', 'definition', 'comment', 'conditions', 'condition', 'partir', 'quel', 'quelle', 'quels',
  'fonctionnement', 'marche', 'simulation', 'deductible', 'succession', 'apres', 'avant', 'demission', 'pourquoi',
  'difference', 'resiliation', 'resilier', 'remboursement', 'plafond', 'fiscalite', 'impot', 'impots', 'retraite', 'cdd',
];
const MOTS_VIDES = new Set([
  'de', 'la', 'le', 'les', 'du', 'des', 'd', 'l', 'en', 'et', 'ou', 'pour', 'a', 'au', 'aux', 'un', 'une', 'c', 'est',
  'ca', 'pas', 'sur', 'par', 'mon', 'ma', 'mes', 'son', 'sa', 'ses', 'que', 'qui', 'quel', 'quelle', 'quels', 'quelles',
]);

export const normaliser = (texte: string) =>
  texte.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const racine = (mot: string) => (mot.length > 3 ? mot.replace(/(es|s|x|e)$/, '') : mot);
const motsUtiles = (texte: string) => normaliser(texte).split(' ').filter((m) => m && !MOTS_VIDES.has(m)).map(racine);

export function intention(suggestion: string): Intention {
  const n = ` ${normaliser(suggestion)} `;
  if (MARQUES.some((m) => n.includes(` ${m} `))) return 'marque';
  if (PRIX.some((m) => n.includes(` ${m} `))) return 'prix';
  if (QUESTIONS.some((m) => n.includes(` ${m} `))) return 'question';
  return 'autre';
}

// Texte des pages du site, lu à la construction : pages Astro (données et gabarit) et articles Markdown.
const SOURCES_PAGES = import.meta.glob(['/src/pages/*.astro', '/src/pages/*/index.astro'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const SOURCES_ARTICLES = import.meta.glob('/src/content/conseils/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export function fichierDePage(page: string): string | null {
  if (page === '/') return '/src/pages/index.astro';
  const article = page.match(/^\/conseils\/([^/]+)\/$/);
  if (article) return `/src/content/conseils/${article[1]}.md`;
  const simple = page.match(/^\/([^/]+)\/$/);
  if (!simple) return null;
  const fichier = `/src/pages/${simple[1]}.astro`;
  return fichier in SOURCES_PAGES ? fichier : `/src/pages/${simple[1]}/index.astro`;
}

const cacheTextes = new Map<string, Set<string>>();
function motsDeLaPage(page: string): Set<string> | null {
  if (cacheTextes.has(page)) return cacheTextes.get(page)!;
  const fichier = fichierDePage(page);
  const brut = fichier ? (SOURCES_PAGES[fichier] ?? SOURCES_ARTICLES[fichier]) : undefined;
  if (!brut) return null;
  const texte = brut.replace(/<[^>]+>/g, ' ');
  const mots = new Set(motsUtiles(texte));
  cacheTextes.set(page, mots);
  return mots;
}

export function couverture(suggestion: string, page: string | null): Couverture {
  if (!page) return 'absent';
  const mots = motsDeLaPage(page);
  if (!mots) return 'absent';
  const cherches = [...new Set(motsUtiles(suggestion))];
  if (!cherches.length) return 'couvert';
  const trouves = cherches.filter((m) => mots.has(m)).length;
  if (trouves === cherches.length) return 'couvert';
  return trouves / cherches.length >= 0.5 ? 'partiel' : 'absent';
}

export type Ligne = {
  suggestion: string;
  rang: number;
  evolution: 'nouveau' | 'hausse' | 'baisse' | 'stable' | 'premier';
  ecart: number;
  intention: Intention;
  couverture: Couverture;
  priorite: number;
};

export type SuiviCible = Cible & { releve: boolean; lignes: Ligne[]; disparues: string[] };

export function analyser(): { dernier: Releve | null; precedent: Releve | null; cibles: SuiviCible[] } {
  const dernier = RELEVES.at(-1) ?? null;
  const precedent = RELEVES.length > 1 ? RELEVES.at(-2)! : null;
  const cibles = CIBLES.map((c) => {
    const actuelles = dernier?.resultats[c.expression];
    const avant = precedent?.resultats[c.expression];
    if (!actuelles) return { ...c, releve: false, lignes: [], disparues: [] };
    const lignes: Ligne[] = actuelles.map((s, i) => {
      const rang = i + 1;
      const rangAvant = avant ? avant.indexOf(s) + 1 : -1;
      const evolution = !avant ? 'premier' : rangAvant === 0 ? 'nouveau' : rangAvant > rang ? 'hausse' : rangAvant < rang ? 'baisse' : 'stable';
      const ecart = rangAvant > 0 ? rangAvant - rang : 0;
      const int = intention(s);
      const couv = normaliser(s) === normaliser(c.expression) ? 'couvert' : couverture(s, c.page);
      // Priorité : rang dans Google, nouveauté, question à laquelle un texte peut répondre, page manquante.
      const priorite =
        int === 'marque' || couv === 'couvert'
          ? 0
          : 11 - rang + (evolution === 'nouveau' ? 3 : 0) + (evolution === 'hausse' ? 1 : 0) +
            (int === 'question' ? 3 : int === 'prix' ? 1 : 0) + (couv === 'absent' ? 2 : 0) + (c.page ? 0 : 1);
      return { suggestion: s, rang, evolution, ecart, intention: int, couverture: couv, priorite };
    });
    const disparues = avant ? avant.filter((s) => !actuelles.includes(s) && intention(s) !== 'marque') : [];
    return { ...c, releve: true, lignes, disparues };
  });
  return { dernier, precedent, cibles };
}

export function aTraiter(cibles: SuiviCible[], nombre = 15) {
  return cibles
    .flatMap((c) => c.lignes.filter((l) => l.priorite > 0).map((l) => ({ ...l, cible: c })))
    .sort((a, b) => b.priorite - a.priorite || a.rang - b.rang)
    .slice(0, nombre);
}
