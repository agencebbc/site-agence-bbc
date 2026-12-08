// Importe l'export CSV « Requêtes » de Google Search Console (Performances › Exporter › CSV,
// fichier Requêtes.csv du zip) dans src/data/mots-cles/search-console.json.
// Usage : npm run import:gsc -- chemin/Requetes.csv "28 derniers jours"
import { readFileSync, writeFileSync } from 'node:fs';

const [fichier, periode = '28 derniers jours'] = process.argv.slice(2);
if (!fichier) {
  console.error('Usage : npm run import:gsc -- chemin/Requetes.csv "période"');
  process.exit(1);
}

// Lecture CSV simple, avec guillemets.
const lignes = readFileSync(fichier, 'utf8').replace(/^﻿/, '').split(/\r?\n/).filter(Boolean).map((l) => {
  const cellules = [];
  let cour = '', guil = false;
  for (let i = 0; i < l.length; i++) {
    const c = l[i];
    if (c === '"') { if (guil && l[i + 1] === '"') { cour += '"'; i++; } else guil = !guil; }
    else if (c === ',' && !guil) { cellules.push(cour); cour = ''; }
    else cour += c;
  }
  cellules.push(cour);
  return cellules;
});

const nombre = (v) => Number(String(v).replace('%', '').replace(/\s/g, '').replace(',', '.')) || 0;
const requetes = lignes.slice(1).map(([requete, clics, impressions, ctr, position]) => ({
  requete,
  clics: nombre(clics),
  impressions: nombre(impressions),
  ctr: String(ctr).includes('%') ? nombre(ctr) / 100 : nombre(ctr),
  position: nombre(position),
})).filter((r) => r.requete);

const sortie = new URL('../src/data/mots-cles/search-console.json', import.meta.url);
const actuel = JSON.parse(readFileSync(sortie, 'utf8'));
writeFileSync(sortie, JSON.stringify({ ...actuel, periode, importeLe: new Date().toISOString().slice(0, 10), requetes }, null, 1) + '\n');
console.log(`${requetes.length} requêtes importées (${periode}).`);
