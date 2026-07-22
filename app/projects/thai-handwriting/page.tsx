import Image from "next/image";
import Link from "next/link";
import { otherProjects } from "@/data/portfolio";

const project = otherProjects.find((item) => item.slug === "thai-handwriting")!;

export const metadata = {
  title: "Thai Handwriting Dataset | Atiwit Portfolio",
  description: "โปรเจกต์รวบรวมและจัดเตรียมชุดข้อมูลลายมือภาษาไทยสำหรับฝึกโมเดล AI"
};

const workflow = [
  ["01", "Collect", "รวบรวมตัวอย่างภาพลายมือภาษาไทย"],
  ["02", "Organize", "จัดหมวดหมู่และตั้งชื่อไฟล์ให้เป็นระบบ"],
  ["03", "Review", "ตรวจสอบความชัดเจนและความถูกต้องของข้อมูล"],
  ["04", "Prepare", "จัดรูปแบบข้อมูลสำหรับนำไปใช้ฝึกโมเดลในขั้นตอนต่อไป"]
];

const responsibilities = [
  "รวบรวมตัวอย่างลายมือภาษาไทย",
  "จัดหมวดหมู่และตั้งชื่อไฟล์",
  "ตรวจสอบคุณภาพและความถูกต้องของข้อมูล",
  "จัดโครงสร้างโฟลเดอร์ Dataset",
  "เตรียมข้อมูลสำหรับนำไปใช้ฝึกโมเดล AI"
];

export default function ThaiHandwritingPage() {
  return (
    <main className="case-study">
      <div className="container">
        <nav className="case-nav">
          <Link href="/">← กลับหน้าหลัก</Link>
          <span>PROJECT CASE STUDY</span>
        </nav>

        <header className="case-hero">
          <div>
            <span className="eyebrow">DATASET PREPARATION</span>
            <h1>{project.title}</h1>
            <h2>Thai Handwriting Data Collection</h2>
            <p>{project.description}</p>
          </div>

          <div className="case-status">
            <span>สถานะโครงการ</span>
            <strong>เสร็จสิ้นแล้ว</strong>
            <p>
              รวบรวม ตรวจสอบ และจัดรูปแบบชุดข้อมูลลายมือภาษาไทยเรียบร้อย
              พร้อมนำไปใช้ฝึกโมเดล
            </p>
          </div>
        </header>

        <Image
          src={project.image}
          alt="หน้าจอโปรเจกต์จัดเก็บชุดข้อมูลลายมือภาษาไทย"
          width={1257}
          height={943}
          className="project-cover"
          priority
        />

        <section className="case-section">
          <div className="case-section-heading">
            <div>
              <span className="case-section-number">01</span>
              <h2>วิดีโอสาธิต</h2>
            </div>
            <p>ตัวอย่างหน้าจอและขั้นตอนการจัดเก็บข้อมูลลายมือภาษาไทย</p>
          </div>

          <video
            className="project-video"
            controls
            preload="metadata"
            playsInline
            poster={project.image}
          >
            <source src={project.video} type="video/mp4" />
            เบราว์เซอร์ของคุณไม่รองรับการเล่นวิดีโอ
          </video>
        </section>

        <section className="case-section case-two-columns">
          <div>
            <span className="case-section-number">02</span>
            <h2>
              เป้าหมาย
              <br />
              <span className="no-word-break">ของโปรเจกต์</span>
            </h2>
          </div>
          <p>
              จัดทำชุดข้อมูลลายมือภาษาไทยอย่างเป็นระบบ
              เพื่อใช้ฝึกและทดสอบโมเดล AI สำหรับตรวจจับหรือรู้จำลายมือ
          </p>
        </section>

        <section className="case-section">
          <div className="case-section-heading">
            <div>
              <span className="case-section-number">03</span>
              <h2>ขั้นตอนการจัดเตรียมข้อมูล</h2>
            </div>
            <p>การจัดการ Dataset ตั้งแต่รวบรวมจนพร้อมนำไปใช้งานต่อ</p>
          </div>

          <div className="workflow-grid">
            {workflow.map(([number, title, description]) => (
              <article className="workflow-card" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="case-section">
          <div className="case-section-heading">
            <div>
              <span className="case-section-number">04</span>
              <h2>หน้าที่ที่รับผิดชอบ</h2>
            </div>
            <p>งานด้านการรวบรวมและจัดเตรียมข้อมูลภายในโปรเจกต์</p>
          </div>

          <div className="responsibility-grid">
            {responsibilities.map((item, index) => (
              <div className="responsibility-item" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="case-section case-two-columns">
          <div>
            <span className="case-section-number">05</span>
            <h2>เครื่องมือและทักษะ</h2>
          </div>
          <div className="case-tech-list">
            {project.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </section>

        <section className="case-cta">
          <div>
            <span className="eyebrow light-eyebrow">PROJECT SUMMARY</span>
            <h2>เตรียมข้อมูลให้พร้อมก่อนฝึก AI</h2>
            <p>
              โปรเจกต์นี้ช่วยฝึกการจัดการข้อมูลอย่างเป็นระบบ และทำความเข้าใจว่าคุณภาพของ Dataset
              มีผลโดยตรงต่อการฝึกโมเดล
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
