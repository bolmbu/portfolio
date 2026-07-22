"use client";

import { useState } from "react";

const links = [
  ["เกี่ยวกับฉัน", "#about"],
  ["ผลงาน", "#projects"],
  ["ทักษะ", "#skills"],
  ["ใบรับรอง", "#certificates"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="กลับด้านบน">
          <span className="brand-mark">AS</span>
          <span>Atiwit</span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="เปิดหรือปิดเมนู"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={open ? "nav-links nav-links-open" : "nav-links"}>
          {links.map(([label, href]) => (
            <a href={href} key={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            ติดต่อฉัน
          </a>
        </nav>
      </div>
    </header>
  );
}
