import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Placeholder from "@/components/Placeholder";
import SectionHeading from "@/components/SectionHeading";
import {
  activities,
  certificates,
  featuredProject,
  otherProjects,
  profile,
  softSkills,
  technicalSkills
} from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <section className="hero" id="home">
          <div className="hero-decoration hero-decoration-one" />
          <div className="hero-decoration hero-decoration-two" />

          <div className="container hero-grid">
            <div className="hero-content">
              <div className="availability">
                <span className="availability-dot" />
                กำลังมองหาโอกาสสหกิจศึกษา
              </div>

              <p className="hero-greeting">สวัสดีครับ ผม</p>
              <h1>
                {profile.name}
                <span>{profile.thaiName}</span>
              </h1>

              <p className="hero-role">{profile.headline}</p>
              <p className="hero-summary">{profile.summary}</p>

              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  ดูผลงาน
                  <span aria-hidden="true">→</span>
                </a>
                <a className="button button-secondary" href="#contact">
                  ติดต่อฉัน
                </a>
              </div>

              <div className="hero-meta">
                <span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 21s7-5.2 7-12a7 7 0 1 0-14 0c0 6.8 7 12 7 12Z" />
                    <circle cx="12" cy="9" r="2.2" />
                  </svg>
                  {profile.location}
                </span>
                <span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 6h16v12H4z" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                  {profile.email}
                </span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="profile-frame">
                <Placeholder label="รูปโปรไฟล์ชุดสุภาพ" ratio="portrait" />
              </div>
              <div className="floating-card floating-card-top">
                <span className="floating-icon">AI</span>
                <div>
                  <strong>Computer Vision</strong>
                  <small>YOLO & Image Processing</small>
                </div>
              </div>
              <div className="floating-card floating-card-bottom">
                <span className="floating-icon">&lt;/&gt;</span>
                <div>
                  <strong>Full-stack</strong>
                  <small>Next.js & FastAPI</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container">
            <SectionHeading
              eyebrow="ABOUT ME"
              title="เกี่ยวกับฉัน"
              description="ประวัติโดยย่อ การศึกษา ความสนใจ และเป้าหมายด้านการทำงาน"
            />

            <div className="about-grid">
              <div className="about-story card">
                <span className="card-number">01</span>
                <h3>ประวัติโดยย่อ</h3>
                <p>
                  ปัจจุบันกำลังศึกษาในสาขาเทคโนโลยีสารสนเทศ มีความสนใจด้านการพัฒนา
                  Web Application, Artificial Intelligence, Computer Vision
                  และระบบสามมิติ โดยชอบเรียนรู้ผ่านการลงมือพัฒนาโปรเจกต์จริง
                  และปรับปรุงระบบจากปัญหาที่พบระหว่างการใช้งาน
                </p>
                <p>
                  เป้าหมายของผมคือการนำความรู้ด้านการเขียนโปรแกรมและการออกแบบระบบ
                  มาพัฒนาผลิตภัณฑ์ที่ใช้งานง่าย มีประโยชน์ และสามารถแก้ปัญหาให้ผู้ใช้งานได้จริง
                </p>
              </div>

              <div className="education-card card">
                <span className="card-number">02</span>
                <h3>การศึกษา</h3>
                <div className="education-timeline">
                  <div className="timeline-dot" />
                  <div>
                    <span className="timeline-date">{profile.studyPeriod}</span>
                    <strong>{profile.university}</strong>
                    <p>{profile.faculty}</p>
                    <small>GPA: {profile.gpa}</small>
                  </div>
                </div>
              </div>

              <div className="coop-card card">
                <span className="card-number">03</span>
                <h3>ตำแหน่งสหกิจที่สนใจ</h3>
                <div className="role-list">
                  {profile.coopRoles.map((role) => (
                    <span key={role}>{role}</span>
                  ))}
                </div>
                <p>
                  พร้อมเรียนรู้เทคโนโลยีใหม่ ทำงานร่วมกับทีม
                  และนำข้อเสนอแนะไปปรับปรุงงานอย่างต่อเนื่อง
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-tinted" id="projects">
          <div className="container">
            <SectionHeading
              eyebrow="SELECTED WORK"
              title="ผลงานที่เลือกนำเสนอ"
              description="โครงการสำคัญและผลงานจากการเรียน พร้อมระบุหน้าที่และเทคโนโลยีที่ใช้"
            />

            <article className="featured-project">
              <div className="featured-project-image">
                <Placeholder label="ภาพหน้าหลักโปรเจกต์ Sketch2Spec" ratio="wide" />
                <span className="featured-badge">Featured Project</span>
              </div>

              <div className="featured-project-content">
                <div className="project-index">01 / FEATURED</div>
                <h3>{featuredProject.title}</h3>
                <h4>{featuredProject.subtitle}</h4>
                <p>{featuredProject.overview}</p>

                <div className="technology-list">
                  {featuredProject.technologies.slice(0, 7).map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-actions">
                  <Link className="text-link" href="/projects/sketch2spec">
                    ดูรายละเอียดโครงการ <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>

            <div className="project-grid">
              {otherProjects.map((project, index) => (
                <article className="project-card card" key={project.title}>
                  <Placeholder
                    label={`ภาพผลงาน ${index + 2}`}
                    ratio="landscape"
                    className="project-placeholder"
                  />
                  <div className="project-card-body">
                    <span className="project-category">{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="technology-list compact">
                      {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                    <a className="text-link muted-link" href={project.link}>
                      เพิ่มรายละเอียดภายหลัง <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="container">
            <SectionHeading
              eyebrow="TECHNICAL SKILLS"
              title="ทักษะและเทคโนโลยี"
              description="เทคโนโลยีที่เคยนำมาใช้ในการเรียนและการพัฒนาโปรเจกต์"
            />

            <div className="skills-grid">
              {technicalSkills.map((skill, index) => (
                <article className="skill-card card" key={skill.group}>
                  <span className="skill-number">0{index + 1}</span>
                  <h3>{skill.group}</h3>
                  <div className="skill-tags">
                    {skill.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="soft-skills">
              <div>
                <span className="eyebrow">SOFT SKILLS</span>
                <h3>ทักษะการทำงานร่วมกับผู้อื่น</h3>
              </div>
              <div className="soft-skill-list">
                {softSkills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section section-tinted" id="activities">
          <div className="container">
            <SectionHeading
              eyebrow="ACTIVITIES"
              title="กิจกรรมและการมีส่วนร่วม"
              description="แสดงชื่อกิจกรรม วันที่ บทบาท และสิ่งที่ได้รับจากการเข้าร่วม"
            />

            <div className="activity-list">
              {activities.map((activity, index) => (
                <article className="activity-card card" key={`${activity.title}-${index}`}>
                  <Placeholder label={`ภาพกิจกรรม ${index + 1}`} ratio="landscape" />
                  <div className="activity-content">
                    <div className="activity-meta">
                      <span>{activity.date}</span>
                      <span>{activity.role}</span>
                    </div>
                    <h3>{activity.title}</h3>
                    <p>{activity.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="certificates">
          <div className="container">
            <SectionHeading
              eyebrow="CERTIFICATIONS"
              title="ใบรับรองและการอบรม"
              description="เลือกแสดงเฉพาะใบรับรองที่เกี่ยวข้องกับสายงานและอธิบายสิ่งที่ได้รับ"
            />

            <div className="certificate-grid">
              {certificates.map((certificate) => (
                <article className="certificate-card card" key={certificate.title}>
                  <div className="certificate-image">
                    <Image
                      src={certificate.image}
                      alt={certificate.alt}
                      width={1320}
                      height={1020}
                      sizes="(max-width: 760px) 100vw, (max-width: 980px) 50vw, 33vw"
                    />
                  </div>
                  <div className="certificate-body">
                    <span>{certificate.date}</span>
                    <h3>{certificate.title}</h3>
                    <strong>{certificate.issuer}</strong>
                    <p>{certificate.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-grid">
            <div>
              <span className="eyebrow light-eyebrow">CONTACT</span>
              <h2>พร้อมเรียนรู้และเติบโต<br />ไปกับทีมของคุณ</h2>
              <p>
                กำลังมองหาโอกาสสหกิจศึกษาเพื่อพัฒนาประสบการณ์ด้าน Web Development,
                AI และ Computer Vision
              </p>
            </div>

            <div className="contact-card">
              <a href={`mailto:${profile.email}`}>
                <span>อีเมล</span>
                <strong>{profile.email}</strong>
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <span>GitHub</span>
                <strong>github.com/your-username</strong>
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <span>LinkedIn</span>
                <strong>linkedin.com/in/your-username</strong>
              </a>
              <div>
                <span>สถานที่</span>
                <strong>{profile.location}</strong>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <div>
            <strong>{profile.name}</strong>
            <span>Web Portfolio for Cooperative Education</span>
          </div>
          <a href="#home">กลับด้านบน ↑</a>
        </div>
      </footer>
    </>
  );
}
