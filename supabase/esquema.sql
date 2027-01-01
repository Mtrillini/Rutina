-- Tabla única de Rutina: una fila por usuaria y por solapa, con su bloque JSON.
-- Ya está aplicada en el proyecto Supabase "rutina"; queda acá como referencia.
create table if not exists public.datos (
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  solapa      text not null check (solapa in ('finanzas', 'rutina', 'dieta', 'bienestar')),
  contenido   jsonb not null default '{}'::jsonb,
  actualizado timestamptz not null default now(),
  primary key (user_id, solapa)
);

-- Cada usuaria ve y cambia solo sus filas.
alter table public.datos enable row level security;

create policy "ver mis datos"    on public.datos for select to authenticated using ((select auth.uid()) = user_id);
create policy "crear mis datos"  on public.datos for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "editar mis datos" on public.datos for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "borrar mis datos" on public.datos for delete to authenticated using ((select auth.uid()) = user_id);
