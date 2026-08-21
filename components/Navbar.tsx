"use client";

import MagneticButton from "@/components/MagneticButton";
import { SPIRIT_WHATSAPP_URL } from "@/lib/contact";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Membership", href: "#membership" },
  { label: "Trainers", href: "#trainers" },
  { label: "Location", href: "#location" },
] as const;

export default function Navbar() {
  const [active, setActive] = useState("#programs");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const logoScale = useTransform(scrollY, [0, 120], [1, 0.88]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = NAV_LINKS.map((link) => link.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= 140) {
          setActive(`#${id}`);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 md:px-6">
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-auto flex w-full max-w-6xl items-center justify-between gap-4 rounded-2xl border border-white/10 px-4 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.35)] transition-colors duration-300 md:px-5 ${
          scrolled ? "glass-nav" : "bg-black/25 backdrop-blur-md"
        }`}
        aria-label="Primary"
      >
        <motion.a
          href="#top"
          style={{ scale: logoScale }}
          className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-spirit-white transition-opacity hover:opacity-90 md:text-xl"
        >
          <Image
            src="/logo-1.png"
            alt="Spirit Gym Logo"
            width={36}
            height={36}
            className="h-9 w-auto object-contain"
            priority
          />
          <span className="logo-glow">Spirit Gym</span>
        </motion.a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href;
            return (
              <li key={link.href} className="relative">
                <a
                  href={link.href}
                  className={`relative z-10 block rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive ? "text-spirit-black" : "text-spirit-muted hover:text-spirit-white"
                  }`}
                >
                  {link.label}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-spirit-yellow"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <MagneticButton
            href={SPIRIT_WHATSAPP_URL}
            className="hidden rounded-full bg-spirit-yellow px-4 py-2.5 text-sm font-semibold text-spirit-black transition-transform hover:scale-[1.02] sm:inline-flex"
          >
            Join Spirit Gym
          </MagneticButton>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-spirit-white lg:hidden"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((prev) => !prev)}
          >
            <span className="sr-only">Menu</span>
            <div className="flex w-4 flex-col gap-1.5">
              <span className={`h-0.5 bg-current transition ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`h-0.5 bg-current transition ${open ? "opacity-0" : ""}`} />
              <span className={`h-0.5 bg-current transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </div>
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="pointer-events-auto absolute inset-x-4 top-[4.5rem] rounded-2xl border border-white/10 bg-spirit-black/95 p-4 backdrop-blur-md lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-xl px-3 py-3 text-sm font-medium ${
                      active === link.href
                        ? "bg-spirit-yellow text-spirit-black"
                        : "text-spirit-muted hover:bg-white/5 hover:text-spirit-white"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <MagneticButton
              href={SPIRIT_WHATSAPP_URL}
              className="mt-3 flex w-full items-center justify-center rounded-full bg-spirit-yellow px-4 py-3 text-sm font-semibold text-spirit-black"
              onClick={() => setOpen(false)}
            >
              Join Spirit Gym
            </MagneticButton>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
