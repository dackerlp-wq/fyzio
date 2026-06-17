import Link from "next/link";

export default function Footer() {
  return (
    <footer id="kontakt">
      <div className="wrap">
        <div>
          <Link className="logo" href="/">
            <span className="mark">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#241E16">
                <circle cx="6" cy="9" r="2.1" />
                <circle cx="11" cy="6.5" r="2.1" />
                <circle cx="16.5" cy="8" r="2.1" />
                <path d="M11 11c-2.4 0-4.4 1.7-4.4 4 0 1.7 1.4 2.6 3 2.6.9 0 1.1-.4 1.9-.4s1 .4 1.9.4c1.6 0 3-.9 3-2.6 0-2.3-2-4-4.4-4z" />
              </svg>
            </span>
            Fyzio Animals
          </Link>
          <p>
            Veterinární rehabilitace a fyzioterapie pro psy a kočky. Péče,
            kterou si váš mazlíček zaslouží — s klidem a trpělivostí.
          </p>
        </div>
        <div>
          <h4>Kontakt</h4>
          <ul>
            <li>Vítězná 459, 272 04 Kladno</li>
            <li>
              <a href="tel:+420727979215">+420 727 979 215</a>
            </li>
            <li>
              <a href="mailto:rezervace@fyzio-animals.cz">
                rezervace@fyzio-animals.cz
              </a>
            </li>
            <li>
              <a href="#">Facebook</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Pracovní doba</h4>
          <ul>
            <li>Po – Pá &nbsp; dle rezervace</li>
            <li>So &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; dle domluvy (hotově)</li>
            <li>Ne &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; zavřeno</li>
          </ul>
        </div>
      </div>
      <div className="bottom">© 2026 Fyzio Animals · Návrh webu</div>
    </footer>
  );
}
