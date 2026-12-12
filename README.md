# ApexCare VisitClear

Pre-visit **administrative clearance** for **ApexCare Health** (Boston IDN).  
Forward-chaining policy engine: 4 intake signals · 3 IF…THEN policies · conflict resolution · inference audit.

**Live:** https://systeme-expert-ilias.vercel.app  

**Ops brief (HTML download):** [`public/rapport.html`](./public/rapport.html) · site page [/rapport](https://systeme-expert-ilias.vercel.app/rapport)

Author: **Ilias Kharbouch**

---

## Model (course checklist)

| Item | Content |
|------|---------|
| Role | Pre-visit admin clearance (ApexCare) |
| 4 facts | `type_rdv`, `nature_rdv`, `documents_fournis`, `confirmation_recue` |
| 3 rules | R1 confirmation · R2 new-patient docs · R3 front desk (chains from R2) |
| Simulation | Lab **A** — exactly 2 facts → R2 then R3 |
| Conflict | Lab **B** — R1 & R2 → R1 first (priority) |

Full write-up + member/engineering guides: `public/rapport.html`.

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

## Environment

| Variable | Role |
|----------|------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server writes (recommended) |

Engine runs without env; audit persistence needs Supabase.

---

## Supabase

Run `supabase/migrations/001_systeme_expert.sql` (SQL Editor or CLI after `supabase link`).

Tables: `consultations`, `faits_consultation`, `trace_inference`.

---

## Vercel

1. Connect `iliaskh05/systeme-expert-ilias`
2. Set the three env vars (Production + Preview)
3. `vercel --prod` or push to `master`

---

## Routes

| Path | Purpose |
|------|---------|
| `/` | Guided intake + VisitClear |
| `/base` | Policy library |
| `/scenarios` | Clearance labs A–D |
| `/rapport` | Ops brief + download |
| `/rapport.html` | Standalone HTML brief |

API: `POST /api/inferer` · `GET /api/scenario?id=A`

---

## Layout

```
src/lib/brand.ts           # ApexCare / VisitClear
src/lib/moteur.ts          # forward chaining
src/lib/connaissances.ts   # facts, policies, labs
src/lib/persist.ts         # Supabase audit
public/rapport.html        # downloadable brief
```
