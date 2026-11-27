import Image from "next/image";
import TechnicalAccordion from "@/components/TechnicalAccordion";
import Link from "next/link";
import { featuredProject, sketch2specDetails } from "@/data/portfolio";

export const metadata = {
  title: "Sketch2Spec | Atiwit Portfolio",
  description:
    "รายละเอียดโครงการ Sketch2Spec ระบบแปลงภาพแปลนบ้าน 2 มิติเป็นโมเดล 3 มิติ"
};

const workflowSteps = [
  {
    number: "01",
    title: "Upload",
    description: "ผู้ใช้อัปโหลดภาพแปลนบ้านเข้าสู่ระบบ"
  },
  {
    number: "02",
    title: "AI Detection",
    description: "โมเดลตรวจจับส่วนประกอบต่าง ๆ ภายในภาพแปลน"
  },
  {
    number: "03",
    title: "2D Editing",
    description: "ตรวจสอบและแก้ไขผลลัพธ์ในมุมมอง 2 มิติ"
  },
  {
    number: "04",
    title: "3D Generation",
    description: "นำข้อมูลที่ได้ไปสร้างและแสดงผลเป็นโมเดล 3 มิติ"
  }
];

export default function Sketch2SpecPage() {
  return (
    <main className="case-study">
      <div className="container">
        {/* เมนูด้านบน */}
        <nav className="case-nav">
          <Link href="/">กลับหน้าหลัก</Link>
          <span>PROJECT CASE STUDY</span>
        </nav>

        {/* หัวข้อโปรเจกต์ */}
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

        {/* ภาพหน้าปก */}
        <Image
          src="/images/projects/scg-homepage.png"
          alt="หน้าแรกของโปรเจกต์ Sketch2Spec"
          width={1257}
          height={943}
          className="sketch2spec-cover"
          priority
        />

        {/* วิดีโอสาธิต */}
        <section className="case-section">
          <div className="case-section-heading">
            <div>
              <h2>วิดีโอสาธิตการทำงาน</h2>
            </div>

            <p>
              ตัวอย่างการทำงานของระบบ ตั้งแต่การอัปโหลดภาพแปลน
              ไปจนถึงการแสดงผลและแก้ไขโมเดล
            </p>
          </div>

          <video
            className="project-video"
            controls
            preload="metadata"
            playsInline
            poster="/images/projects/scg-homepage.png"
          >
            <source
              src="/images/projects/scg-demo.mp4"
              type="video/mp4"
            />

            เบราว์เซอร์ของคุณไม่รองรับการเล่นวิดีโอ
          </video>
        </section>

        {/* ปัญหาที่ต้องการแก้ไข */}
        <section className="case-section case-two-columns">
          <div>
            <h2>ปัญหาที่ต้องการแก้ไข</h2>
          </div>

          <p>{featuredProject.problem}</p>
        </section>

        {/* หน้าที่รับผิดชอบ */}
        <section className="case-section">
          <div className="case-section-heading">
            <div>
              <h2>หน้าที่ที่รับผิดชอบ</h2>
            </div>

            <p>
              ส่วนที่ผมมีส่วนร่วมในการศึกษา พัฒนา ทดสอบ
              และปรับปรุงภายในโครงการ
            </p>
          </div>

          <div className="responsibility-grid">
            {featuredProject.responsibilities.map((item, index) => (
              <div className="responsibility-item" key={item}>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ขั้นตอนการทำงาน */}
        <section className="case-section">
          <div className="case-section-heading">
            <div>
              <h2>ขั้นตอนการทำงานของระบบ</h2>
            </div>

            <p>
              ภาพรวมการทำงานตั้งแต่รับภาพแปลน
              ไปจนถึงการสร้างโมเดลสามมิติ
            </p>
          </div>

          <div className="workflow-grid">
            {workflowSteps.map((step) => (
              <article className="workflow-card" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>



        <section className="case-section">
          <h2>สิ่งที่ได้ลงมือทำและการตัดสินใจ</h2>
          <p>{sketch2specDetails.contribution}</p>
          <TechnicalAccordion items={sketch2specDetails.decisions} />
          <h3>ผลลัพธ์และสิ่งที่ได้เรียนรู้</h3>
          <ul className="evidence-list">{sketch2specDetails.outcomes.map((item) => <li key={item}>{item}</li>)}</ul>
          <h3>ข้อจำกัดของต้นแบบ</h3>
          <ul className="evidence-list">{sketch2specDetails.limitations.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>

        {/* เทคโนโลยี */}
        <section className="case-section case-two-columns">
          <div>
            <h2>เทคโนโลยีที่ใช้ในโครงการ</h2>
          </div>

          <div className="case-tech-list">
            {featuredProject.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </section>

        {/* ฟังก์ชัน */}
        <section className="case-section">
          <div className="case-section-heading">
            <div>
              <h2>ฟังก์ชันสำคัญ</h2>
            </div>

            <p>ความสามารถของต้นแบบที่นำเสนอ โดยผลตรวจจับและการประมาณราคายังมีข้อจำกัดตามที่ระบุด้านบน</p>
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

        {/* ส่วนท้าย */}
        <section className="case-cta">
          <div>
            <span className="eyebrow light-eyebrow">
              PROJECT STATUS
            </span>

            <h2>โครงการอยู่ระหว่างการพัฒนาและปรับปรุง</h2>

            <p>
              ปัจจุบันยังมีการทดสอบระบบ แก้ไขข้อผิดพลาด
              และปรับปรุงความสะดวกในการใช้งานอย่างต่อเนื่อง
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