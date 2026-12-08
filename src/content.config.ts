import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un article = un fichier Markdown dans src/content/conseils/.
// Le nom du fichier devient l'adresse : tns-per-prevoyance-madelin.md → /conseils/tns-per-prevoyance-madelin/
const conseils = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/conseils' }),
  schema: z.object({
    titre: z.string().max(110),
    // Titre court pour Google (balise title), le titre long reste le H1
    titreSeo: z.string().max(65).optional(),
    description: z.string().min(80).max(165),
    categorie: z.enum(['particuliers', 'professionnels', 'epargne-retraite', 'entreprises']),
    auteur: z.enum(['cedric-couralet', 'sebastien-baurain', 'chloe-bouyssou']),
    publie: z.coerce.date(),
    misAJour: z.coerce.date().optional(),
    // Réponse directe en 3 à 6 points : c'est ce que reprennent en priorité Google et les moteurs IA.
    essentiel: z.array(z.string()).min(3).max(6),
    faq: z.array(z.object({ q: z.string(), r: z.string() })).default([]),
    sources: z.array(z.object({ titre: z.string(), url: z.string().url().optional() })).default([]),
    // Clé d'une photo de src/data/photos.ts ; à défaut, la photo de la catégorie.
    photo: z.string().optional(),
    brouillon: z.boolean().default(false),
  }),
});

// Une page produit = un fichier Markdown dans src/content/produits/<univers>/.
// particuliers/assurance-auto.md → /particuliers/assurance-auto/
const produits = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/produits' }),
  schema: z.object({
    univers: z.enum(['particuliers', 'patrimoine', 'entreprises', 'passion']),
    ordre: z.number(),
    // Carte de la page univers
    nom: z.string().max(40),
    // Expression recherchée avec son article : « l'assurance auto », « la prévoyance »
    sujet: z.string(),
    accroche: z.string().max(140),
    // Page produit
    titre: z.string().max(70),
    description: z.string().min(80).max(165),
    chapo: z.string(),
    photo: z.string(),
    misAJour: z.coerce.date(),
    essentiel: z.array(z.string()).min(3).max(6),
    garanties: z.array(z.object({ titre: z.string(), texte: z.string() })).min(3).max(9),
    faq: z.array(z.object({ q: z.string(), r: z.string() })).min(4),
    // « Le conseil de l'agence » : réflexes de professionnels, tirés de notre pratique
    conseilsPro: z.array(z.object({ titre: z.string(), texte: z.string() })).min(3).max(7),
    sources: z.array(z.object({ titre: z.string(), url: z.string().url().optional() })).default([]),
    // Adresses (sans /) des conseils à mettre en avant sur la page
    conseils: z.array(z.string()).default([]),
    brouillon: z.boolean().default(false),
  }),
});

export const collections = { conseils, produits };
