"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";

const links = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/about", "About"],
  ["/resources", "Leather care"],
  ["/contact", "Contact"],
];

export default function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const reduceMotion = useReducedMotion();
  const navigationLinks = links.map(([href, label]) => (
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => menu.current?.removeAttribute("open")}>
      {label}
    </Link>
  ));

  return (
    <motion.header
      className="site-header"
      initial={reduceMotion ? false : { y: -8 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <nav className="nav container" aria-label="Primary navigation">
        <Link className="brand wordmark" href="/" onClick={() => menu.current?.removeAttribute("open")}>
          Alteration Master
        </Link>
        <div className="nav-links">{navigationLinks}</div>
        <div className="nav-actions">
          <Link className="button nav-booking" href="/booking-form" aria-current={pathname === "/booking-form" ? "page" : undefined} onClick={() => menu.current?.removeAttribute("open")}>
            Book <span className="nav-booking-extra">an assessment</span> <span aria-hidden="true">↗</span>
          </Link>
          <details className="mobile-menu" ref={menu}>
            <summary>Menu</summary>
            <div className="mobile-links">{navigationLinks}</div>
          </details>
        </div>
      </nav>
    </motion.header>
  );
}
