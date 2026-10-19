"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { WHATSAPP } from "./content";

const links = [
  { href: "#journey", label: "Journey" },
  { href: "#pour", label: "Pour" },
  { href: "#gallery", label: "Gallery" },
  { href: "#price", label: "Price" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Slide the bar away while scrolling down so it never covers content; bring it back on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (Math.abs(y - last) < 6) return;
        setHidden(y > last && y > 120);
        last = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className={`bar${open ? " is-open" : ""}${hidden && !open ? " is-hidden" : ""}`}>
      <nav className="bar__links" aria-label="Sections">
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>
      <a className="bar__brand" href="#top" aria-label="Bali Soul Painting, back to top">
        <Image src="/images/logo-round.png" alt="" width={40} height={40} priority />
        <span>Bali Soul Painting</span>
      </a>
      <div className="bar__end">
        <a className="btn btn--small" href={WHATSAPP} target="_blank" rel="noopener">
          Book via WhatsApp
        </a>
        <button
          type="button"
          className="bar__toggle"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
