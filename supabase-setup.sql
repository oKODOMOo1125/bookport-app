-- ===========================================================
-- ชั้นหนังสือของฉัน — ตั้งค่าฐานข้อมูล Supabase
-- วางทั้งหมดนี้ใน Supabase → SQL Editor → Run
-- ===========================================================

-- ตารางเก็บข้อมูลชั้นหนังสือ: 1 แถวต่อ 1 ผู้ใช้ เก็บข้อมูลทั้งก้อนเป็น JSONB
create table if not exists public.libraries (
  user_id    uuid primary key references auth.users on delete cascade,
  data       jsonb,
  updated_at timestamptz default now()
);

-- เปิด Row Level Security (สำคัญ! กันไม่ให้เห็นข้อมูลข้ามคน)
alter table public.libraries enable row level security;

-- อนุญาตให้ผู้ใช้เข้าถึงได้เฉพาะแถวของตัวเองเท่านั้น
create policy "own row select" on public.libraries
  for select using (auth.uid() = user_id);

create policy "own row insert" on public.libraries
  for insert with check (auth.uid() = user_id);

create policy "own row update" on public.libraries
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
