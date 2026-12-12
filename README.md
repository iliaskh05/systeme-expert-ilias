# ApexCare VisitClear

Clearance **administrative** pré-visite pour **ApexCare Health** (réseau intégré, Boston).  
Moteur à chaînage avant : 4 signaux d’intake · 3 politiques SI… ALORS · résolution de conflit · audit d’inférence.

**En ligne :** https://systeme-expert-ilias.vercel.app  

**Rapport HTML :** [`public/rapport.html`](./public/rapport.html) · page [/rapport](https://systeme-expert-ilias.vercel.app/rapport)

Auteur : **Ilias Kharbouch**

---

## Modèle (consignes)

| Élément | Contenu |
|---------|---------|
| Rôle | Clearance admin. pré-visite (ApexCare) |
| 4 faits | `type_rdv`, `nature_rdv`, `documents_fournis`, `confirmation_recue` |
| 3 règles | R1 confirmation · R2 docs nouveau patient · R3 accueil (enchaîne sur R2) |
| Simulation | Lab **A** — exactement 2 faits → R2 puis R3 |
| Conflit | Lab **B** — R1 & R2 → R1 d’abord (priorité) |

Détail + guides : `public/rapport.html`.

---

## Local

```bash
npm install
cp .env.example .env.local
npm run dev
```

http://localhost:3000

```bash
npm run build
npm run start
```

---

## Variables d’environnement

| Variable | Rôle |
|----------|------|
| `NEXT_PUBLIC_SUPABASE_URL` | URL projet Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clé publique |
| `SUPABASE_SERVICE_ROLE_KEY` | Écritures serveur (recommandé) |

Le moteur tourne sans env ; la persistance d’audit nécessite Supabase.

---

## Supabase

Exécuter `supabase/migrations/001_systeme_expert.sql` (SQL Editor ou CLI après `supabase link`).

Tables : `consultations`, `faits_consultation`, `trace_inference`.

---

## Vercel

1. Relier `iliaskh05/systeme-expert-ilias`
2. Ajouter les 3 variables (Production + Preview)
3. `vercel --prod` ou push sur `master`

---

## Routes

| Chemin | Rôle |
|--------|------|
| `/` | Intake guidé + VisitClear |
| `/base` | Bibliothèque de politiques |
| `/scenarios` | Labs de clearance A–D |
| `/rapport` | Rapport + téléchargement |
| `/rapport.html` | Rapport HTML autonome |

API : `POST /api/inferer` · `GET /api/scenario?id=A`

---

## Structure

```
src/lib/brand.ts           # ApexCare / VisitClear
src/lib/moteur.ts          # chaînage avant
src/lib/connaissances.ts   # faits, politiques, labs
src/lib/persist.ts         # audit Supabase
public/rapport.html        # rapport téléchargeable
```
