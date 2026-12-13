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

-- ─── Espace restaurants (13 déc. 2026) ───────────────────────────────────────
-- Vues des fiches et clics sur « Demander une offre », comptés par le site (/api/stat).
create table if not exists public.statistiques (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  lieu text not null,      -- slug du lieu
  type text not null check (type in ('vue', 'clic_devis', 'apparition'))  -- apparition : montré dans les résultats d'une recherche (13 déc.)
);
create index if not exists statistiques_lieu_date on public.statistiques (lieu, created_at);

-- Lien privé de chaque restaurant vers son espace (/espace/<jeton>). lieu = 'admin' : vue d'ensemble de Tchintchin.
create table if not exists public.acces_espace (
  jeton text primary key default replace(gen_random_uuid()::text, '-', ''),
  lieu text not null unique,
  created_at timestamptz not null default now()
);

-- Demandes (de l'accueil ou de la page devis) transmises par Tchintchin à un restaurant.
create table if not exists public.transmissions (
  demande_id bigint not null references public.demandes (id) on delete cascade,
  lieu text not null,
  created_at timestamptz not null default now(),
  primary key (demande_id, lieu)
);

alter table public.statistiques enable row level security;
alter table public.acces_espace enable row level security;
alter table public.transmissions enable row level security;
grant select, insert, update, delete on public.statistiques, public.acces_espace, public.transmissions to service_role;

-- Vues et clics par mois (heure de Genève) pour un lieu.
drop function if exists public.stats_par_mois(text);
create or replace function public.stats_par_mois(p_lieu text)
returns table (mois date, vues bigint, clics bigint, apparitions bigint)
language sql stable set search_path = public as $$
  select date_trunc('month', created_at at time zone 'Europe/Zurich')::date as mois,
         count(*) filter (where type = 'vue') as vues,
         count(*) filter (where type = 'clic_devis') as clics,
         count(*) filter (where type = 'apparition') as apparitions
  from statistiques where lieu = p_lieu
  group by 1 order by 1 desc;
$$;

-- Vues et clics de tous les lieux depuis une date (vue d'ensemble admin).
drop function if exists public.stats_par_lieu(timestamptz);
create or replace function public.stats_par_lieu(p_depuis timestamptz)
returns table (lieu text, vues bigint, clics bigint, apparitions bigint)
language sql stable set search_path = public as $$
  select lieu,
         count(*) filter (where type = 'vue') as vues,
         count(*) filter (where type = 'clic_devis') as clics,
         count(*) filter (where type = 'apparition') as apparitions
  from statistiques where created_at >= p_depuis
  group by 1;
$$;

revoke execute on function public.stats_par_mois(text), public.stats_par_lieu(timestamptz) from public, anon, authenticated;
grant execute on function public.stats_par_mois(text), public.stats_par_lieu(timestamptz) to service_role;

-- Connexion à la page admin de l'espace (13 déc. 2026) : un lien à usage unique est envoyé à contact@,
-- il ouvre une session (cookie) de 30 jours. type = 'code' (15 min, usage unique) ou 'session'.
create table if not exists public.sessions_admin (
  jeton text primary key default replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', ''),
  type text not null check (type in ('code', 'session')),
  expire_at timestamptz not null,
  created_at timestamptz not null default now()
);
alter table public.sessions_admin enable row level security;
grant select, insert, delete on public.sessions_admin to service_role;
