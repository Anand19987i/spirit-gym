"use client";

import { SPIRIT_PHONE_DISPLAY, SPIRIT_WHATSAPP_URL } from "@/lib/contact";
import { motion } from "framer-motion";
import Image from "next/image";

const FOOTER_LINKS = {
  Explore: [
    { label: "About", href: "#about" },
    { label: "Programs", href: "#programs" },
    { label: "Facilities", href: "#facilities" },
    { label: "Membership", href: "#membership" },
  ],
  Company: [
    { label: "Trainers", href: "#trainers" },
    { label: "Questions", href: "#faq" },
    { label: "Location", href: "#location" },
    { label: "WhatsApp", href: SPIRIT_WHATSAPP_URL },
  ],
} as const;

const SOCIALS = [
  { label: "WhatsApp", href: SPIRIT_WHATSAPP_URL },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "YouTube", href: "https://youtube.com" },
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-spirit-dark text-spirit-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.08 } },
          }}
          className="grid gap-10 md:grid-cols-2 lg:grid-cols-3"
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
          >
            <a href="#top" className="flex items-center gap-3 font-display text-2xl font-bold">
              <Image
                src="/logo-1.png"
                alt="Spirit Gym Logo"
                width={40}
                height={40}
                className="h-10 w-auto object-contain"
              />
              <span className="logo-glow">Spirit Gym</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-spirit-muted">
              Strength and cardio training in Ambernath with male and female
              coaches. Open Monday to Saturday, 6 AM to 11 PM.
            </p>
            <a
              href={SPIRIT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-spirit-yellow hover:underline"
            >
              {SPIRIT_PHONE_DISPLAY}
            </a>
            <div className="mt-5 flex flex-wrap gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-spirit-muted transition hover:border-spirit-yellow hover:text-spirit-yellow"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </motion.div>

          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <motion.div
              key={title}
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
            >
              <h3 className="font-display text-lg font-bold">{title}</h3>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(link.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="text-sm text-spirit-muted transition hover:text-spirit-yellow"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-spirit-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Spirit Gym. All rights reserved.</p>
          <p>Old Gaon East, Ambernath · Maharashtra 421501</p>
        </div>
      </div>
    </footer>
  );
}
