-- Run once in the Neon SQL editor (or: psql "$DATABASE_URL" -f db/schema.sql).
create table if not exists newsletter_subscribers (
  email text primary key, lang text not null, created_at timestamptz not null default now());

create table if not exists posts (
  id serial primary key,
  slug text not null,
  lang text not null check (lang in ('es', 'en')),
  title text not null,
  description text not null default '',
  cover_url text,
  body text not null default '',
  author_email text not null,
  published_at timestamptz, -- null = draft
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (lang, slug)
);

create table if not exists contacts (
  id serial primary key,
  kind text not null check (kind in ('sponsor', 'partner', 'recruit')),
  status text not null default 'lead' check (status in ('lead', 'active', 'past')),
  name text not null,
  email text,
  phone text,
  org text,      -- sponsors / partners
  major text,    -- recruits
  semester text, -- recruits
  notes text,
  created_at timestamptz not null default now()
);

-- Extra panel users added from the dashboard; PANEL_EMAILS stays as the bootstrap admin list.
create table if not exists panel_users (
  email text primary key,
  added_by text not null,
  created_at timestamptz not null default now()
);
