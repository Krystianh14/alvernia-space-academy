"use client";

import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/features/cinematic-motion/use-reduced-motion";
import { useRef, useState } from "react";

type NavLink = { href: string; label: string };

export function MobileMenu({
  links,
  action,
}: {
  links: NavLink[];
  action: string;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  function goToSection(href: string) {
    setOpen(false);
    document.getElementById(href.slice(1))?.focus({ preventScroll: true });
  }

  return (
    <div
      className="mobile-menu"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        type="button"
        ref={trigger}
        className="mobile-menu-trigger"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((current) => !current)}
      >
        {open ? (
          <X size={20} aria-hidden="true" />
        ) : (
          <Menu size={20} aria-hidden="true" />
        )}
        <span>Menu</span>
      </button>
      <nav id="mobile-navigation" aria-label="Nawigacja główna" hidden={!open}>
        {open && (
          <motion.div
            className="mobile-menu-links"
            initial={reducedMotion === false ? { y: -6, opacity: 0.88 } : false}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: reducedMotion === false ? 0.17 : 0,
              ease: [0.2, 0.8, 0.2, 1],
            }}
          >
            {links.map(({ href, label }) => (
              <a href={href} key={href} onClick={() => goToSection(href)}>
                {label}
              </a>
            ))}
            <a
              className="action action--primary"
              href="#ekspedycja"
              onClick={() => goToSection("#ekspedycja")}
            >
              {action}
            </a>
          </motion.div>
        )}
      </nav>
    </div>
  );
}
