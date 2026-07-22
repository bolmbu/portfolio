import Image from "next/image";
import Link from "next/link";
import { otherProjects } from "@/data/portfolio";

const project = otherProjects.find((item) => item.slug === "virtual-fence")!;

export const metadata = {
  title: "VirtualFence Project | Atiwit Portfolio",
  description: "ระบบตรวจจับบุคคลที่เข้าไปในเขตหวงห้ามด้วย Computer Vision"
};

const workflow = [
  ["01", "Video Input", "รับภาพหรือวิดีโอจากกล้องเข้าสู่ระบบ"],
  ["02", "Person Detection", "ตรวจจับบุคคลที่ปรากฏภายในภาพ"],
  ["03", "Restricted Zone", "เปรียบเทียบตำแหน่งบุคคลกับขอบเขตพื้นที่หวงห้าม"],
  ["04", "Detection Result", "แสดงกรอบตรวจจับและสถานะเมื่อบุคคลเข้าสู่พื้นที่"]
];

const responsibilities = [
  "กำหนดขอบเขตพื้นที่หวงห้ามบนภาพ",
  "เชื่อมต่อระบบตรวจจับบุคคลกับภาพหรือวิดีโอ",
  "ตรวจสอบตำแหน่งบุคคลเทียบกับเขตที่กำหนด",
  "ทดสอบระบบด้วยวิดีโอตัวอย่าง",
  "ตรวจสอบและปรับปรุงผลการตรวจจับ"
];

export default function VirtualFencePage() {
  return (
    <main className="case-study">
      <div className="container">
        <nav className="case-nav">
          <Link href="/">← กลับหน้าหลัก</Link>
          <span>PROJECT CASE STUDY</span>
        </nav>

        <header className="case-hero">
          <div>
            <span className="eyebrow">COMPUTER VISION PROJECT</span>
            <h1>{project.title}</h1>
            <h2>Restricted Area Person Detection</h2>
            <p>{project.description}</p>
          </div>

          <div className="case-status">
            <span>ประเภทโครงการ</span>
            <strong>AI / Computer Vision</strong>
            <p>พัฒนาและทดสอบในระดับโปรเจกต์สำหรับสาธิตการทำงาน</p>
          </div>
        </header>

        <Image
          src={project.image}
          alt="ตัวอย่างระบบ VirtualFence ตรวจจับบุคคลในเขตหวงห้าม"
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
            <p>ตัวอย่างการตรวจจับบุคคลและการแสดงผลเมื่อเข้าสู่เขตที่กำหนด</p>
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
            <h2>ปัญหาที่ต้องการแก้ไข</h2>
          </div>
          <p>
            พื้นที่บางส่วนจำเป็นต้องจำกัดการเข้าถึง การตรวจสอบด้วยคนตลอดเวลาอาจทำได้ยาก
            โปรเจกต์นี้จึงทดลองใช้ Computer Vision เพื่อตรวจจับบุคคลและตรวจสอบว่าอยู่ภายในเขตหวงห้ามหรือไม่
          </p>
        </section>

        <section className="case-section">
          <div className="case-section-heading">
            <div>
              <span className="case-section-number">03</span>
              <h2>ขั้นตอนการทำงาน</h2>
            </div>
            <p>กระบวนการตั้งแต่รับภาพจนถึงแสดงผลการตรวจจับ</p>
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
            <p>งานที่ดำเนินการภายในโปรเจกต์ VirtualFence</p>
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
            <h2>เทคโนโลยีที่ใช้</h2>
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
            <h2>ตรวจจับบุคคลและตรวจสอบเขตหวงห้าม</h2>
            <p>
              โปรเจกต์นี้ช่วยฝึกการนำผลตรวจจับวัตถุมาเชื่อมกับเงื่อนไขของพื้นที่และแสดงผลแบบเข้าใจง่าย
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
