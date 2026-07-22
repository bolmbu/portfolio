# Atiwit Cooperative Education Portfolio

Web Portfolio สำหรับสมัครสหกิจศึกษา พัฒนาด้วย Next.js และรองรับทั้งคอมพิวเตอร์และโทรศัพท์มือถือ

## เนื้อหาในเว็บไซต์

- หน้าแนะนำตัวและข้อมูลการศึกษา
- โปรเจกต์ Sketch2Spec พร้อมภาพและวิดีโอสาธิต
- โปรเจกต์ VirtualFence พร้อมภาพและวิดีโอสาธิต
- โปรเจกต์ Thai Handwriting Dataset พร้อมภาพและวิดีโอสาธิต
- Hard Skills และ Soft Skills
- ใบรับรอง Oracle จำนวน 3 ใบ
- ช่องทางการติดต่อ
- เมนู Responsive สำหรับโทรศัพท์มือถือ

## โครงสร้างหน้าสำคัญ

```text
app/page.tsx
app/projects/sketch2spec/page.tsx
app/projects/virtual-fence/page.tsx
app/projects/thai-handwriting/page.tsx
data/portfolio.ts
app/globals.css
```

รูปภาพและวิดีโอของโปรเจกต์อยู่ใน:

```text
public/images/projects/
```

## แก้ไขข้อมูล Portfolio

ข้อมูลชื่อ ประวัติ ทักษะ โปรเจกต์ และใบรับรองอยู่ใน:

```text
data/portfolio.ts
```

รูปโปรไฟล์บนหน้าแรกยังเป็น Placeholder สามารถเปลี่ยนเป็นรูปจริงได้ภายหลัง

## วิธีรัน

ต้องติดตั้ง Node.js 20 ขึ้นไป

```powershell
npm install
npm run dev
```

เปิดเว็บไซต์ที่:

```text
http://localhost:3000
```

หน้ารายละเอียดโปรเจกต์:

```text
http://localhost:3000/projects/sketch2spec
http://localhost:3000/projects/virtual-fence
http://localhost:3000/projects/thai-handwriting
```

## ตรวจสอบก่อนเผยแพร่

```powershell
npm run build
```

เมื่อ Build สำเร็จจึง Push ขึ้น GitHub:

```powershell
git add .
git commit -m "Update portfolio projects"
git push
```

Vercel จะ Deploy จาก Branch `main` โดยอัตโนมัติเมื่อเชื่อม Repository ไว้แล้ว

## หมายเหตุเกี่ยวกับวิดีโอ

วิดีโอสาธิตถูกลดขนาดเป็น 1280×720 และ 30 FPS เพื่อให้ไฟล์มีขนาดเหมาะกับ GitHub และโหลดบนเว็บไซต์ได้เร็วขึ้น

## Checklist ก่อนส่งสมัครสหกิจ

- ใส่รูปโปรไฟล์จริง
- ตรวจชื่อ คณะ สาขา และข้อมูลการติดต่อ
- ทดสอบภาพและวิดีโอของทั้ง 3 โปรเจกต์
- ตรวจหน้าเว็บบนโทรศัพท์มือถือ
- รัน `npm run build` ให้สำเร็จ
- ตรวจว่า Repository ไม่มี API Key รหัสผ่าน หรือข้อมูลสำคัญ
