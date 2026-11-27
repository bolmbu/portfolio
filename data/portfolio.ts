export const profile = {
  name: "Atiwit Sombatyanuchit",
  thaiName: "อติวิชญ์ สมบัติยานุชิต",
  role: "Front-End / Back-End / Full-Stack Developer Intern",
  headline: "พัฒนาเว็บด้วย Next.js และ FastAPI",
  summary:
    "นักศึกษาวิทยาการคอมพิวเตอร์ชั้นปีที่ 4 มหาวิทยาลัยกรุงเทพ ทำโปรเจกต์เว็บตั้งแต่หน้า UI ไปจนถึง Backend API ผลงานหลักคือ Sketch2Spec ที่เชื่อมผลตรวจจับแปลนจาก YOLO เข้ากับเครื่องมือแก้ไขบ้าน 2D/3D กำลังมองหาสหกิจศึกษาด้าน Front-End, Back-End หรือ Full-Stack",
  location: "Thailand",
  email: "atiwit.sombat@gmail.com",
  github: "https://github.com/bolmbu",
  linkedin: "https://www.linkedin.com/in/atiwit-s",
  resume: "/Atiwit_Resume.pdf",
  university: "มหาวิทยาลัยกรุงเทพ",
  faculty: "คณะเทคโนโลยีสารสนเทศและนวัตกรรม สาขาวิทยาการคอมพิวเตอร์",
  studyPeriod: "2023–ปัจจุบัน · คาดว่าจะสำเร็จการศึกษา 2027",
  gpa: "3.42",
  coopRoles: [
    "Front-End Developer Intern",
    "Back-End Developer Intern",
    "Full-Stack Developer Intern",
  ],
};

export const featuredProject = {
  slug: "sketch2spec",
  title: "Sketch2Spec",
  subtitle: "AI-powered Floor Plan to 3D Platform",
  overview:
    "เว็บแอปพลิเคชันสำหรับแปลงภาพแปลนบ้านแบบ 2 มิติให้เป็นโมเดลสามมิติ โดยใช้ AI ตรวจจับส่วนประกอบในภาพแปลน พร้อมเครื่องมือแก้ไข เลือกวัสดุ และประมาณค่าใช้จ่าย",
  problem:
    "ผู้ใช้งานทั่วไปอาจเข้าใจแปลนบ้านแบบ 2 มิติได้ยาก และโปรแกรมออกแบบบ้านส่วนใหญ่มีความซับซ้อน จึงพัฒนาระบบที่ช่วยเปลี่ยนแปลนให้เป็นภาพสามมิติและแก้ไขได้ง่ายขึ้น",
  responsibilities: [
    "เตรียมและจัดการชุดข้อมูลภาพแปลน",
    "ฝึกและทดสอบโมเดล YOLO สำหรับตรวจจับภาพแปลน",
    "พัฒนา Backend API ด้วย FastAPI",
    "เชื่อมต่อผลลัพธ์ของโมเดลกับหน้าเว็บ",
    "สร้างระบบแสดงผลและแก้ไขโมเดล 3D ด้วย Three.js",
    "ทดสอบระบบ แก้ไขบัค และปรับปรุงประสบการณ์ใช้งาน",
  ],
  features: [
    "อัปโหลดภาพแปลนและประมวลผลด้วย AI",
    "ตรวจจับส่วนประกอบภายในภาพแปลน",
    "ตรวจสอบและแก้ไขผลลัพธ์ในมุมมอง 2D",
    "สร้างโมเดลบ้านสามมิติอัตโนมัติ",
    "เพิ่ม ลบ และปรับแก้กำแพง",
    "ระบบ Snap ช่วยเชื่อมต่อกำแพง",
    "เลือกสีและวัสดุ",
    "คำนวณปริมาณวัสดุและงบประมาณ",
  ],
  technologies: [
    "Python",
    "Ultralytics YOLO",
    "FastAPI",
    "Next.js",
    "TypeScript",
    "Three.js",
    "Git",
  ],
  status: "มีต้นแบบสำหรับสาธิตการอัปโหลดแปลน แก้ไข 2D/3D และเลือกวัสดุ อยู่ระหว่างปรับปรุงผลตรวจจับและเครื่องมือแก้ไข",
  image: "/images/projects/scg-homepage.png",
  video: "/images/projects/scg-demo.mp4",
  link: "/projects/sketch2spec",
};

export const otherProjects = [
  {
    slug: "virtual-fence",
    title: "VirtualFence Project",
    category: "AI / Computer Vision",
    description:
      "ระบบตรวจจับบุคคลที่เข้าไปในเขตหวงห้ามจากภาพ วิดีโอ หรือกล้องแบบเรียลไทม์ โดยตรวจสอบตำแหน่งของบุคคลเทียบกับพื้นที่เฝ้าระวังที่กำหนดไว้",
    technologies: ["Python", "Ultralytics YOLO", "OpenCV"],
    image: "/images/projects/virtual-fence-page.png",
    video: "/images/projects/virtual-fence-demo.mp4",
    link: "/projects/virtual-fence",
  },
  {
    slug: "thai-handwriting",
    title: "Thai Handwriting Dataset",
    category: "Dataset Preparation / AI",
    description:
      "โปรเจกต์รวบรวมและจัดเตรียมชุดข้อมูลลายมือภาษาไทย เพื่อนำไปใช้ฝึกโมเดล AI สำหรับตรวจจับหรือรู้จำลายมือในขั้นตอนต่อไป",
    technologies: ["Python", "Dataset Preparation", "Image Processing"],
    image: "/images/projects/thai-handwriting-page.png",
    video: "/images/projects/thai-handwriting-demo.mp4",
    link: "/projects/thai-handwriting",
  },
];

