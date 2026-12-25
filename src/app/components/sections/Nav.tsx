"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { geist } from "../../fonts/landing";
import hero from "../Hero.module.css";
import styles from "./Nav.module.css";

const links = [
  { href: "/", label: "Home", section: "/" },
  { href: "/all", label: "Works", section: "/works/" },
  { href: "/lab", label: "Lab", section: "/lab/" },
  { href: "/about", label: "About Me", section: "/about/" },
];

export default function Nav({ theme = "dark" }: { theme?: "light" | "dark" }) {
  const pathname = usePathname().replace(/\/$/, "") || "/";

  const sticky = pathname === "/about" || pathname === "/" || pathname === "/all" || pathname.startsWith("/works/") || pathname === "/lab" || pathname.startsWith("/lab/");

  return (
    <header
      className={`${styles.header} ${geist.className} ${sticky ? styles.sticky : ""} ${pathname === "/" ? hero.navigation : ""}`}
    >
      <nav aria-label="Main navigation" className={styles.links} data-theme={theme}>
        {links.map(({ href, label, section }) => {
          const current = pathname === href;
          const active = current || (section !== "/" && pathname.startsWith(section));
          return (
            <Link
              key={href}
              href={href}
              aria-current={current ? "page" : active ? "location" : undefined}
              className={styles.link}
            >
              {label}
              {href === "/lab" && (
                <svg aria-hidden="true" className={styles.star} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                  <path d="M10 2l4 20M2 14l20-4M4 6l16 12M6 20L18 4" />
                </svg>
              )}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
