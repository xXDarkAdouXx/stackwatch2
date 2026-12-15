# StackWatch — Suivi du MVP

Référence : [dossier de conception](https://claude.ai/artifact/2ufCEqSrnD362hYz2xD1mS) (sections 3, 6 et 14).

**Règle** : une tâche à la fois. Une tâche est cochée seulement quand son critère « Fini quand » est vérifié (test vert ou vérification à l'écran), et après relecture du code par moi.

Légende : `[ ]` à faire · `[~]` en cours · `[x]` fini

---

## Avancement

| # | Tâche | État |
|---|---|---|
| 1 | Socle du projet (local) | [x] |
| 2 | Parseurs `package.json` / `requirements.txt` | [ ] |
| 3 | Route API d'analyse (registres, cache, classement) | [ ] |
| 4 | Écran d'analyse | [ ] |
| 5 | Catalogue | [ ] |
| 6 | Générateur de projet | [ ] |
| 7 | Authentification et sauvegarde | [ ] |
| 8 | Test de bout en bout + README | [ ] |

---

## 1. Socle du projet (local)

- [x] Créer le projet Next.js (TypeScript strict, App Router, Tailwind)
- [x] Ajouter Prisma, Zod et Vitest
- [x] Créer le projet Supabase (région Europe) ; `DATABASE_URL` dans `.env` (connexion vérifiée)
- [x] `.env` dans `.gitignore`, `.env.example` commité
- [x] Dépôt GitHub (`xXDarkAdouXx/stackwatch2`)
- [x] Menu commun : Analyse · Projets · Catalogue (pages vides)

**Fini quand** : le site tourne en local (`npm run dev`) et `npm test` passe.

## 2. Parseurs

- [ ] `lib/parse.ts` : détecter le format (JSON → npm, sinon requirements)
- [ ] npm : `dependencies`, `devDependencies`, `peerDependencies`, `optionalDependencies`
- [ ] Python : ignorer commentaires, options `-r` / `-e`, URLs ; gérer extras `[standard]` et marqueurs `; python_version`
- [ ] Comparaison de versions → `ok` / `minor` / `major` / `unknown`
- [ ] `workspace:*`, `git+…`, `*` → `unknown` (« non vérifiable »)
- [ ] Tests unitaires de tous ces cas

> Point de départ : `prototype/parse.js` et `prototype/test.js` (prototype déjà écrit et testé) à porter en TypeScript.

**Fini quand** : tous les tests des parseurs sont verts.

## 3. Route API d'analyse

- [ ] `POST /api/analyze` : corps validé par Zod (100 Ko max, 200 dépendances max)
- [ ] Noms de paquets validés puis encodés avant l'appel au registre
- [ ] Appels à `registry.npmjs.org/<nom>/latest` et `pypi.org/pypi/<nom>/json`, 10 en parallèle max
- [ ] Table `PackageCache` : réutiliser une version de moins d'1 h
- [ ] Une erreur sur un paquet n'empêche pas l'analyse des autres
- [ ] Limite : 30 analyses par heure et par IP
- [ ] Logs : paquet + code HTTP en cas d'erreur registre

**Fini quand** : un `package.json` réel renvoie la liste classée ; un paquet inexistant renvoie une erreur pour ce paquet seulement.

## 4. Écran d'analyse

- [ ] Zone de collage + import de fichier
- [ ] États : vide, chargement, erreur (JSON invalide, registre indisponible), résultat
- [ ] Résumé (majeures / mineures / à jour) puis tableau, majeures en premier
- [ ] Lien vers la page du paquet (npm ou PyPI)

**Fini quand** : le parcours A (étapes 1 à 5 du dossier) fonctionne dans le navigateur.

## 5. Catalogue

- [ ] Modèle Prisma `Tech` + migration
- [ ] Script de seed (~80 technos) — point de départ : `prototype/data.js`
- [ ] Page catalogue : cartes groupées par catégorie, description, avantages, lien officiel
- [ ] Recherche texte + filtres catégorie et langage

**Fini quand** : le parcours C fonctionne (filtre ORM + Python → SQLAlchemy et Django ORM).

## 6. Générateur de projet

- [ ] Formulaire : nom, besoins (cases), critères (cases), langage
- [ ] Règle : choisir le backend d'abord, puis imposer son langage à l'ORM, au temps réel, aux tests, aux files
- [ ] Score par critère coché ; techno principale + alternative + raison affichée
- [ ] Tests unitaires des règles (ex. Python + temps réel → pas de Socket.IO)

**Fini quand** : le parcours B (étapes 1 à 5) fonctionne et les tests des règles passent.

## 7. Authentification et sauvegarde

- [ ] Supabase Auth : lien magique + GitHub
- [ ] Modèles `Analysis`, `Dependency`, `Project`, `ProjectTech` + migration
- [ ] Row Level Security sur `user_id` + vérification dans les routes API
- [ ] Sauvegarder / relancer / supprimer une analyse ; « Mes projets »
- [ ] Supprimer son compte et toutes ses données

**Fini quand** : un utilisateur ne voit que ses données (vérifié avec deux comptes).

## 8. Test de bout en bout + README

- [ ] Projet Vercel connecté au dépôt, `DATABASE_URL` (Transaction pooler, port 6543) dans ses variables
- [ ] Playwright : parcours A complet
- [ ] GitHub Actions : tests à chaque push
- [ ] `/api/health` (base + registres)
- [ ] README : installation, configuration (`.env.example`), lancement, déploiement
- [ ] Données de démo : un `package.json` avec une majeure, un `requirements.txt` avec commentaires et extras, un fichier invalide

**Fini quand** : la CI est verte et la démo passe sur l'URL de production.

---

## Hors MVP (évolutions, ne pas coder)

Vulnérabilités (OSV) · résumé des changelogs par IA · `pyproject.toml` / `composer.json` / `pom.xml` · lecture des lockfiles (`package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`) · e-mail hebdomadaire · export de la stack en README · partage par lien.

---

## Journal de travail avec l'agent IA

À remplir au fil de l'eau, pour la soutenance (section 14 du dossier).

| Date | Tâche | Ce que j'ai demandé | Ce que j'ai corrigé ou refusé | Pourquoi |
|---|---|---|---|---|
| | | | | |

## Décisions et écarts par rapport au dossier

| Date | Décision | Raison |
|---|---|---|
| 2026-12-15 | Prisma 7 : config dans `prisma7.config.ts`, client généré dans `src/generated/prisma` (ignoré par Git, régénéré par `postinstall`) | Comportement par défaut de Prisma 7 |
| 2026-12-15 | Mise en ligne sur Vercel reportée à la tâche 8 ; le site tourne en local d'ici là | Choix de ne pas mettre en ligne pour le moment |
| 2026-12-15 | Ancien code JS gardé dans `prototype/`, exclu du lint | Référence pour les tâches 2 et 5, à supprimer ensuite |
| 2026-12-15 | `npm audit` : 3 alertes « high » dans `effect`, dépendance du CLI `prisma` (outil de dev, pas embarqué dans le site) | Seul correctif proposé : revenir à Prisma 6 ; à surveiller |
