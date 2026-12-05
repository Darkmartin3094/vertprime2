-- Vertprime : schéma initial minimal. Exécuter dans Supabase SQL Editor.
-- Les utilisateurs ne peuvent jamais s'attribuer le rôle admin eux-mêmes.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  role text not null default 'client' check (role in ('client','admin')),
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'); $$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;
create policy "client reads own profile" on public.profiles for select to authenticated using (id = auth.uid() or public.is_admin());
-- Aucun client ne peut modifier directement son profil ou son rôle.
revoke insert, update, delete on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
create policy "admin reads all profiles" on public.profiles for select to authenticated using (public.is_admin());
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$ begin insert into public.profiles (id,email,role) values (new.id,new.email,'client'); return new; end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();
-- Après avoir créé votre compte propriétaire, attribuez-lui le rôle admin via SQL Editor :
-- update public.profiles set role='admin' where email='VOTRE_COURRIEL_VERIFIE';
