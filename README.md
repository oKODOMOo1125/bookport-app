# ชั้นหนังสือของฉัน — เว็บ + แอป (PWA) + ซิงก์ข้ามอุปกรณ์

โปรเจกต์ Vite + React ที่เป็นทั้งเว็บและแอปติดตั้งได้ (PWA) และซิงก์ข้อมูลข้ามอุปกรณ์ผ่าน Supabase

> ถ้ายังไม่ตั้งค่า Supabase แอปจะทำงาน **แบบเครื่องเดียว** (เก็บใน IndexedDB) ได้ตามปกติ — ตั้งค่าเมื่อพร้อมแล้วค่อยซิงก์ได้

---

## 1) รันในเครื่อง (ลองก่อน)

ต้องมี Node.js 18+ ติดตั้งไว้ จากนั้น:

```bash
npm install
npm run dev
```

เปิด http://localhost:5173 — ตอนนี้ยังเป็นโหมดเครื่องเดียว (ยังไม่ล็อกอิน)

---

## 2) เปิดซิงก์ข้ามอุปกรณ์ด้วย Supabase (ฟรี)

1. สมัคร/เข้า https://supabase.com แล้วกด **New project** (รอสร้างสักครู่)
2. ไปที่ **SQL Editor** → วางเนื้อหาจากไฟล์ `supabase-setup.sql` ทั้งหมด → กด **Run**
   (สร้างตาราง `libraries` + เปิด Row Level Security ให้แต่ละคนเห็นเฉพาะข้อมูลตัวเอง)
3. ไปที่ **Authentication → Providers → Email** แล้วเปิดใช้งาน
   - อยากให้ทดสอบง่าย ปิด *Confirm email* ไว้ก่อนได้ (ไม่ต้องยืนยันอีเมล)
4. ไปที่ **Project Settings → API** คัดลอก 2 ค่านี้:
   - **Project URL**
   - **anon public** key  (เปิดเผยได้ ปลอดภัยเพราะมี RLS)
5. คัดลอกไฟล์ `.env.example` เป็น `.env` แล้วใส่ค่า:

```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGci...
```

รัน `npm run dev` อีกครั้ง คราวนี้จะมีหน้าล็อกอิน/สมัครให้แล้ว

---

## 3) เอาขึ้นออนไลน์ + อัปเดตอัตโนมัติ (GitHub → Netlify/Vercel)

1. สร้าง repo บน **GitHub** แล้ว push โฟลเดอร์นี้ขึ้นไป
   ```bash
   git init
   git add .
   git commit -m "first commit"
   git branch -M main
   git remote add origin <ลิงก์ repo ของคุณ>
   git push -u origin main
   ```
2. เข้า **Netlify** (app.netlify.com) หรือ **Vercel** (vercel.com) → **Import / Add new project** → เลือก repo นี้
   - Build command: `npm run build`  · Output: `dist`  (ปกติระบบตรวจให้เอง)
3. ตั้ง **Environment Variables** บนโฮสต์ ใส่ 2 ค่าเดียวกับใน `.env`
   (Netlify: Site settings → Environment · Vercel: Project → Settings → Environment Variables)
4. กด **Deploy** → ได้ลิงก์ https

ต่อจากนี้ ทุกครั้งที่ push โค้ดขึ้น GitHub โฮสต์จะ build ใหม่เอง และเครื่องที่ติดตั้งแอปไว้จะอัปเดตอัตโนมัติ
(ใช้ `vite-plugin-pwa` แบบ autoUpdate — โหลดเวอร์ชันใหม่ให้เองเมื่อเปิดแอปครั้งถัดไป)

---

## 4) ติดตั้งเป็นแอปบนเครื่อง

เปิดลิงก์จากข้อ 3 บนอุปกรณ์ แล้ว:
- **iPhone/iPad (Safari):** ปุ่มแชร์ → “เพิ่มไปยังหน้าจอโฮม”
- **Android (Chrome):** เมนู ⋮ → “ติดตั้งแอป”
- **คอม (Chrome/Edge):** ไอคอน “ติดตั้ง” ในแถบที่อยู่

---

## ข้อมูล & การซิงก์ทำงานยังไง

- **ล็อกอินแล้ว** → ข้อมูลเก็บบน Supabase ใช้บัญชีเดียวกันล็อกอินเครื่องไหนก็เห็นข้อมูลเดิม
- ทุกการเพิ่ม/แก้/ลบ จะเซฟลงเครื่องทันที (IndexedDB) แล้วซิงก์ขึ้นคลาวด์ มีแถบสถานะบอก “ซิงก์ขึ้นคลาวด์แล้ว / รอซิงก์เมื่อออนไลน์”
- **ออฟไลน์** ก็ใช้งานได้ พอกลับมาออนไลน์แล้วเปิดแอปอีกครั้งจะซิงก์ให้
- กด “ใช้แบบเครื่องเดียวก่อน” ที่หน้าล็อกอิน = ไม่ซิงก์ เก็บในเครื่องอย่างเดียว
- ออกจากระบบได้ที่ไอคอนเฟือง (⚙) → ส่วน “บัญชี”

> หมายเหตุ: ถ้าเปิดแอปพร้อมกัน 2 เครื่องและแก้พร้อมกัน ระบบใช้กติกา “ฉบับที่บันทึกล่าสุดชนะ” (last-write-wins) — เปิด/รีเฟรชใหม่จะได้ข้อมูลล่าสุดเสมอ

---

## โครงไฟล์

```
index.html              หน้า HTML หลัก
vite.config.js          ตั้งค่า build + PWA (service worker + manifest)
.env.example            ตัวอย่างค่า Supabase (คัดลอกเป็น .env)
supabase-setup.sql      SQL สร้างตาราง + RLS
public/                 ไอคอนแอป
src/
  main.jsx              จุดเริ่ม + จัดการล็อกอิน แล้วส่งฟังก์ชันซิงก์เข้าแอป
  App.jsx               ตัวแอปทั้งหมด (ตรรกะหลัก)
  Auth.jsx              หน้าเข้าสู่ระบบ/สมัคร
  lib/supabase.js       เชื่อม Supabase + อ่าน/เขียนข้อมูลคลาวด์
```

แก้ฟีเจอร์ในแอป = แก้ `src/App.jsx` เป็นหลัก แล้ว push ขึ้น GitHub เดี๋ยวอัปเดตเองทุกเครื่อง
