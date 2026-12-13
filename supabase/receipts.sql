-- =====================================================
-- Screenshot upload (Riwayat Pesanan)
-- Jalankan di Supabase SQL Editor
-- =====================================================

-- 1. Bucket 'receipts' untuk menyimpan screenshot beranda aplikasi
insert into storage.buckets (id, name, public)
values ('receipts', 'receipts', true)
on conflict (id) do nothing;

drop policy if exists "Public read receipts" on storage.objects;
create policy "Public read receipts"
  on storage.objects for select
  using (bucket_id = 'receipts');

drop policy if exists "Authenticated upload receipts" on storage.objects;
create policy "Authenticated upload receipts"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'receipts');

drop policy if exists "Owner delete receipts" on storage.objects;
create policy "Owner delete receipts"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'receipts');

-- 2. Kolom screenshot_url di tabel purchases
alter table public.purchases
  add column if not exists screenshot_url text;

-- 3. Pastikan user login hanya bisa mengupdate barisnya sendiri
--    (dipakai saat menyimpan screenshot_url dari halaman riwayat)
drop policy if exists "Users update own purchases" on public.purchases;
create policy "Users update own purchases"
  on public.purchases for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
