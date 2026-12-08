# Site de l'Agence BBC — Assurance & Banque (Narbonne)

Site vitrine et rubrique Conseils de l'agence d'assurance de Sébastien Baurain, Chloé Bouyssou et Cédric Couralet,
agents généraux d'assurance, 7 boulevard Marcel Sembat, 11100 Narbonne.
Objectif : être trouvé et cité par Google et les moteurs de réponse IA sur les questions d'assurance,
d'épargne et de retraite des habitants, indépendants et entreprises du Narbonnais, puis convertir en rendez-vous.

## Technique

- Astro (site statique), hébergé sur Netlify, code sur GitHub. Chaque fusion sur `main` publie le site.
- `npm run build` : construit le site dans `dist/`. `npm run check:lancement` : liste ce qui reste à compléter.
- Données de l'agence (adresse, horaires, ORIAS, auteurs) : **uniquement** dans `src/data/agence.ts`.
- Indexation : fermée tant que la variable Netlify `INDEXATION` ne vaut pas `true` (noindex + robots.txt).
- Adresse définitive : variable Netlify `SITE_URL`.

## Publier un article

Un article = un fichier `src/content/conseils/<adresse-de-la-page>.md`. Le schéma (`src/content.config.ts`) impose :
`titre` (≤ 110 car.), `description` (80–165 car.), `categorie` (particuliers, professionnels, epargne-retraite, entreprises),
`auteur` (cedric-couralet, sebastien-baurain, chloe-bouyssou), `publie`, `misAJour` (si mise à jour), `essentiel` (3 à 6 points), `faq`, `sources`.

Procédure hebdomadaire :
1. Prendre le prochain sujet du calendrier éditorial.
2. Vérifier par recherche web, le jour même, **chaque** chiffre ou règle (plafonds, taux, lois). Noter les sources officielles.
3. Rédiger sur une branche `article/<adresse>` ; `npm run build` doit passer.
4. Ouvrir une pull request « Article : <titre> » et attendre la validation de Cédric. Ne jamais fusionner sans son accord.

## Charte éditoriale

- **Répondre d'abord.** Le bloc `essentiel` donne la réponse complète en quelques phrases autonomes, chiffrées et datées :
  c'est ce que reprennent Google et les IA.
- Un titre par question réelle de client. Intertitres `##` formulés comme les questions qu'on pose à l'agence.
- Vouvoiement, phrases courtes, chaque terme technique expliqué à sa première apparition.
- Exemples chiffrés réalistes ; préciser les hypothèses (« si sa tranche marginale d'imposition est de 30 % »).
- Un angle local quand il est réel (Narbonne, Aude, viticulture, risque inondation, commerce et tourisme du littoral).
- Au moins deux liens internes, dont un vers `/contact/?sujet=<categorie>`.
- 1 200 à 2 200 mots. Pas de remplissage.
- Typographie française : la mise en forme des espaces insécables est automatique.

## Interdits (conformité DDA et image de l'agence)

- Pas de promesse : « meilleur », « garanti », « gratuit », « sans risque », rendement futur.
- Aucune mention d'AXA (nom, produits, logo) tant que la compagnie n'a pas validé le site. Seule exception validée par Cédric : l'e-mail de l'agence, agence.bbc@axa.fr.
- Pas de tarif, de nom de produit ou de comparatif nominatif sans validation écrite de Cédric.
- Aucune donnée de client, même anonymisée de façon reconnaissable.
- Pas de chiffre sans source vérifiée le jour de la rédaction.
- L'article informe ; il ne conseille pas une personne. Le conseil se fait en rendez-vous.

## Suivi hebdomadaire des mots-clés

Tableau de bord interne : `/suivi/mots-cles/` (noindex, hors plan du site, interdit dans robots.txt). Données dans `src/data/mots-cles/` :
`cibles.json` (expressions suivies → page cible ; `null` = article à créer), `releves.json` (écrit par le relevé, ne pas modifier),
`journal.json` (modifications faites), `search-console.json` (import CSV). Calculs : `src/data/mots-cles/analyse.ts`.

- **Lundi 5 h** : la GitHub Action `releve-mots-cles.yml` relève les suggestions Google (France) et pousse `releves.json` sur `main`.
- **Lundi matin, procédure de modification des textes** :
  1. Partir de `main` à jour. Lire la section « À traiter cette semaine » : lancer `npm run build` puis ouvrir `dist/suivi/mots-cles/index.html`,
     ou appeler `analyser()` / `aTraiter()` de `analyse.ts`. Si le relevé de la semaine manque, lancer `npm run releve`.
  2. Retenir 3 à 5 recherches prioritaires (questions d'abord), sur 2 pages au plus. Ignorer les recherches « marque ».
  3. Enrichir la page cible sans la réécrire : ajouter un intertitre `##` ou une question de `faq` formulés comme la recherche,
     compléter `essentiel` ou la description si la recherche est majeure. Toute la charte éditoriale et les interdits s'appliquent :
     chaque chiffre vérifié le jour même, aucun prix sans validation écrite de Cédric (une recherche « prix » se traite par
     les facteurs qui font varier le prix), aucune marque. Mettre `misAJour` à la date du jour sur un article modifié.
  4. Si une recherche importante n'a pas de page (`page: null`), ne pas créer l'article : le proposer dans la pull request.
  5. Ajouter une entrée en tête de `journal.json` (semaine, date, page, modification, motsCles).
  6. Branche `mots-cles/<AAAA-Sxx>`, `npm run build` doit passer, pull request « Mots-clés <AAAA-Sxx> : <pages> » qui liste les
     recherches traitées et le texte ajouté. Ne jamais fusionner sans l'accord de Cédric.
- Ajouter une expression à suivre : une ligne dans `cibles.json`. Elle sera relevée le lundi suivant.
- Une fois le site indexé : importer chaque semaine l'export « Requêtes » de Search Console (`npm run import:gsc -- fichier.csv`).
  Les requêtes en position 5 à 20 avec beaucoup d'impressions passent avant les suggestions.

## Mises à jour

- Janvier : mettre à jour tous les articles qui citent le PASS ou une loi de finances (`misAJour`).
- Dès qu'une règle change, corriger l'article concerné plutôt que d'en écrire un nouveau : l'adresse de la page ne change jamais.
