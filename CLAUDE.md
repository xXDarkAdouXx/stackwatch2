# StackWatch

Plateforme de veille technologique (projet EFREI B2) pour étudiants et développeurs juniors :
1. analyser un `package.json` / `requirements.txt` et dire quelles dépendances ne sont pas à jour ;
2. recommander une stack à partir de besoins et de critères cochés ;
3. catalogue de technos par catégorie, avec avantages et lien officiel.

Dossier de conception : https://claude.ai/artifact/2ufCEqSrnD362hYz2xD1mS

## Comment travailler

- **Suivi : `MVP.md`.** Lire `MVP.md` au début de chaque session. Ne travailler que sur la tâche `[~]` en cours (ou la prochaine `[ ]` si je le demande). Une tâche à la fois.
- Cocher une case dans `MVP.md` seulement quand elle est vérifiée (test vert ou vérifiée à l'écran). Ne jamais cocher « Fini quand » à ma place : me montrer la preuve, je coche.
- Ne pas coder ce qui est dans « Hors MVP ».
- Toute décision qui s'écarte du dossier → me demander d'abord, puis la noter dans « Décisions et écarts » de `MVP.md`.
- Expliquer brièvement ce que fait le code produit : je dois pouvoir le défendre à l'oral.

## Stack (imposée)

Next.js (App Router) · TypeScript strict · Tailwind CSS · Prisma · PostgreSQL et Auth via Supabase · Zod · Vitest · Playwright · déploiement Vercel.

Pas de nouvelle dépendance sans me la proposer avec sa justification.

## Règles de code

- Validation Zod sur le corps de chaque route API.
- Le contenu collé par l'utilisateur est une entrée non fiable : lu comme du texte, jamais exécuté ni installé. 100 Ko et 200 dépendances max.
- Appels externes uniquement vers `registry.npmjs.org` et `pypi.org`, noms de paquets validés puis encodés.
- Aucun secret dans le code : `.env` (ignoré par Git), `.env.example` à jour.
- Chaque requête sur des données utilisateur filtre sur `user_id` (en plus de la RLS Supabase).
- Gérer les états vide, chargement et erreur sur chaque écran.
- Logique métier (parseurs, comparaison de versions, recommandation) dans `lib/`, avec tests Vitest.

## Commandes

- `npm run dev` : serveur de dev sur http://localhost:3000
- `npm test` : tests Vitest (fichiers `*.test.ts`)
- `npm run lint` · `npm run build`
- `npx prisma generate` : régénère le client (aussi lancé par `npm install`)
- `npx prisma migrate dev` : crée/applique une migration (nécessite `DATABASE_URL` dans `.env`)

## Règles Next.js

@AGENTS.md
