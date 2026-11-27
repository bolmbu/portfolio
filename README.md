# Atiwit — Developer Portfolio

พอร์ตโฟลิโอ Next.js สำหรับสมัครสหกิจศึกษา / ฝึกงานด้าน Front-End, Back-End และ Full-Stack

## รันผ่าน VS Code Terminal

ใช้ Node.js 20.9 ขึ้นไป (แนะนำ Node.js 22 LTS)

```powershell
npm ci
npm run dev
```

เปิด http://localhost:3000

ตรวจ Production Build:

```powershell
npm run build
npm start
```

## สิ่งที่ปรับใหม่

- ฟอนต์ไทย IBM Plex Sans Thai และอังกฤษ DM Sans ติดตั้งผ่าน Fontsource และเสิร์ฟจากเว็บเอง
- เลย์เอาต์เน้นภาพผลงาน ลดกล่องซ้ำ เลขตกแต่ง และพื้นที่ว่างที่ไม่จำเป็น
- ใช้ Radix Dialog สำหรับวิดีโอ ใบรับรอง และเมนูมือถือ รองรับปุ่ม Escape และจัดการ keyboard focus
- ใช้ Radix Accordion สำหรับอ่านวิธีพัฒนา Sketch2Spec ทีละหัวข้อ
- ใช้ Lucide สำหรับไอคอน UI (ไอคอนทั่วไป ไม่ใช่โลโก้แบรนด์)
- เมนูแสดงส่วนที่กำลังอ่าน รองรับจอเล็กและ reduced motion
- GPA 3.42 พร้อมเรซูเม่ภาษาไทย/อังกฤษใน public/Atiwit_Resume.pdf
- เปลี่ยน GitHub เป็น https://github.com/bolmbu ทั้งเว็บและเรซูเม่
- ใช้ภาพโปรไฟล์ที่ดึงจากเรซูเม่ที่ผู้ใช้ส่งมา

## แก้เนื้อหา

- ข้อมูลส่วนตัว โปรเจกต์ ทักษะ และใบรับรอง: data/portfolio.ts
- หน้าแรกและการจัดวาง: app/page.tsx
- รูปแบบทั้งเว็บ: app/globals.css
- หน้ารายละเอียดโปรเจกต์: app/projects/*/page.tsx
- หน้าต่างวิดีโอ / ใบรับรอง: components/ProjectMedia.tsx
- ส่วนเปิดอ่านรายละเอียด: components/TechnicalAccordion.tsx
- เมนู: components/Navbar.tsx
- รูปและวิดีโอ: public/images/
- PDF ที่ดาวน์โหลดได้: public/Atiwit_Resume.pdf

เนื้อหาโครงการอ้างอิงไฟล์เดิม เรซูเม่ และประวัติแชทที่ค้นพบ ไม่ใส่ค่า mAP, FPS หรือจำนวนข้อมูลที่ยังยืนยันไม่ได้ ข้อจำกัดของ Sketch2Spec เป็นข้อมูลจากการพัฒนาเวอร์ชันที่เคยคุยกัน ควรแก้ตามโปรเจกต์ปัจจุบันเมื่อมีผลใหม่

scripts/dev.mjs เป็นตัวส่งต่อคำสั่งไป Next.js เพื่อรองรับทั้ง npm run dev ตามปกติ และ preview server ที่ส่ง --host/--port/--strictPort ไม่มีบริการภายนอกหรือ secret ที่ต้องตั้งค่า

## แหล่ง components และ fonts

- Radix Dialog: https://www.radix-ui.com/primitives/docs/components/dialog
- Radix Accordion: https://www.radix-ui.com/primitives/docs/components/accordion
- Lucide React: https://lucide.dev/guide/react/
- IBM Plex Sans Thai: https://fontsource.org/fonts/ibm-plex-sans-thai
- DM Sans: https://fontsource.org/fonts/dm-sans

ติดตั้งเป็น dependencies ผ่าน npm ไม่ต้องคัดลอกโค้ดจากเว็บอื่น ไม่ต้องใช้บัญชีหรือ API key ของบริการเหล่านี้ ใบอนุญาตของแต่ละแพ็กเกจอยู่ในแพ็กเกจที่ติดตั้ง

## อัปเดตเว็บเดิมบน Vercel

แทนไฟล์ในโปรเจกต์เดิมด้วยไฟล์ใน ZIP นี้ โดยเก็บการตั้งค่า Git และ Vercel ของคุณไว้ รัน npm ci และ npm run build ก่อนอัปเดตผ่าน GitHub/Vercel ตามวิธีเดิม ไฟล์ชุดนี้ยังไม่ได้ push หรือ deploy ให้อัตโนมัติ

รูปบรรยากาศเป็นกันเองในส่วนเกี่ยวกับผม: public/images/profile/atiwit-casual.jpg ใช้ CSS จัดกรอบช่วงศีรษะถึงอก โดยเก็บไฟล์ต้นฉบับไว้ครบ รูปในเรซูเม่ยังเป็นรูปสุภาพเดิม
