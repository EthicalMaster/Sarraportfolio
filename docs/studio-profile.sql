-- Public, deliberately published biography only. No account credentials or phone.
create table public.studio_profile (
 id boolean primary key default true check(id),
 document jsonb check(document is null or (jsonb_typeof(document)='object' and octet_length(document::text)<50000)),
 revision integer not null default 0 check(revision>=0)
);
insert into public.studio_profile(id) values(true);
alter table public.studio_profile enable row level security;
revoke all on public.studio_profile from anon,authenticated;
grant select on public.studio_profile to anon,authenticated;
grant update(document,revision) on public.studio_profile to authenticated;
create policy "Visitors read published profile" on public.studio_profile for select to anon,authenticated using(true);
create policy "Editors publish profile" on public.studio_profile for update to authenticated
using(exists(select 1 from public.studio_editors where user_id=(select auth.uid())))
with check(exists(select 1 from public.studio_editors where user_id=(select auth.uid())));
