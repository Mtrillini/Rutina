-- Tabla única de Rutina: una fila por usuaria y por solapa, con su bloque JSON.
create table if not exists public.datos (
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  solapa      text not null check (solapa in ('rutina', 'dieta', 'finanzas')),
  contenido   jsonb not null default '{}'::jsonb,
  actualizado timestamptz not null default now(),
  primary key (user_id, solapa)
);

-- Cada usuaria ve y cambia solo sus filas.
alter table public.datos enable row level security;

create policy "ver lo propio"    on public.datos for select using (auth.uid() = user_id);
create policy "crear lo propio"  on public.datos for insert with check (auth.uid() = user_id);
create policy "cambiar lo propio" on public.datos for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "borrar lo propio" on public.datos for delete using (auth.uid() = user_id);
