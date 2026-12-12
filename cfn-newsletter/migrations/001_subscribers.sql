create table if not exists subscribers (
  id bigserial primary key,
  email text not null unique,
  branch text not null,
  interests text[] not null default '{}',
  journey text not null default '',
  created_at timestamptz not null default now()
);
