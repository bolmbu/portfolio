import Image from "next/image";
import Link from "next/link";
import {
  CodeXml as Github,
  BriefcaseBusiness as Linkedin,
  Mail,
  FileText,
  Code2,
  Layers3,
  Phone,
  GraduationCap,
  Braces,
  ScanLine,
  Wrench,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import ProjectMedia from "@/components/ProjectMedia";
import TechnicalAccordion from "@/components/TechnicalAccordion";
import {
  profile,
  featuredProject,
  otherProjects,
  certificates,
  technicalSkills,
  sketch2specDetails,
} from "@/data/portfolio";

const skillIcons = [Braces, ScanLine, Layers3, Wrench];
const socialLinks = [
  { label: "GitHub", url: profile.github, Icon: Github },
  { label: "LinkedIn", url: profile.linkedin, Icon: Linkedin },
  { label: "Email", url: `mailto:${profile.email}`, Icon: Mail },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        ข้ามไปยังเนื้อหา
      </a>
      <Navbar />
      <main id="main">
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-content">
              <p className="eyebrow">COMPUTER SCIENCE / BANGKOK UNIVERSITY</p>
              <h1>
                Atiwit
                <br />
                <span>Sombatyanuchit</span>
              </h1>
              <p className="hero-name-th">{profile.thaiName}</p>
              <h2>
                พัฒนาเว็บ เชื่อม API <br />
                และต่อยอดด้วย AI
              </h2>
              <p className="hero-summary">
                ผมเป็นนักศึกษาวิทยาการคอมพิวเตอร์ชั้นปีที่ 4 ทำเว็บด้วย Next.js และ FastAPI
                ผลงานหลักคือเครื่องมือแปลงแปลนบ้านเป็นโมเดล 3D ที่แก้ไขได้
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  ดูผลงานที่ทำ
                </a>
                <a
                  className="button button-secondary"
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText size={17} aria-hidden="true" />
                  ดาวน์โหลด Resume
                </a>
              </div>
              <div className="social-links">
                {socialLinks.map(({ label, url, Icon }) => (
                  <a
                    key={label}
                    href={url}
                    target={label === "Email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                  >
                    <Icon size={17} aria-hidden="true" />
                    {label}
                  </a>
                ))}
              </div>
            </div>
            <div className="hero-showcase">
              <div className="showcase-label">
                <span className="tiny-square" />A LOOK AT MY WORK<span>WEB / AI / 3D</span>
              </div>
              <div className="browser-frame">
                <div className="browser-toolbar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span>Sketch2Spec — Floor plan workspace</span>
                </div>
                <Image
                  src={featuredProject.image}
                  alt="หน้าจอเว็บ Sketch2Spec ที่ผมมีส่วนพัฒนา"
                  width={1257}
                  height={943}
                  priority
                  sizes="(max-width: 900px) 100vw, 48vw"
                  className="hero-project-image"
                />
              </div>
              <div className="showcase-caption">
                <div>
                  <span className="eyebrow">UNIVERSITY PROJECT</span>
                  <strong>จากภาพแปลน สู่โมเดล 3D</strong>
                </div>
                <ProjectMedia
                  title="Sketch2Spec"
                  image={featuredProject.image}
                  video={featuredProject.video}
                />
              </div>
              <div className="profile-strip">
                <Image
                  src="/images/profile/resume-portrait.png"
                  width={100}
                  height={120}
                  alt="Atiwit Sombatyanuchit"
                  className="profile-thumb"
                />
                <div>
                  <strong>กำลังมองหาโอกาสสหกิจศึกษา</strong>
                  <span>Front-End / Back-End / Full-Stack</span>
                </div>
              </div>
            </div>
          </div>
          <div className="container hero-footnote">
            <span>Next.js · React · TypeScript · Python · FastAPI · Three.js</span>
            <span>
              B.Sc. Computer Science <b>GPA {profile.gpa}</b>
            </span>
          </div>
        </section>

        <section className="section work-section" id="projects">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <p className="eyebrow">SELECTED WORK</p>
                <h2>ลงมือทำ แล้วเรียนรู้จากมัน</h2>
              </div>
              <p>
                โปรเจกต์จากการเรียนและการพัฒนาเว็บ
                <br />
                พร้อมหน้าที่ที่รับผิดชอบและวิดีโอสาธิต
              </p>
            </div>
            <article className="featured-project">
              <Link
                className="featured-project-image"
                href={featuredProject.link}
                aria-label="อ่านรายละเอียด Sketch2Spec"
              >
                <Image
                  src={featuredProject.image}
                  alt="ตัวอย่างหน้าเว็บ Sketch2Spec"
                  width={1257}
                  height={943}
                  sizes="(max-width: 900px) 100vw, 54vw"
                />
              </Link>
              <div className="featured-project-content">
                <p className="eyebrow">FULL-STACK DEVELOPMENT / COMPUTER VISION</p>
                <h3>{featuredProject.title}</h3>
                <p className="project-subtitle">AI Floor Plan to 3D</p>
                <p>{featuredProject.overview}</p>
                <dl className="project-facts">
                  <div>
                    <dt>ส่วนที่มีส่วนพัฒนา</dt>
                    <dd>YOLO / Backend API / 2D & 3D Editor</dd>
                  </div>
                  <div>
                    <dt>สถานะ</dt>
                    <dd>ต้นแบบที่อยู่ระหว่างพัฒนา</dd>
                  </div>
                </dl>
                <div className="technology-list">
                  {["Next.js", "FastAPI", "Three.js", "YOLO"].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="project-actions">
                  <Link className="button button-primary" href={featuredProject.link}>
                    อ่าน Case study
                  </Link>
                  <ProjectMedia
                    title={featuredProject.title}
                    image={featuredProject.image}
                    video={featuredProject.video}
                  />
                </div>
                <a
                  className="repository-link"
                  href="https://github.com/bolmbu/Sketch2Spec"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={16} aria-hidden="true" />
                  ดู Source code
                </a>
              </div>
            </article>
            <div className="project-grid">
              {otherProjects.map((project) => (
                <article className="project-card" key={project.slug}>
                  <Link
                    href={project.link}
                    className="project-card-image"
                    aria-label={`อ่านรายละเอียด ${project.title}`}
                  >
                    <Image
                      src={project.image}
                      alt={`ตัวอย่างผลงาน ${project.title}`}
                      width={1257}
                      height={943}
                      sizes="(max-width: 700px) 100vw, 48vw"
                    />
                  </Link>
                  <div className="project-card-body">
                    <p className="eyebrow">{project.category}</p>
                    <h3>
                      <Link href={project.link}>{project.title}</Link>
                    </h3>
                    <p>{project.description}</p>
                    <div className="technology-list">
                      {project.technologies.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <div className="project-actions">
                      <Link className="text-link" href={project.link}>
                        อ่านรายละเอียด
                      </Link>
                      <ProjectMedia
                        title={project.title}
                        image={project.image}
                        video={project.video}
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-layout">
            <figure className="about-portrait">
              <div className="about-photo">
                <Image
                  src="/images/profile/atiwit-casual.jpg"
                  alt="อติวิชญ์ยิ้มในบรรยากาศเป็นกันเอง"
                  width={1536}
                  height={2048}
                  sizes="(max-width: 700px) 520px, 480px"
                />
              </div>
              <figcaption>
                <strong>Atiwit Sombatyanuchit</strong>
                <span>Computer Science · Bangkok University</span>
              </figcaption>
            </figure>
            <div className="about-intro">
              <p className="eyebrow">A LITTLE ABOUT ME</p>
              <h2>
                ชอบทำให้ส่วนต่าง ๆ<br />
                ทำงานร่วมกันได้
              </h2>
              <p>
                ผมเรียนวิทยาการคอมพิวเตอร์ที่มหาวิทยาลัยกรุงเทพ สนใจงานที่ได้ทำทั้งหน้าเว็บและระบบเบื้องหลัง
                โดยเฉพาะการนำข้อมูลจาก API หรือโมเดล AI มาแสดงผลให้ผู้ใช้เข้าใจและใช้งานต่อได้
              </p>
              <p>
                ใน Sketch2Spec ผมมีส่วนพัฒนาทั้ง Next.js, FastAPI และเครื่องมือแก้ไขแปลนด้วย Three.js
                งานที่ได้ฝึกมากคือการเชื่อมข้อมูลระหว่างระบบ และแก้ปัญหาพิกัดกับสเกลของแปลน
              </p>
              <a
                className="text-link inline-icon"
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText size={17} aria-hidden="true" />
                อ่านประวัติฉบับเต็ม
              </a>
            </div>
            <aside className="about-details">
              <div className="education-detail">
                <GraduationCap size={24} aria-hidden="true" />
                <div>
                  <p className="eyebrow">EDUCATION</p>
                  <h3>{profile.university}</h3>
                  <p>วิทยาศาสตรบัณฑิต สาขาวิทยาการคอมพิวเตอร์</p>
                  <p className="muted">2023–ปัจจุบัน · คาดว่าจะสำเร็จการศึกษา 2027</p>
                  <p className="gpa">
                    GPA <strong>{profile.gpa}</strong>
                  </p>
                </div>
              </div>
              <div className="roles-detail">
                <p className="eyebrow">LOOKING FOR AN INTERNSHIP</p>
                <h3>ตำแหน่งที่สนใจ</h3>
                <ul>
                  {profile.coopRoles.map((role) => (
                    <li key={role}>{role}</li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">TOOLS & EXPERIENCE</p>
              <h2>เครื่องมือที่ใช้ในงานจริงของผม</h2>
              <p>จากการเรียนและโปรเจกต์ที่ลงมือพัฒนา</p>
            </div>
            <div className="skills-grid">
              {technicalSkills.map((skill, i) => {
                const Icon = skillIcons[i] || Code2;
                return (
                  <article className="skill-row" key={skill.group}>
                    <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
                    <div>
                      <h3>{skill.group}</h3>
                      <p>{skill.items.join(" / ")}</p>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="engineering-section">
              <div>
                <p className="eyebrow">BEHIND THE PROJECT</p>
                <h3>เบื้องหลัง Sketch2Spec</h3>
                <p>
                  ตัวอย่างปัญหาและการตัดสินใจ
                  <br />
                  ระหว่างพัฒนาเว็บ 2D/3D
                </p>
                <Link className="text-link" href={featuredProject.link}>
                  อ่านรายละเอียดโครงการ
                </Link>
              </div>
              <TechnicalAccordion items={sketch2specDetails.decisions} />
            </div>
          </div>
        </section>

        <section className="section certificates-section" id="certificates">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <p className="eyebrow">CONTINUED LEARNING</p>
                <h2>ใบรับรองและการอบรม</h2>
              </div>
              <p>
                ความรู้พื้นฐาน Oracle Cloud Applications
                <br />
                จากหลักสูตรของ Oracle University
              </p>
            </div>
            <div className="certificate-list">
              {certificates.map((certificate) => (
                <article className="certificate-row" key={certificate.title}>
                  <Image
                    src={certificate.image}
                    alt={certificate.alt}
                    width={220}
                    height={170}
                    sizes="120px"
                  />
                  <div>
                    <p className="certificate-issuer">
                      {certificate.issuer} <span>· {certificate.date}</span>
                    </p>
                    <h3>{certificate.title}</h3>
                    <p className="certificate-description">{certificate.description}</p>
                  </div>
                  <ProjectMedia title={certificate.title} image={certificate.image} certificate />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-grid">
            <div>
              <p className="eyebrow">LET’S GET IN TOUCH</p>
              <h2>
                คุยเรื่องงาน
                <br />
                หรือโปรเจกต์กันครับ
              </h2>
              <p>
                สนใจโอกาสสหกิจศึกษาและฝึกงานด้านพัฒนาเว็บ
                <br />
                Front-End, Back-End และ Full-Stack
              </p>
              <a className="contact-email" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </div>
            <div className="contact-links">
              <a href="tel:+66986705173">
                <Phone size={19} aria-hidden="true" />
                <span>
                  โทรศัพท์<strong>098-670-5173</strong>
                </span>
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <Github size={19} aria-hidden="true" />
                <span>
                  GitHub<strong>github.com/bolmbu</strong>
                </span>
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin size={19} aria-hidden="true" />
                <span>
                  LinkedIn<strong>linkedin.com/in/atiwit-s</strong>
                </span>
              </a>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer">
                <FileText size={19} aria-hidden="true" />
                <span>
                  Resume<strong>ดาวน์โหลด PDF · ไทย / English</strong>
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="container footer-inner">
          <span>
            Atiwit Sombatyanuchit <span className="footer-note">· Developer portfolio</span>
          </span>
          <a href="#home">กลับด้านบน</a>
        </div>
      </footer>
    </>
  );
}
