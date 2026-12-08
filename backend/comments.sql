begin;

create schema if not exists site_feedback;
revoke all on schema site_feedback from public, anon, authenticated;

create table if not exists site_feedback.moderators (
    user_id uuid primary key references auth.users(id) on delete cascade
);

create table if not exists site_feedback.last_submission (
    user_id uuid primary key references auth.users(id) on delete cascade,
    submitted_at timestamptz not null
);
revoke all on all tables in schema site_feedback from public, anon, authenticated;

create table if not exists public.service_comments (
    id uuid primary key default gen_random_uuid(),
    service text not null check (service ~ '^[a-z0-9][a-z0-9_-]{0,63}$'),
    name text not null check (char_length(trim(name)) between 1 and 60),
    comment text not null check (char_length(trim(comment)) between 3 and 1000),
    approved boolean not null default false,
    created_at timestamptz not null default now()
);
create index if not exists service_comments_published
    on public.service_comments (service, created_at desc, id desc) where approved;
alter table public.service_comments enable row level security;

create or replace function public.is_comment_moderator()
returns boolean language sql stable security definer set search_path = ''
as $$
    select exists (select 1 from site_feedback.moderators where user_id = auth.uid())
$$;
revoke all on function public.is_comment_moderator() from public, anon, authenticated;
grant execute on function public.is_comment_moderator() to authenticated;

revoke all on public.service_comments from public, anon, authenticated;
grant select on public.service_comments to anon, authenticated;
grant update (approved), delete on public.service_comments to authenticated;

drop policy if exists published_comments on public.service_comments;
create policy published_comments on public.service_comments for select
    to anon, authenticated using (approved);

drop policy if exists moderator_read on public.service_comments;
create policy moderator_read on public.service_comments for select
    to authenticated using ((select public.is_comment_moderator()));

drop policy if exists moderator_approve on public.service_comments;
create policy moderator_approve on public.service_comments for update
    to authenticated using ((select public.is_comment_moderator()))
    with check ((select public.is_comment_moderator()));

drop policy if exists moderator_delete on public.service_comments;
create policy moderator_delete on public.service_comments for delete
    to authenticated using ((select public.is_comment_moderator()));

create or replace function public.submit_service_comment(
    p_service text, p_name text, p_comment text, p_website text default ''
)
returns void language plpgsql security definer set search_path = ''
as $$
declare
    visitor uuid := auth.uid();
    submitted timestamptz := statement_timestamp();
    clean_name text := regexp_replace(p_name, '^\s+|\s+$', '', 'g');
    clean_comment text := regexp_replace(p_comment, '^\s+|\s+$', '', 'g');
begin
    if visitor is null then
        raise insufficient_privilege;
    end if;
    if coalesce(p_website, '') <> '' then
        return;
    end if;
    if p_service is null or p_service !~ '^[a-z0-9][a-z0-9_-]{0,63}$'
        or clean_name is null or char_length(clean_name) not between 1 and 60
        or clean_comment is null or char_length(clean_comment) not between 3 and 1000 then
        raise exception using errcode = '22023', message = 'invalid_comment';
    end if;

    -- The unique key serializes simultaneous submissions from the same account.
    insert into site_feedback.last_submission as previous (user_id, submitted_at)
    values (visitor, submitted)
    on conflict (user_id) do update set submitted_at = excluded.submitted_at
    where previous.submitted_at <= excluded.submitted_at - interval '1 minute';
    if not found then
        raise exception using errcode = 'P0001', message = 'comment_rate_limited';
    end if;

    insert into public.service_comments(service, name, comment)
    values (p_service, clean_name, clean_comment);
end
$$;

revoke all on function public.submit_service_comment(text, text, text, text)
    from public, anon, authenticated;
grant execute on function public.submit_service_comment(text, text, text, text)
    to authenticated;

commit;
