# Système expert RDV — Ilias Kharbouch

Préparation administrative d’un rendez-vous (clinique fictive).  
Système expert symbolique : faits + règles SI… ALORS. Pas d’IA générative.

Stack : **Next.js** · **Supabase** · déploiement **Vercel**.

## Lancer en local

```bash
npm install
cp .env.example .env.local
# remplir les clés Supabase (optionnel pour l’inférence seule)
npm run dev
```

Ouvrir http://localhost:3000

## Supabase

Exécuter le SQL de `supabase/migrations/001_systeme_expert.sql` dans le SQL Editor du projet Supabase (ou via CLI `supabase db push` après `supabase link`).

Variables Vercel / `.env.local` :
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (recommandé)

## Déployer sur Vercel

```bash
vercel
```

Relier le repo GitHub, ajouter les env vars, déployer.

## Pages

- `/` questionnaire + inférence + trace
- `/base` faits et règles
- `/scenarios` A (2 faits) et B (conflit)
- `/rapport` livrable cours
