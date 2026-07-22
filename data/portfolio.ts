export const profile = {
  name: "Atiwit Sombatyanuchit",
  thaiName: "อติวิชญ์ สมบัติยานุชิต",
  role: "Computer Science Student",
  headline: "Computer Science Student",
  summary:
    "นักศึกษาคณะเทคโนโลยีสารสนเทศและนวัตกรรม สาขาวิทยาการคอมพิวเตอร์ มีพื้นฐานการเขียนโปรแกรมด้วยภาษา Python สนใจงานด้าน AI, Computer Vision และการจัดเตรียมข้อมูล โดยเรียนรู้ผ่านการลงมือพัฒนาโปรเจกต์จริง",
  location: "Thailand",
  email: "atiwit.somb@bumail.net",
  university: "มหาวิทยาลัยกรุงเทพ",
  faculty: "คณะเทคโนโลยีสารสนเทศและนวัตกรรม สาขาวิทยาการคอมพิวเตอร์",
  studyPeriod: "กำลังศึกษาอยู่",
  gpa: "",
  coopRoles: [
    "Python Developer Intern",
    "AI / Computer Vision Intern",
    "Software Developer Intern"
  ]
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
    "ทดสอบระบบ แก้ไขบัค และปรับปรุงประสบการณ์ใช้งาน"
  ],
  features: [
    "อัปโหลดภาพแปลนและประมวลผลด้วย AI",
    "ตรวจจับส่วนประกอบภายในภาพแปลน",
    "ตรวจสอบและแก้ไขผลลัพธ์ในมุมมอง 2D",
    "สร้างโมเดลบ้านสามมิติอัตโนมัติ",
    "เพิ่ม ลบ และปรับแก้กำแพง",
    "ระบบ Snap ช่วยเชื่อมต่อกำแพง",
    "เลือกสีและวัสดุ",
    "คำนวณปริมาณวัสดุและงบประมาณ"
  ],
  technologies: [
    "Python",
    "Ultralytics YOLO",
    "FastAPI",
    "Next.js",
    "TypeScript",
    "Three.js",
    "Git"
  ],
  status:
    "อยู่ระหว่างการพัฒนาและปรับปรุงความแม่นยำของ AI รวมถึงประสบการณ์การใช้งานของเครื่องมือแก้ไข 2D และ 3D",
  image: "/images/projects/scg-homepage.png",
  video: "/images/projects/scg-demo.mp4",
  link: "/projects/sketch2spec"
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
    link: "/projects/virtual-fence"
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
    link: "/projects/thai-handwriting"
  }
];

export const technicalSkills = [
  {
    group: "Programming",
    items: ["Python"]
  },
  {
    group: "AI & Project Experience",
    items: [
      "Ultralytics YOLO",
      "Computer Vision",
      "Dataset Preparation",
      "Model Training"
    ]
  },
  {
    group: "Development & Data Tools",
    items: ["Visual Studio Code", "Git", "GitHub", "Power BI"]
  },
  {
    group: "Design & Media Tools",
    items: ["Figma", "Adobe Photoshop", "Adobe Premiere Pro"]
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
