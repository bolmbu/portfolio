import Link from "next/link";
import Placeholder from "@/components/Placeholder";
import { featuredProject } from "@/data/portfolio";

export const metadata = {
  title: "Sketch2Spec | Atiwit Portfolio",
  description: "รายละเอียดโครงการ Sketch2Spec ระบบแปลงแปลน 2D เป็นโมเดล 3D"
};

export default function Sketch2SpecPage() {
  return (
    <main className="case-study">
      <div className="container">
        <nav className="case-nav">
          <Link href="/">← กลับหน้าหลัก</Link>
          <span>PROJECT CASE STUDY</span>
        </nav>

        <header className="case-hero">
          <div>
            <span className="eyebrow">FEATURED PROJECT</span>
            <h1>{featuredProject.title}</h1>
            <h2>{featuredProject.subtitle}</h2>
            <p>{featuredProject.overview}</p>
          </div>
          <div className="case-status">
            <span>สถานะโครงการ</span>
            <strong>กำลังพัฒนา</strong>
            <p>{featuredProject.status}</p>
          </div>
        </header>

        <Placeholder label="ภาพปก Sketch2Spec หรือภาพหน้า Dashboard" ratio="wide" />

        <section className="case-section case-two-columns">
          <div>
            <span className="case-section-number">01</span>
            <h2>ปัญหาที่ต้องการแก้ไข</h2>
          </div>
          <p>{featuredProject.problem}</p>
        </section>

        <section className="case-section">
          <div className="case-section-heading">
            <div>
              <span className="case-section-number">02</span>
              <h2>หน้าที่ที่รับผิดชอบ</h2>
            </div>
            <p>
              ระบุส่วนที่ตนเองดำเนินงานอย่างชัดเจน เพื่อให้ผู้พิจารณาเข้าใจบทบาทในโครงการ
            </p>
          </div>
          <div className="responsibility-grid">
            {featuredProject.responsibilities.map((item, index) => (
              <div className="responsibility-item" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-heading">
            <div>
              <span className="case-section-number">03</span>
              <h2>ขั้นตอนการทำงานของระบบ</h2>
            </div>
            <p>
              เปลี่ยน Placeholder ด้านล่างเป็นภาพจริงจากแต่ละขั้นตอนเมื่อเตรียมรูปเสร็จแล้ว
            </p>
          </div>

          <div className="workflow-grid">
            {[
              ["01", "Upload", "ผู้ใช้อัปโหลดภาพแปลนบ้าน"],
              ["02", "AI Detection", "โมเดลตรวจจับกำแพง ประตู และหน้าต่าง"],
              ["03", "2D Editing", "ตรวจสอบและแก้ไขผลลัพธ์ในมุมมอง 2D"],
              ["04", "3D Generation", "สร้างและแก้ไขโมเดลบ้านสามมิติ"]
            ].map(([number, title, text]) => (
              <article className="workflow-card" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-heading">
            <div>
              <span className="case-section-number">04</span>
              <h2>ภาพการทำงานของระบบ</h2>
            </div>
          </div>

          <div className="case-gallery">
            <div>
              <Placeholder label="หน้าอัปโหลดแปลน" ratio="landscape" />
              <h3>Upload & Processing</h3>
              <p>แสดงขั้นตอนอัปโหลดไฟล์และสถานะการประมวลผลของระบบ</p>
            </div>
            <div>
              <Placeholder label="ภาพก่อนและหลัง AI ตรวจจับ" ratio="landscape" />
              <h3>AI Detection Result</h3>
              <p>เปรียบเทียบภาพต้นฉบับกับผลตรวจจับกำแพง ประตู และหน้าต่าง</p>
            </div>
            <div>
              <Placeholder label="หน้าแก้ไขแปลน 2D" ratio="landscape" />
              <h3>2D Editor</h3>
              <p>เครื่องมือเพิ่ม ลบ และปรับตำแหน่งองค์ประกอบก่อนสร้างโมเดล 3D</p>
            </div>
            <div>
              <Placeholder label="โมเดลบ้าน 3D" ratio="landscape" />
              <h3>3D Model</h3>
              <p>แสดงผลโมเดลบ้านที่สร้างจากข้อมูลแปลนและแก้ไขได้แบบโต้ตอบ</p>
            </div>
            <div>
              <Placeholder label="หน้าเลือกสีและวัสดุ" ratio="landscape" />
              <h3>Material Selection</h3>
              <p>ผู้ใช้สามารถเลือกสีและวัสดุเพื่อดูผลลัพธ์บนโมเดลสามมิติ</p>
            </div>
            <div>
              <Placeholder label="หน้าประมาณราคา" ratio="landscape" />
              <h3>Budget Estimation</h3>
              <p>คำนวณปริมาณวัสดุและประมาณค่าใช้จ่ายจากขนาดจริงของพื้นที่</p>
            </div>
          </div>
        </section>

        <section className="case-section case-two-columns">
          <div>
            <span className="case-section-number">05</span>
            <h2>เทคโนโลยีที่ใช้</h2>
          </div>
          <div className="case-tech-list">
            {featuredProject.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-heading">
            <div>
              <span className="case-section-number">06</span>
              <h2>ฟังก์ชันสำคัญ</h2>
            </div>
          </div>
          <div className="feature-list">
            {featuredProject.features.map((feature) => (
              <div key={feature}>
                <span>✓</span>
                <p>{feature}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="case-cta">
          <div>
            <span className="eyebrow light-eyebrow">NEXT STEP</span>
            <h2>เพิ่มภาพจริงและลิงก์โครงการก่อนเผยแพร่</h2>
            <p>
              ตรวจสอบว่า Repository ไม่มี API Key หรือข้อมูลสำคัญ และทดสอบทุกลิงก์ในโหมดไม่ระบุตัวตน
            </p>
          </div>
          <Link className="button button-light" href="/">
            กลับไปหน้าหลัก
          </Link>
        </section>
      </div>
    </main>
  );
}
