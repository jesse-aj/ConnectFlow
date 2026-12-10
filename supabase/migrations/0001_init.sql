-- ConnectFlow MVP schema. Run once in the Supabase SQL editor.

create table public.contacts (
  id            uuid primary key default gen_random_uuid(),
  owner_id      uuid not null references auth.users(id) on delete cascade,
  full_name     text not null check (length(trim(full_name)) > 0),
  phone         text not null check (phone ~ '^\+[1-9][0-9]{7,14}$'),
  date_added    date not null,
  consent_given boolean not null check (consent_given = true),
  consent_date  date not null,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  unique (owner_id, phone)
);

create table public.follow_ups (
  id                uuid primary key default gen_random_uuid(),
  owner_id          uuid not null references auth.users(id) on delete cascade,
  contact_id        uuid not null references public.contacts(id) on delete cascade,
  due_date          date not null,
  status            text not null default 'open' check (status in ('open', 'completed')),
  message_opened_at timestamptz,
  sent_confirmed_at timestamptz,
  created_at        timestamptz not null default now()
);
create index follow_ups_owner_status_due on public.follow_ups (owner_id, status, due_date);
create index follow_ups_contact on public.follow_ups (contact_id);

-- One row per leader: the editable WhatsApp message template.
create table public.settings (
  owner_id           uuid primary key references auth.users(id) on delete cascade,
  follow_up_template text not null check (follow_up_template like '%{name}%'),
  updated_at         timestamptz not null default now()
);

-- Row Level Security: each user only sees and changes their own rows.
-- No delete policies are created, so the app cannot delete contacts or follow-ups.
alter table public.contacts   enable row level security;
alter table public.follow_ups enable row level security;
alter table public.settings   enable row level security;

create policy "contacts owner select" on public.contacts for select using (owner_id = auth.uid());
create policy "contacts owner insert" on public.contacts for insert with check (owner_id = auth.uid());
create policy "contacts owner update" on public.contacts for update using (owner_id = auth.uid()) with check (owner_id = auth.uid());

create policy "follow_ups owner select" on public.follow_ups for select using (owner_id = auth.uid());
create policy "follow_ups owner insert" on public.follow_ups for insert with check (owner_id = auth.uid());
create policy "follow_ups owner update" on public.follow_ups for update using (owner_id = auth.uid()) with check (owner_id = auth.uid());

create policy "settings owner select" on public.settings for select using (owner_id = auth.uid());
create policy "settings owner insert" on public.settings for insert with check (owner_id = auth.uid());
create policy "settings owner update" on public.settings for update using (owner_id = auth.uid()) with check (owner_id = auth.uid());

-- Saves a contact and its follow-up (2 days after the add date, Accra time) in one transaction.
-- security invoker: RLS still applies to the caller.
create or replace function public.create_contact_with_follow_up(
  p_full_name text,
  p_phone text,
  p_consent boolean
)
returns uuid
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_owner uuid := auth.uid();
  v_today date := (now() at time zone 'Africa/Accra')::date;
  v_contact_id uuid;
begin
  if v_owner is null then
    raise exception 'Not signed in';
  end if;
  if p_consent is not true then
    raise exception 'Consent is required before saving a contact';
  end if;

  insert into public.contacts (owner_id, full_name, phone, date_added, consent_given, consent_date)
  values (v_owner, trim(p_full_name), p_phone, v_today, true, v_today)
  returning id into v_contact_id;

  insert into public.follow_ups (owner_id, contact_id, due_date)
  values (v_owner, v_contact_id, v_today + 2);

  return v_contact_id;
end;
$$;
