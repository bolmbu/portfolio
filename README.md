# Atiwit Cooperative Education Portfolio

Web Portfolio สำหรับสมัครสหกิจศึกษา สร้างด้วย Next.js และออกแบบให้รองรับทั้ง Computer และ Smart Phone

## สิ่งที่มีในโปรเจกต์

- หน้า Home พร้อมรูปโปรไฟล์แบบ Placeholder
- About Me และ Education
- Featured Project: Sketch2Spec
- หน้ารายละเอียดโครงการ Sketch2Spec
- Projects เพิ่มเติม
- Technical Skills และ Soft Skills
- Activities
- Certifications พร้อมภาพใบรับรอง Oracle จริง 3 ใบในหน้า Home
- Contact และ Social Links
- Responsive Navigation สำหรับมือถือ
- Placeholder สำหรับรูปทั้งหมด

## แก้ไขข้อมูลส่วนตัว

ข้อมูลทั้งหมดอยู่ในไฟล์:

```text
data/portfolio.ts
```

แก้ไขรายการต่อไปนี้ก่อนเผยแพร่:

- ชื่อมหาวิทยาลัยและคณะ
- ช่วงปีการศึกษา
- GPA
- อีเมล
- GitHub
- LinkedIn
- รายละเอียดผลงานอื่น
- กิจกรรม
- ใบรับรองเพิ่มเติม (ใบรับรอง Oracle 3 ใบถูกใส่ไว้แล้ว)
- ลิงก์ GitHub และ Demo ของ Sketch2Spec

## ใบรับรองที่ใส่ไว้แล้ว

ใบรับรองทั้ง 3 ใบแสดงเป็นรูปภาพในส่วน Certifications ของหน้า Home โดยไม่มีปุ่มดาวน์โหลดไฟล์ PDF:

- Oracle Cloud Success Navigator Essentials - 12 พฤษภาคม 2025
- Oracle Fusion Cloud Applications SCM Certified Foundations Associate - 11 พฤษภาคม 2025
- Oracle Fusion Cloud Applications HCM Certified Foundations Associate - 8 พฤษภาคม 2025

ไฟล์รูปอยู่ใน:

```text
public/images/certificates/
```

## เปลี่ยน Placeholder เป็นรูปจริง

ในหน้าเว็บจะมีส่วน Placeholder ระบุชื่อรูปที่ควรใส่ สามารถแทนที่ด้วย `next/image` ได้ ตัวอย่าง:

```tsx
import Image from "next/image";

<Image
  src="/images/profile.jpg"
  alt="รูปโปรไฟล์ของ Atiwit Sombatyanuchit"
  width={800}
  height={1000}
/>
```

ให้สร้างโฟลเดอร์:

```text
public/images/
```

แล้วนำรูปไปวางในโฟลเดอร์ดังกล่าว

## วิธีรัน

ต้องมี Node.js 20 ขึ้นไป

```bash
npm install
npm run dev
```

เปิด:

```text
http://localhost:3000
```

## วิธี Build ตรวจสอบก่อนเผยแพร่

```bash
npm run build
npm run start
```

## นำขึ้น Vercel

1. สร้าง Repository บน GitHub
2. Push โปรเจกต์นี้ขึ้น GitHub
3. เข้า Vercel และเลือก Import Project
4. เลือก Repository ของ Portfolio
5. กด Deploy
6. เปิดลิงก์ Production ด้วยโหมดไม่ระบุตัวตนเพื่อตรวจสอบว่าเข้าถึงแบบสาธารณะได้

## Checklist ก่อนส่งสมัครสหกิจ

- แก้ Placeholder และข้อความวงเล็บเหลี่ยมทั้งหมด
- ตรวจตัวสะกดภาษาไทยและภาษาอังกฤษ
- ตรวจการแสดงผลบนมือถือและคอมพิวเตอร์
- ทดสอบทุกลิงก์
- ตรวจว่า GitHub Repository ไม่มี API Key หรือรหัสผ่าน
- ไม่ใส่ที่อยู่บ้าน วันเกิด เลขบัตรประชาชน หรือข้อมูลสำคัญ
- ไม่สร้างปุ่มดาวน์โหลด Resume หรือ Transcript
- เปิดเว็บไซต์แบบสาธารณะ
