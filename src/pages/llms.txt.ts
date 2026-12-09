import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { AGENCE, CATEGORIES, NOMS_AGENTS } from '../data/agence';

// Résumé lisible par les assistants IA (convention llms.txt).
export const GET: APIRoute = async ({ site }) => {
  const a = AGENCE;
  const articles = await getCollection('conseils', ({ data }) => !data.brouillon);
  const produits = (await getCollection('produits', ({ data }) => !data.brouillon)).sort((a, b) => a.data.ordre - b.data.ordre);
  const lignes = [
    `# ${a.nom}`,
    '',
    `> ${a.description}`,
    '',
    `Adresse : ${a.adresse.rue}, ${a.adresse.codePostal} ${a.adresse.ville} (${a.adresse.departement}). Téléphone : ${a.telephone}. E-mail : ${a.email}. Horaires : ${a.horaires.texte}.`,
    `Agents généraux : ${NOMS_AGENTS}. ORIAS n° ${a.reglementaire.orias.join(', ').replace(/, ([^,]*)$/, ' et $1')}.`,
    '',
    '## Pages principales',
    `- [L'agence et l'équipe](${new URL('/agence/', site)}) : présentation, statut, coordonnées`,
    `- [Contact et rendez-vous](${new URL('/contact/', site)})`,
    `- [Tous les conseils](${new URL('/conseils/', site)})`,
    '',
    '## Assurances des particuliers',
    ...produits
      .filter((p) => p.data.univers === 'particuliers')
      .map((p) => `- [${p.data.nom}](${new URL(`/${p.id}/`, site)}) : ${p.data.description}`),
    '',
    '## Conseils',
    ...articles.map(
      (art) => `- [${art.data.titre}](${new URL(`/conseils/${art.id}/`, site)}) (${CATEGORIES[art.data.categorie].titre}) : ${art.data.description}`,
    ),
  ];
  return new Response(lignes.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
