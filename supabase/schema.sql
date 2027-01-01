-- ARAT_OF_RESIN order database and private photo storage.
-- Replace the zero UUID in owner policies with the owner's Supabase Auth User UID.

create table if not exists public.orders (
  id uuid primary key,
  created_at timestamptz not null default now(),
  customer_name text not null check (char_length(trim(customer_name)) between 1 and 120),
  customer_phone text not null check (char_length(trim(customer_phone)) between 6 and 40),
  delivery_address text not null check (char_length(trim(delivery_address)) between 8 and 600),
  frame_id text not null check (char_length(frame_id) between 1 and 80),
  frame_name text not null check (char_length(frame_name) between 1 and 120),
  price_inr integer not null default 500 check (price_inr = 500),
  customization_notes text not null default '' check (char_length(customization_notes) <= 1500),
  payment_method text not null default 'cod' check (payment_method = 'cod'),
  photo_path text not null check (photo_path like 'orders/%'),
  status text not null default 'new' check (status in ('new', 'confirmed', 'making', 'ready', 'delivered', 'cancelled'))
);

create index if not exists orders_created_at_desc_idx on public.orders (created_at desc);
alter table public.orders enable row level security;
revoke all on public.orders from anon, authenticated;
grant insert on public.orders to anon, authenticated;
grant select, update on public.orders to authenticated;

drop policy if exists "Customers can submit orders" on public.orders;
create policy "Customers can submit orders"
on public.orders for insert to anon, authenticated
with check (
  status = 'new'
  and payment_method = 'cod'
  and price_inr = 500
  and char_length(trim(customer_name)) between 1 and 120
  and char_length(trim(customer_phone)) between 6 and 40
  and char_length(trim(delivery_address)) between 8 and 600
  and char_length(customization_notes) <= 1500
  and photo_path like 'orders/%'
);

drop policy if exists "Owner can view orders" on public.orders;
create policy "Owner can view orders"
on public.orders for select to authenticated
using ((select auth.uid()) = '00000000-0000-0000-0000-000000000000'::uuid);

drop policy if exists "Owner can update orders" on public.orders;
create policy "Owner can update orders"
on public.orders for update to authenticated
using ((select auth.uid()) = '00000000-0000-0000-0000-000000000000'::uuid)
with check ((select auth.uid()) = '00000000-0000-0000-0000-000000000000'::uuid);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('order-photos', 'order-photos', false, 8388608, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Customers can upload order photos" on storage.objects;
create policy "Customers can upload order photos"
on storage.objects for insert to anon, authenticated
with check (
  bucket_id = 'order-photos'
  and name like 'orders/%'
  and lower(storage.extension(name)) in ('jpg', 'jpeg', 'png', 'webp')
);

drop policy if exists "Owner can view order photos" on storage.objects;
create policy "Owner can view order photos"
on storage.objects for select to authenticated
using (
  bucket_id = 'order-photos'
  and (select auth.uid()) = '00000000-0000-0000-0000-000000000000'::uuid
);

-- Enable owner dashboard live updates, if this table is not already in the publication.
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'orders'
  ) then
    execute 'alter publication supabase_realtime add table public.orders';
  end if;
end $$;
