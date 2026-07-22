export const profile = {
  name: "Atiwit Sombatyanuchit",
  thaiName: "อติวิชญ์ สมบัติยานุชิต",
  role: "Information Technology Student",
  headline: "AI, Computer Vision & Full-stack Development",
  summary:
    "ผมเป็นนักศึกษาเทคโนโลยีสารสนเทศที่สนใจการเรียนรู้และพัฒนาทักษะด้านเทคโนโลยี โดยมีพื้นฐานการเขียนโปรแกรมด้วยภาษา Python และชอบเรียนรู้ผ่านการลงมือทำโปรเจกต์จริง ปัจจุบันกำลังมองหาโอกาสสหกิจศึกษาเพื่อเรียนรู้กระบวนการทำงานร่วมกับทีม และพัฒนาตัวเองจากประสบการณ์การทำงานจริง",
  location: "Thailand",
  email: "atiwit.somb@bumail.net",
  university: "[ชื่อมหาวิทยาลัย]",
  faculty: "[ชื่อคณะ / สาขาวิชาเทคโนโลยีสารสนเทศ]",
  studyPeriod: "[ปีที่เริ่มศึกษา] – ปัจจุบัน",
  gpa: "[ใส่ GPA หากต้องการเปิดเผย]",
  coopRoles: [
    "Full-stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "AI Developer",
    "Computer Vision Developer"
  ]
};

export const featuredProject = {
  slug: "sketch2spec",
  title: "Sketch2Spec",
  subtitle: "AI-powered Floor Plan to 3D Platform",
  overview:
    "เว็บแอปพลิเคชันสำหรับแปลงภาพแปลนบ้านแบบ 2 มิติให้เป็นโมเดลสามมิติ โดยใช้ AI ตรวจจับกำแพง ประตู และหน้าต่าง พร้อมเครื่องมือแก้ไขแปลน เลือกวัสดุ และประมาณค่าใช้จ่าย",
  problem:
    "ผู้ใช้งานทั่วไปอาจเข้าใจแปลนบ้านแบบ 2 มิติได้ยาก และโปรแกรมออกแบบบ้านส่วนใหญ่มีความซับซ้อน จึงพัฒนาระบบที่ช่วยเปลี่ยนแปลนให้เป็นภาพสามมิติและแก้ไขได้ง่ายขึ้น",
  responsibilities: [
    "เตรียมและจัดการชุดข้อมูลภาพแปลน",
    "ฝึกสอนและประเมินโมเดล YOLO สำหรับตรวจจับโครงสร้าง",
    "พัฒนา Backend API ด้วย FastAPI",
    "พัฒนา Frontend ด้วย Next.js และ React",
    "สร้างระบบแสดงผลและแก้ไขโมเดล 3D ด้วย Three.js",
    "ออกแบบ UX/UI ให้เหมาะกับผู้ใช้งานทั่วไป",
    "ทดสอบระบบ แก้ไขบัค และปรับปรุงประสบการณ์ใช้งาน"
  ],
  features: [
    "อัปโหลดภาพแปลนและประมวลผลด้วย AI",
    "ตรวจจับกำแพง ประตู และหน้าต่าง",
    "ตรวจสอบและแก้ไขผลลัพธ์ในมุมมอง 2D",
    "สร้างโมเดลบ้านสามมิติอัตโนมัติ",
    "เพิ่ม ลบ และปรับแก้กำแพง",
    "ระบบ Snap ช่วยเชื่อมต่อกำแพง",
    "เลือกสีและวัสดุ",
    "คำนวณปริมาณวัสดุและงบประมาณ"
  ],
  technologies: [
    "Next.js",
    "React",
    "TypeScript",
    "FastAPI",
    "Python",
    "YOLO",
    "Three.js",
    "Blender",
    "Git"
  ],
  status:
    "อยู่ระหว่างการพัฒนาและปรับปรุงความแม่นยำของ AI รวมถึงประสบการณ์การใช้งานของเครื่องมือแก้ไข 2D และ 3D",
  github: "#",
  demo: "#"
};

