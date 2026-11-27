"use client";
import { useState } from "react";
import Image from "next/image";
import { waLink, empresa } from "../lib";
import { WaIcon } from "./Icons";

export function Logo({ big = false }) {
  return (
    <span className={`logo ${big ? "logo-big" : ""}`}>
      <Image src="/img/m-logo-mark.png" alt="" width={94} height={70} />
      <span className="logo-text">
        <b>Leandro Café</b>
        <small>CAFÉ ARTESANAL · SUL DE MINAS</small>
      </span>
    </span>
  );
}

const links = [
  ["#inicio", "Início"],
  ["#cafes", "Nossos Cafés"],
  ["#historia", "Nossa História"],
  ["#qualidade", "Qualidade"],
  ["#contato", "Contato"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="header-inner">
        <a href="#inicio" aria-label="Leandro Café"><Logo /></a>
        <nav className={`nav ${open ? "open" : ""}`}>
          {links.map(([h, t], i) => (
            <a key={h} href={h} className={i === 0 ? "active" : ""} onClick={() => setOpen(false)}>{t}</a>
          ))}
          <a className="fale" target="_blank" rel="noreferrer" href={waLink("Olá! Gostaria de falar com o Leandro Café.")}>
            <WaIcon size={30} />
            <span>Fale Conosco<b>{empresa.whatsappFmt}</b></span>
          </a>
        </nav>
        <button className="menu-btn" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
      </div>
    </header>
  );
}
