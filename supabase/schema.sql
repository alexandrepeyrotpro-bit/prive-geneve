-- Schéma Supabase pour Tchin
-- Déjà exécuté le 7 déc. 2026 dans le projet Supabase « tchin » (iljykmboturzzfrbaily, eu-central-1).

create table if not exists public.demandes (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  occasion text not null,
  date_evenement date,     -- null : « Je ne sais pas encore »
  date_flexible boolean not null default false,
  invites integer not null check (invites > 0),
  budget text not null,
  lieu text,               -- slugs des lieux choisis, séparés par des virgules
  cuisines text,           -- types de cuisine cochés, séparés par des virgules (9 déc. 2026)
  types_etablissement text, -- types d'établissement cochés, séparés par des virgules (9 déc. 2026)
  animations text,         -- animations et services souhaités (DJ, magicien…), séparés par des virgules
  envies text,
  prenom text not null,
  nom text not null,
  email text not null,
  telephone text not null,
  consentement boolean not null,
  source text,             -- page d'origine, pour compter les leads par canal
  statut text not null default 'nouvelle'  -- nouvelle, transmise, offre_envoyee, confirmee, perdue
);

create table if not exists public.partenaires (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  etablissement text not null,
  contact text not null,
  email text not null,
  telephone text not null,
  quartier text,
  capacite integer,
  message text,
  statut text not null default 'a_contacter'
);

-- Le site écrit avec la clé service_role côté serveur uniquement :
-- on active RLS sans politique publique pour que la clé anon ne puisse rien lire.
alter table public.demandes enable row level security;
alter table public.partenaires enable row level security;

grant select, insert, update on public.demandes, public.partenaires to service_role;

-- Vue pratique pour suivre le nombre de leads par mois et par lieu.
create or replace view public.leads_par_mois with (security_invoker = true) as
select date_trunc('month', created_at) as mois,
       coalesce(lieu, 'sans lieu précis') as lieu,
       count(*) as demandes
from public.demandes
group by 1, 2
order by 1 desc, 3 desc;