export const otherProjects = [
  {
    title: "Web Application Project",
    category: "Full-stack Development",
    description:
      "ใส่รายละเอียดผลงานจากรายวิชาหรือโปรเจกต์เว็บที่ต้องการนำเสนอ พร้อมอธิบายปัญหา หน้าที่ของตนเอง และผลลัพธ์ที่ได้",
    technologies: ["React", "Node.js", "Database"],
    link: "#"
  },
  {
    title: "UX/UI Design Project",
    category: "User Experience Design",
    description:
      "ใส่รายละเอียดงานออกแบบ UX/UI พร้อมภาพหน้าจอจาก Figma และอธิบายกระบวนการคิด การออกแบบ และสิ่งที่ได้รับผิดชอบ",
    technologies: ["Figma", "Wireframe", "Prototype"],
    link: "#"
  }
];

export const technicalSkills = [
  {
    group: "Programming",
    items: ["Python", "SQL"]
  },
  {
    group: "Frameworks & Libraries",
    items: ["Next.js", "React", "FastAPI", "Three.js", "Ultralytics YOLO", "OpenCV"]
  },
  
  {
    group: "Tools & Technologies",
    items: ["Git", "GitHub", "Visual Studio Code", "Figma", "Blender", "Power BI"]
  },
  {
    group: "Design & Media Tools",
    items: ["Figma", "Adobe Photoshop", "Adobe Premiere Pro"]
  },
  {
    group: "Knowledge",
    items: [
      "Computer Vision",
      "Model Training",
      "Dataset Preparation",
      "REST API",
      "Responsive Web Design",
      "UX/UI Design"
    ]
  }
];

export const activities = [
  {
    title: "[ชื่อกิจกรรมหรือการแข่งขัน]",
    date: "[วัน / เดือน / ปี]",
    role: "[บทบาทของคุณ]",
    description:
      "อธิบายว่ากิจกรรมนี้เกี่ยวกับอะไร คุณมีส่วนร่วมอย่างไร และได้รับประสบการณ์หรือความรู้เรื่องใด"
  },
  {
    title: "[ชื่อสัมมนาหรือกิจกรรมด้านเทคโนโลยี]",
    date: "[วัน / เดือน / ปี]",
    role: "ผู้เข้าร่วมกิจกรรม",
    description:
      "อธิบายหัวข้อสำคัญของงาน สิ่งที่ได้เรียนรู้ และความเกี่ยวข้องกับสายงานที่สนใจ"
  },
  {
    title: "[ชื่อกิจกรรมหรือชมรม]",
    date: "[ช่วงเวลาที่เข้าร่วม]",
    role: "[ตำแหน่งหรือหน้าที่]",
    description:
      "อธิบายหน้าที่ ความรับผิดชอบ การทำงานร่วมกับผู้อื่น และผลลัพธ์จากการเข้าร่วมกิจกรรม"
  }
];

export const certificates = [
  {
    title: "Oracle Cloud Success Navigator Essentials",
    issuer: "Oracle University",
    date: "12 พฤษภาคม 2025",
    image: "/images/certificates/oracle-cloud-success-navigator.webp",
    alt: "ใบรับรอง Oracle Cloud Success Navigator Essentials ของ Atiwit Sombatyanuchit",
    description:
      "ผ่านการอบรมพื้นฐานเกี่ยวกับ Oracle Cloud Success Navigator และแนวทางสนับสนุนความสำเร็จของการนำ Oracle Cloud ไปใช้งาน"
  },
  {
    title: "Oracle Fusion Cloud Applications SCM Certified Foundations Associate",
    issuer: "Oracle University",
    date: "11 พฤษภาคม 2025",
    image: "/images/certificates/oracle-scm-foundations.webp",
    alt: "ใบรับรอง Oracle Fusion Cloud Applications SCM Certified Foundations Associate ของ Atiwit Sombatyanuchit",
    description:
      "ได้รับการรับรองความรู้พื้นฐานด้าน Oracle Fusion Cloud Applications สำหรับกระบวนการ Supply Chain Management"
  },
  {
    title: "Oracle Fusion Cloud Applications HCM Certified Foundations Associate",
    issuer: "Oracle University",
    date: "8 พฤษภาคม 2025",
    image: "/images/certificates/oracle-hcm-foundations.webp",
    alt: "ใบรับรอง Oracle Fusion Cloud Applications HCM Certified Foundations Associate ของ Atiwit Sombatyanuchit",
    description:
      "ได้รับการรับรองความรู้พื้นฐานด้าน Oracle Fusion Cloud Applications สำหรับกระบวนการ Human Capital Management"
  }
];

export const softSkills = [
  "Problem Solving",
  "Continuous Learning",
  "Teamwork",
  "Communication",
  "Adaptability",
  "Attention to Detail"
];
