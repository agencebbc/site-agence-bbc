// Écrit dist/_headers pour Netlify : en-têtes de sécurité, cache des polices,
// et fermeture aux robots tant que INDEXATION n'est pas à "true".
//
// Politique de sécurité du contenu (CSP) : seuls les scripts du site lui-même peuvent s'exécuter.
// Les scripts écrits directement dans les pages sont autorisés un par un par leur empreinte SHA-256,
// calculée ici après la construction : un script injecté par un tiers n'aurait pas d'empreinte connue
// et serait bloqué par le navigateur.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const indexation = process.env.INDEXATION === 'true';

function pagesHtml(dossier) {
  return readdirSync(dossier, { withFileTypes: true }).flatMap((e) => {
    const chemin = join(dossier, e.name);
    if (e.isDirectory()) return pagesHtml(chemin);
    return e.name.endsWith('.html') ? [chemin] : [];
  });
}

// Empreintes des scripts exécutables écrits dans les pages (les blocs JSON-LD ne s'exécutent pas).
const empreintes = new Set();
const SCRIPT = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi;
for (const fichier of pagesHtml(DIST)) {
  const html = readFileSync(fichier, 'utf8');
  for (const [, attributs = '', contenu] of html.matchAll(SCRIPT)) {
    if (/\bsrc=/.test(attributs)) continue;
    const type = /\btype="([^"]+)"/.exec(attributs)?.[1];
    if (type && type !== 'module' && type !== 'text/javascript') continue;
    empreintes.add(`'sha256-${createHash('sha256').update(contenu, 'utf8').digest('base64')}'`);
  }
}

const csp = [
  "default-src 'self'",
  `script-src 'self' ${[...empreintes].sort().join(' ')}`.trim(),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://images.unsplash.com",
  "font-src 'self'",
  "connect-src 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');

const regles = [
  '/*',
  `  Content-Security-Policy: ${csp}`,
  '  Strict-Transport-Security: max-age=31536000; includeSubDomains',
  '  X-Content-Type-Options: nosniff',
  '  Referrer-Policy: strict-origin-when-cross-origin',
  '  X-Frame-Options: DENY',
  '  Cross-Origin-Opener-Policy: same-origin',
  '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  ...(indexation ? [] : ['  X-Robots-Tag: noindex, nofollow']),
  '',
  '/_astro/*',
  '  Cache-Control: public, max-age=31536000, immutable',
  '',
];
writeFileSync(join(DIST, '_headers'), regles.join('\n'));
console.log(`_headers écrit (indexation ${indexation ? 'ouverte' : 'fermée'}, ${empreintes.size} script(s) en ligne autorisé(s) par empreinte)`);
