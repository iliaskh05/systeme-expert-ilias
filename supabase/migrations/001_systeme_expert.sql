-- Système expert RDV — Ilias Kharbouch
-- Tables pour persister consultations + traces

create extension if not exists "pgcrypto";

create table if not exists consultations (
  id uuid primary key default gen_random_uuid(),
  cree_le timestamptz not null default now(),
  verdict text not null,
  nb_cycles int not null,
  source text not null default 'formulaire'
);

create table if not exists faits_consultation (
  id bigserial primary key,
  consultation_id uuid not null references consultations(id) on delete cascade,
  fait_code text not null,
  valeur text not null,
  origine text not null check (origine in ('initial', 'deduit')),
  regle_code text,
  num_cycle int not null default 0,
  unique (consultation_id, fait_code)
);

create table if not exists trace_inference (
  id bigserial primary key,
  consultation_id uuid not null references consultations(id) on delete cascade,
  num_cycle int not null,
  type_etape text not null check (type_etape in ('declenchement', 'fin')),
  regle_code text,
  ensemble_conflit text,
  critere_choix text,
  fait_code text,
  fait_valeur text,
  explication text not null
);

alter table consultations enable row level security;
alter table faits_consultation enable row level security;
alter table trace_inference enable row level security;

-- Accès public lecture/écriture pour démo pédagogique (anonyme)
create policy "demo_consultations_all" on consultations
  for all using (true) with check (true);
create policy "demo_faits_all" on faits_consultation
  for all using (true) with check (true);
create policy "demo_trace_all" on trace_inference
  for all using (true) with check (true);
