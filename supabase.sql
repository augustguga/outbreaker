-- OUTBREAKER: contas, personagens e mundos. Rode uma vez no SQL Editor do Supabase.
create table if not exists public.characters(id text primary key,user_id uuid not null default auth.uid() references auth.users on delete cascade,name text not null,data jsonb not null default '{}',updated_at timestamptz not null default now());
create table if not exists public.worlds(id uuid primary key default gen_random_uuid(),owner uuid not null default auth.uid() references auth.users on delete cascade,name text not null,seed bigint not null,code text not null unique default upper(substr(md5(gen_random_uuid()::text),1,8)),data jsonb not null default '{}',created_at timestamptz not null default now());
create table if not exists public.world_members(world_id uuid references public.worlds on delete cascade,user_id uuid references auth.users on delete cascade,primary key(world_id,user_id));
create table if not exists public.world_chunks(world_id uuid references public.worlds on delete cascade,key text,data jsonb not null,primary key(world_id,key));
alter table public.characters enable row level security;
alter table public.worlds enable row level security;
alter table public.world_members enable row level security;
alter table public.world_chunks enable row level security;
create or replace function public.is_member(w uuid) returns boolean language sql stable security definer set search_path='' as $$select exists(select 1 from public.world_members m where m.world_id=w and m.user_id=(select auth.uid()))$$;
create policy "own characters" on public.characters for all to authenticated using(user_id=(select auth.uid())) with check(user_id=(select auth.uid()));
create policy "member reads world" on public.worlds for select to authenticated using(public.is_member(id));
create policy "member updates world" on public.worlds for update to authenticated using(public.is_member(id)) with check(public.is_member(id));
create policy "own membership" on public.world_members for select to authenticated using(user_id=(select auth.uid()));
create policy "member chunks" on public.world_chunks for all to authenticated using(public.is_member(world_id)) with check(public.is_member(world_id));
-- membros so mexem no progresso, nunca no dono, no codigo ou na semente
revoke update on public.worlds from authenticated,anon;
grant select on public.worlds,public.world_members to authenticated;
grant update(data) on public.worlds to authenticated;
grant select,insert,update,delete on public.characters,public.world_chunks to authenticated;
create or replace function public.create_world(p_name text,p_seed bigint) returns public.worlds language plpgsql security definer set search_path='' as $$declare w public.worlds;begin if auth.uid() is null then raise exception 'login';end if;insert into public.worlds(owner,name,seed) values(auth.uid(),left(p_name,40),p_seed) returning * into w;insert into public.world_members values(w.id,auth.uid());return w;end$$;
create or replace function public.join_world(p_code text) returns public.worlds language plpgsql security definer set search_path='' as $$declare w public.worlds;begin if auth.uid() is null then raise exception 'login';end if;select * into w from public.worlds where code=upper(trim(p_code));if not found then raise exception 'not found';end if;insert into public.world_members values(w.id,auth.uid()) on conflict do nothing;return w;end$$;
revoke execute on function public.create_world(text,bigint),public.join_world(text),public.is_member(uuid) from public,anon;
grant execute on function public.create_world(text,bigint),public.join_world(text),public.is_member(uuid) to authenticated;
-- canal em tempo real so para membros do mundo
create policy "world rx" on realtime.messages for select to authenticated using(realtime.topic() like 'world:%' and public.is_member(split_part(realtime.topic(),':',2)::uuid));
create policy "world tx" on realtime.messages for insert to authenticated with check(realtime.topic() like 'world:%' and public.is_member(split_part(realtime.topic(),':',2)::uuid));
-- apagar um mundo: o dono apaga para todos, convidado so sai
create or replace function public.leave_world(p_id uuid) returns text language plpgsql security definer set search_path='' as $$declare o uuid;begin if auth.uid() is null then raise exception 'login';end if;if not exists(select 1 from public.world_members m where m.world_id=p_id and m.user_id=auth.uid()) then raise exception 'not found';end if;select owner into o from public.worlds where id=p_id;if o=auth.uid() then delete from public.worlds where id=p_id;return 'apagado';end if;delete from public.world_members where world_id=p_id and user_id=auth.uid();return 'saiu';end$$;
revoke execute on function public.leave_world(uuid) from public,anon;
grant execute on function public.leave_world(uuid) to authenticated;
