"use client";

import { useState } from "react";
import Link from "next/link";

function PawMark() {
  return (
    <span className="mark">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="#241E16">
        <circle cx="6" cy="9" r="2.1" />
        <circle cx="11" cy="6.5" r="2.1" />
        <circle cx="16.5" cy="8" r="2.1" />
        <path d="M11 11c-2.4 0-4.4 1.7-4.4 4 0 1.7 1.4 2.6 3 2.6.9 0 1.1-.4 1.9-.4s1 .4 1.9.4c1.6 0 3-.9 3-2.6 0-2.3-2-4-4.4-4z" />
      </svg>
    </span>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <div className="left">
            <span className="addr">Vítězná 459, Kladno</span>
            <span className="dot">•</span>
            <a href="mailto:rezervace@fyzio-animals.cz">
              rezervace@fyzio-animals.cz
            </a>
          </div>
          <a href="tel:+420727979215">☎ +420 727 979 215</a>
        </div>
      </div>

      <header className="nav">
        <nav className={`wrap${open ? " open" : ""}`}>
          <Link className="logo" href="/">
            <PawMark />
            Fyzio Animals
          </Link>
          <ul className="navlinks" onClick={() => setOpen(false)}>
            <li>
              <Link href="/#o-mne">O mně</Link>
            </li>
            <li>
              <Link href="/#sluzby">Služby</Link>
            </li>
            <li>
              <Link href="/#prvni">První návštěva</Link>
            </li>
            <li>
              <Link href="/#recenze">Recenze</Link>
            </li>
            <li>
              <Link href="/#kontakt">Kontakt</Link>
            </li>
          </ul>
          <Link className="btn btn-primary cta-nav" href="/rezervace">
            Rezervovat termín
          </Link>
          <button
            className="menu-toggle"
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#241E16"
              strokeWidth="2"
            >
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </nav>
      </header>
    </>
  );
}
