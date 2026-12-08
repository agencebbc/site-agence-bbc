// Relevé hebdomadaire : interroge les suggestions de Google (France) pour chaque expression
// de src/data/mots-cles/cibles.json et ajoute le résultat à src/data/mots-cles/releves.json.
// Lancé chaque lundi par .github/workflows/releve-mots-cles.yml ; à la main : npm run releve
import { readFileSync, writeFileSync } from 'node:fs';

const DOSSIER = new URL('../src/data/mots-cles/', import.meta.url);
const CONSERVER = 26; // semaines
const PAUSE_MS = 1200;

const lire = (nom) => JSON.parse(readFileSync(new URL(nom, DOSSIER), 'utf8'));
const { cibles } = lire('cibles.json');
const donnees = lire('releves.json');

const semaineIso = (d) => {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const jour = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - jour);
  const debut = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return `${t.getUTCFullYear()}-S${String(Math.ceil(((t - debut) / 86400000 + 1) / 7)).padStart(2, '0')}`;
};
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));

async function suggestions(expression) {
  const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=fr&gl=fr&q=${encodeURIComponent(expression)}`;
  for (let essai = 1; essai <= 3; essai++) {
    try {
      const rep = await fetch(url, { headers: { 'Accept-Language': 'fr-FR,fr;q=0.9', 'User-Agent': 'Mozilla/5.0 (releve mots-cles agence BBC)' } });
      if (!rep.ok) throw new Error(`HTTP ${rep.status}`);
      const texte = new TextDecoder(rep.headers.get('content-type')?.includes('ISO-8859-1') ? 'latin1' : 'utf-8').decode(await rep.arrayBuffer());
      const [, liste] = JSON.parse(texte);
      return liste.map((s) => String(s).trim()).filter(Boolean);
    } catch (e) {
      console.warn(`  ${expression} : essai ${essai} échoué (${e.message})`);
      await attendre(PAUSE_MS * essai * 2);
    }
  }
  return null;
}

const maintenant = new Date();
const resultats = {};
for (const { expression } of cibles) {
  const liste = await suggestions(expression);
  if (liste) resultats[expression] = liste;
  console.log(`${liste ? '✓' : '✗'} ${expression}${liste ? ` (${liste.length})` : ''}`);
  await attendre(PAUSE_MS);
}

const obtenus = Object.keys(resultats).length;
if (obtenus < cibles.length / 2) {
  console.error(`Relevé abandonné : seulement ${obtenus}/${cibles.length} expressions obtenues.`);
  process.exit(1);
}

const releve = {
  date: maintenant.toISOString().slice(0, 10),
  semaine: semaineIso(maintenant),
  source: 'Suggestions Google, fr-FR',
  ...(obtenus < cibles.length ? { note: `${obtenus} expressions relevées sur ${cibles.length}.` } : {}),
  resultats,
};
// Un seul relevé par semaine : un second lancement la même semaine remplace le premier.
donnees.releves = [...donnees.releves.filter((r) => r.semaine !== releve.semaine), releve]
  .sort((a, b) => a.date.localeCompare(b.date))
  .slice(-CONSERVER);
writeFileSync(new URL('releves.json', DOSSIER), JSON.stringify(donnees, null, 1) + '\n');
console.log(`Relevé ${releve.semaine} enregistré : ${obtenus}/${cibles.length} expressions.`);
