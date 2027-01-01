-- =========================================================================
-- 모바일 청첩장 Supabase 스키마 (SQL Editor에 그대로 복사해 실행하세요)
-- 포함 기능:
--   1. rsvp_responses     : 참석 의사 전달 (신랑/신부만 조회, 하객은 제출만 가능)
--   2. guestbook_entries  : 포스트잇 방명록 (비밀번호 암호화 + 삭제 RPC)
--   3. snap_uploads       : 하객 스냅 사진 메타데이터 + Storage 버킷 정책
-- =========================================================================

create extension if not exists pgcrypto;

-- 1) 참석 의사 전달 (RSVP)
create table if not exists public.rsvp_responses (
  id uuid primary key default gen_random_uuid(),
  side text not null check (side in ('groom', 'bride')),
  attendance text not null check (attendance in ('yes', 'no')),
  name text not null,
  phone text default '',
  companions int not null default 1,
  meal text not null default 'yes' check (meal in ('yes', 'no', 'undecided')),
  memo text default '',
  created_at timestamptz not null default now()
);

alter table public.rsvp_responses enable row level security;

-- 누구나 참석 의사는 제출 가능 (개인정보 보호를 위해 anon 조회는 차단)
drop policy if exists "rsvp_public_insert" on public.rsvp_responses;
create policy "rsvp_public_insert"
  on public.rsvp_responses
  for insert
  to anon, authenticated
  with check (true);

-- 2) 방명록 (Guestbook)
create table if not exists public.guestbook_entries (
  id uuid primary key default gen_random_uuid(),
  writer text not null,
  password_hash text not null,
  message text not null,
  color text not null default 'cream' check (color in ('cream', 'butter', 'blush', 'sage')),
  created_at timestamptz not null default now()
);

alter table public.guestbook_entries enable row level security;

drop policy if exists "guestbook_public_select" on public.guestbook_entries;
create policy "guestbook_public_select"
  on public.guestbook_entries
  for select
  to anon, authenticated
  using (true);

drop policy if exists "guestbook_public_insert" on public.guestbook_entries;
create policy "guestbook_public_insert"
  on public.guestbook_entries
  for insert
  to anon, authenticated
  with check (true);

-- 비밀번호를 해싱하여 방명록 생성하는 RPC
create or replace function public.create_guestbook_entry(
  p_writer text,
  p_password text,
  p_message text,
  p_color text default 'cream'
)
returns jsonb
language plpgsql
security definer
as $$
declare
  v_row public.guestbook_entries;
begin
  insert into public.guestbook_entries (writer, password_hash, message, color)
  values (
    left(trim(p_writer), 20),
    crypt(trim(p_password), gen_salt('bf')),
    left(trim(p_message), 240),
    case when p_color in ('cream', 'butter', 'blush', 'sage') then p_color else 'cream' end
  )
  returning * into v_row;

  return jsonb_build_object(
    'id', v_row.id,
    'writer', v_row.writer,
    'message', v_row.message,
    'color', v_row.color,
    'created_at', v_row.created_at
  );
end;
$$;

-- 비밀번호 검증 후 방명록 삭제하는 RPC
create or replace function public.delete_guestbook_entry(
  p_id uuid,
  p_password text
)
returns boolean
language plpgsql
security definer
as $$
declare
  v_hash text;
begin
  select password_hash into v_hash
  from public.guestbook_entries
  where id = p_id;

  if v_hash is null then
    return false;
  end if;

  if v_hash = crypt(trim(p_password), v_hash) or v_hash = trim(p_password) then
    delete from public.guestbook_entries where id = p_id;
    return true;
  end if;

  return false;
end;
$$;

grant execute on function public.create_guestbook_entry(text, text, text, text) to anon, authenticated;
grant execute on function public.delete_guestbook_entry(uuid, text) to anon, authenticated;

-- 3) 하객 스냅 사진 (Storage Bucket + 메타 테이블)
insert into storage.buckets (id, name, public)
values ('wedding-snaps', 'wedding-snaps', true)
on conflict (id) do nothing;

create table if not exists public.snap_uploads (
  id uuid primary key default gen_random_uuid(),
  uploader_name text not null default '하객',
  storage_path text not null,
  public_url text not null,
  created_at timestamptz not null default now()
);

alter table public.snap_uploads enable row level security;

drop policy if exists "snap_public_insert" on public.snap_uploads;
create policy "snap_public_insert"
  on public.snap_uploads
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "snap_storage_upload" on storage.objects;
create policy "snap_storage_upload"
  on storage.objects
  for insert
  to anon, authenticated
  with check (bucket_id = 'wedding-snaps');

drop policy if exists "snap_storage_read" on storage.objects;
create policy "snap_storage_read"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'wedding-snaps');
