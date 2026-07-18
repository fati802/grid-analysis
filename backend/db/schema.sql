-- saved networks
create table networks (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  config_json jsonb not null,
  is_template boolean default false,
  created_at timestamp default now(),
  updated_at timestamp default now()
);

-- simulation run history
create table simulation_results (
  id uuid primary key default gen_random_uuid(),
  network_id uuid references networks(id) on delete cascade,
  results_json jsonb not null,
  converged boolean,
  run_at timestamp default now()
);
