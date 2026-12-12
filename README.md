# VisitClear — système expert RDV

Préparation **administrative** d’un rendez-vous.  
Système expert symbolique : 4 faits + 3 règles SI… ALORS + chaînage avant.

**En ligne :** https://systeme-expert-ilias.vercel.app  

**Rapport HTML :** [`public/rapport.html`](./public/rapport.html) · page [/rapport](https://systeme-expert-ilias.vercel.app/rapport) (aperçu à droite)

Auteur : **Ilias Kharbouch**

---

## Consignes

| Élément | Contenu |
|---------|---------|
| Rôle | Assistant admin. préparation RDV |
| 4 faits | `type_rdv`, `nature_rdv`, `documents_fournis`, `confirmation_recue` |
| 3 règles | R1 confirmation · R2 documents 1ʳᵉ · R3 accueil (enchaîne sur R2) |
| Simulation | Scénario **A** — 2 faits → R2 puis R3 |
| Conflit | Scénario **B** — R1 & R2 → R1 d’abord |

Détail : `public/rapport.html`.

---

## Local

```bash
npm install
cp .env.example .env.local
npm run dev
```

http://localhost:3000

---

## Variables

| Variable | Rôle |
|----------|------|
| `NEXT_PUBLIC_SUPABASE_URL` | URL Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clé publique |
| `SUPABASE_SERVICE_ROLE_KEY` | Écritures serveur |

---

## Supabase

Exécuter `supabase/migrations/001_systeme_expert.sql`.

---

## Vercel

Relier le dépôt, ajouter les env, `vercel --prod` ou push `master`.

---

## Pages

| Route | Rôle |
|-------|------|
| `/` | Questionnaire + inférence |
| `/base` | Faits / règles |
| `/scenarios` | Scénarios A–D |
| `/rapport` | Rapport (panneau droit) + téléchargement |
