"use client";

import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X, FileText } from "lucide-react";
import { profile } from "@/data/portfolio";

const links = [
  ["ผลงาน", "projects"],
  ["เกี่ยวกับผม", "about"],
  ["ทักษะ", "skills"],
  ["ใบรับรอง", "certificates"],
];
export default function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0 },
    );
    document.querySelectorAll("main section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a className="brand" href="#home" aria-label="Atiwit กลับด้านบน">
          atiwit<span className="brand-period">.</span>
          <span className="brand-caption">DEVELOPER PORTFOLIO</span>
        </a>
        <nav className="desktop-nav" aria-label="เมนูหลัก">
          {links.map(([label, id]) => (
            <a
              href={`#${id}`}
              key={id}
              className={active === id ? "nav-active" : ""}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="nav-resume" href={profile.resume} target="_blank" rel="noopener noreferrer">
          <FileText size={16} aria-hidden="true" />
          Resume
        </a>
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger className="mobile-menu icon-button" aria-label="เปิดเมนู">
            <Menu aria-hidden="true" />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="dialog-overlay" />
            <Dialog.Content className="mobile-navigation">
              <div className="dialog-header">
                <Dialog.Title>เมนู</Dialog.Title>
                <Dialog.Close className="icon-button" aria-label="ปิดเมนู">
                  <X />
                </Dialog.Close>
              </div>
              <Dialog.Description className="sr-only">
                เลือกส่วนที่ต้องการอ่านในพอร์ตโฟลิโอ
              </Dialog.Description>
              <nav aria-label="เมนูมือถือ">
                {links.map(([label, id]) => (
                  <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
                    {label}
                  </a>
                ))}
                <a href="#contact" onClick={() => setOpen(false)}>
                  ติดต่อ
                </a>
              </nav>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