export const sketch2specDetails = {
  contribution:
    "งานที่ผมมีส่วนพัฒนา: จัดเตรียมข้อมูลและฝึกโมเดล เชื่อมผลตรวจจับผ่าน FastAPI เข้ากับ Next.js และพัฒนาเครื่องมือแก้ไขแปลนด้วย Three.js",
  decisions: [
    {
      title: "เชื่อม AI กับเครื่องมือแก้ไข",
      text: "Backend ส่งพิกัดผลตรวจจับผ่าน JSON/API ให้ Frontend นำไปแสดงและแก้ไขต่อ แทนการแสดงเพียงภาพที่มีกรอบตรวจจับ",
    },
    {
      title: "ใช้ข้อมูลแปลนร่วมกันใน 2D และ 3D",
      text: "เมื่อแก้ข้อมูลแปลนในมุมมอง 2D ระบบนำข้อมูลชุดเดียวกันไปสร้างมุมมอง 3D เพื่อลดความไม่ตรงกันระหว่างสองมุมมอง",
    },
    {
      title: "แปลงพิกเซลให้เป็นขนาดจริง",
      text: "เทียบความยาวผนังอ้างอิงกับระยะบนภาพเพื่อกำหนด metersPerPixel ก่อนใช้แสดงขนาดและประมาณปริมาณวัสดุ",
    },
    {
      title: "ปรับเครื่องมือแก้ไขกำแพง",
      text: "งานที่ปรับปรุงรวมถึงการ Snap การแก้ปลายผนัง ความหนาผนัง Undo/Redo และการควบคุมกล้องระหว่างแก้ไข",
    },
  ],
  outcomes: [
    "มีวิดีโอสาธิตการทำงานในหน้านี้ สำหรับดูขั้นตอนและหน้าจอของต้นแบบ",
    "เชื่อมการตรวจจับภาพแปลนกับเครื่องมือแก้ไข 2D/3D และการเลือกวัสดุในเว็บแอปเดียว",
    "ได้ฝึกการเชื่อม Frontend, Backend และโมเดล AI รวมถึงแก้ปัญหาพิกัดและสเกลของแปลน",
  ],
  limitations: [
    "ผลตรวจจับยังอาจคลาดเคลื่อน ผู้ใช้จึงต้องตรวจและแก้ข้อมูลก่อนนำไปใช้ต่อ",
    "ขนาดจริงขึ้นอยู่กับความถูกต้องของระยะผนังอ้างอิง",
    "ราคาวัสดุเป็นข้อมูลตัวอย่าง และการคำนวณพื้นที่ผนังยังไม่หักช่องประตู/หน้าต่าง จึงเป็นการประมาณเบื้องต้น",
  ],
};

export const technicalSkills = [
  {
    group: "Programming",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "Python"],
  },
  {
    group: "AI & Project Experience",
    items: ["Ultralytics YOLO", "Computer Vision", "Dataset Preparation", "Model Training"],
  },
  {
    group: "Web Development & API",
    items: ["React", "Next.js", "FastAPI", "REST API", "Three.js"],
  },
  {
    group: "Development Tools",
    items: ["Git", "GitHub", "VS Code", "Blender"],
  },
];

export const certificates = [
  {
    title: "Oracle Cloud Success Navigator Essentials",
    issuer: "Oracle University",
    date: "12 พฤษภาคม 2025",
    image: "/images/certificates/oracle-cloud-success-navigator.webp",
    alt: "ใบรับรอง Oracle Cloud Success Navigator Essentials ของ Atiwit Sombatyanuchit",
    description:
      "ผ่านการอบรมพื้นฐานเกี่ยวกับ Oracle Cloud Success Navigator และแนวทางสนับสนุนความสำเร็จของการนำ Oracle Cloud ไปใช้งาน",
  },
  {
    title: "Oracle Fusion Cloud Applications SCM Certified Foundations Associate",
    issuer: "Oracle University",
    date: "11 พฤษภาคม 2025",
    image: "/images/certificates/oracle-scm-foundations.webp",
    alt: "ใบรับรอง Oracle Fusion Cloud Applications SCM Certified Foundations Associate ของ Atiwit Sombatyanuchit",
    description:
      "ได้รับการรับรองความรู้พื้นฐานด้าน Oracle Fusion Cloud Applications สำหรับกระบวนการ Supply Chain Management",
  },
  {
    title: "Oracle Fusion Cloud Applications HCM Certified Foundations Associate",
    issuer: "Oracle University",
    date: "8 พฤษภาคม 2025",
    image: "/images/certificates/oracle-hcm-foundations.webp",
    alt: "ใบรับรอง Oracle Fusion Cloud Applications HCM Certified Foundations Associate ของ Atiwit Sombatyanuchit",
    description:
      "ได้รับการรับรองความรู้พื้นฐานด้าน Oracle Fusion Cloud Applications สำหรับกระบวนการ Human Capital Management",
  },
];

export const softSkills = [
  "Problem Solving",
  "Continuous Learning",
  "Teamwork",
  "Communication",
  "Adaptability",
  "Attention to Detail",
];
