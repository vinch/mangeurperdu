# Mangeur Perdu

Le site de la marque de nutrition de Vincent (mangeurperdu.com) : le livre à paraître en mars 2027, les conférences, les interviews, une encyclopédie des additifs et un classement des huiles. Il s'adresse au grand public.

Ce qui le rendrait inutile : une information de santé fausse, une source inventée, ou un bouton de précommande qui ne marche plus.

## Où sont les choses

- `src/routes/(site)` : les pages du site. `(encyclopedia)` : les additifs. `(huiles)` : `/fat`. Chaque groupe a son en-tête et son pied de page.
- `src/lib/book.ts` : tout ce qui concerne le livre (titre, date, éditeur, Amazon par pays). Ne jamais le réécrire ailleurs.
- `src/lib/components/Seo.svelte` : titre, description, adresse canonique et balises de partage de chaque page. Une nouvelle page l'utilise ; elle entre d'elle-même dans le sitemap.
- `src/lib/server` : lecture de Supabase et du flux Instagram, côté serveur seulement.
- `src/env.ts` : les variables d'environnement. Toutes facultatives : sans elles, la page affiche un message au lieu de tomber.
- `content/additives.json` : le contenu des additifs, publié dans Supabase par `scripts/additives/import.mjs`.
- `vite.config.js` contient aussi la configuration de SvelteKit.

Par défaut les pages sont fabriquées au build (`src/routes/+layout.js`). Celles qui lisent une donnée au moment de la visite portent `prerender = false`.

## Langues

Textes, commentaires et pull requests en français. Code et base de données en anglais.

## Commandes

Ce projet utilise **npm**, pas pnpm, et **Node 26** (`nvm use 26`) : avec une autre version, `npm install` et `npm ci` refusent (`.npmrc`).

- `npm run dev`, `npm run build`, `npm run preview`
- `npm run additives:import -- --dry-run` montre ce qui serait publié. **Sans `--dry-run`, il écrit dans la base de production** : seulement avec l'accord de Vincent.

Il n'y a ni test, ni lint, ni contrôle des types : avant une pull request, le build passe et les pages touchées sont regardées sur grand écran et sur téléphone.

## En ligne

Vercel publie `main` à chaque fusion, et un aperçu pour chaque pull request. Le site est public. Le formulaire du livre enregistre de vraies adresses : ne pas l'envoyer pour essayer.

Rules common to every project: rules/every-project.md in vinch/toolbox.
