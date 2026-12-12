# Système expert RDV — Ilias Kharbouch

Préparation **administrative** d’un rendez-vous (clinique fictive **Clinique Nord Santé**).  
Système expert **symbolique** : 4 faits + 3 règles SI… ALORS + chaînage avant.  
Aucun avis médical. Aucune information inventée (inconnu ≠ faux).

**Stack :** Next.js (App Router) · TypeScript · Supabase · Vercel  

**Site :** https://systeme-expert-ilias.vercel.app  

**Rapport complet (HTML téléchargeable) :** [`public/rapport.html`](./public/rapport.html)  
→ aussi sur le site : [/rapport](https://systeme-expert-ilias.vercel.app/rapport) (bouton *Télécharger*)

---

## Contenu pédagogique (consignes)

| Élément | Contenu |
|--------|---------|
| Rôle | Assistant admin. clinique fictive |
| 4 faits | `type_rdv`, `nature_rdv`, `documents_fournis`, `confirmation_recue` |
| 3 règles | R1 confirmation · R2 documents 1ʳᵉ · R3 accueil (dépend de R2) |
| Simulation | Scénario **A** : exactement 2 faits → R2 puis R3 |
| Conflit | Scénario **B** : R1 et R2 applicables → **R1** (priorité) |

Le **rapport + guide utilisateur + document technique** est dans `public/rapport.html` (pas seulement ce README).

---

## Lancer en local

```bash
npm install
cp .env.example .env.local
# renseigner les clés Supabase (optionnel pour tester l’inférence seule)
npm run dev
```

Ouvrir http://localhost:3000

### Scripts

```bash
npm run build   # build production
npm run start   # servir le build
```

---

## Variables d’environnement

| Variable | Rôle |
|----------|------|
| `NEXT_PUBLIC_SUPABASE_URL` | URL projet Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clé publique |
| `SUPABASE_SERVICE_ROLE_KEY` | Écriture serveur (recommandé) |

Sans ces variables, l’inférence fonctionne quand même (pas de persistance).

---

## Supabase

1. Créer un projet Supabase (ou utiliser un existant).
2. Exécuter le SQL de `supabase/migrations/001_systeme_expert.sql`  
   (SQL Editor, ou CLI après `supabase link`).
3. Tables créées : `consultations`, `faits_consultation`, `trace_inference`.

---

## Déployer sur Vercel

1. Relier le dépôt GitHub `iliaskh05/systeme-expert-ilias`.
2. Ajouter les 3 variables d’environnement (Production + Preview).
3. Déployer :

```bash
vercel --prod
```

Ou simplement `git push` si le projet est déjà lié à Vercel.

---

## Pages de l’application

| Route | Description |
|-------|-------------|
| `/` | Questionnaire + inférence + trace |
| `/base` | Faits et règles |
| `/scenarios` | Scénarios A–D (démo cours) |
| `/rapport` | Livrable + téléchargement HTML |
| `/rapport.html` | Rapport standalone (guides user + tech) |

API : `POST /api/inferer` · `GET /api/scenario?id=A`

---

## Structure utile

```
src/lib/moteur.ts          # chaînage avant
src/lib/connaissances.ts   # faits, règles, scénarios
src/lib/persist.ts         # écriture Supabase
src/app/api/               # routes API
public/rapport.html        # rapport téléchargeable
supabase/migrations/       # schéma SQL
```

---

Réalisé par **Ilias Kharbouch** — Techniques d’IA.
