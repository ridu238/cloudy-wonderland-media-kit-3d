"use client";
import { useEffect, useState } from "react";
import { profile } from "./profile";

const links = [
  ["Overview", "#overview"],
  ["Story", "#story"],
  ["Skills", "#skills"],
  ["Numbers", "#numbers"],
  ["Contact", "#contact"],
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <nav className={`nav ${solid ? "nav--solid" : ""}`}>
      <div className="nav__inner">
        <a href="#overview" className="nav__logo">{profile.name}</a>
        <ul className="nav__links">
          {links.map(([l, h]) => (
            <li key={h}><a href={h}>{l}</a></li>
          ))}
        </ul>
        <a href="#contact" className="btn btn--sm">{profile.cta}</a>
      </div>
    </nav>
  );
}
