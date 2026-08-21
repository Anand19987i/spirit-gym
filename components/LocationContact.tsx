"use client";

import MagneticButton from "@/components/MagneticButton";
import {
  SPIRIT_PHONE_DISPLAY,
  SPIRIT_TEL_URL,
  SPIRIT_WHATSAPP_URL,
} from "@/lib/contact";
import { motion } from "framer-motion";

const HOURS = [
  { day: "Monday – Saturday", time: "6:00 AM – 11:00 PM" },
  { day: "Sunday", time: "Closed" },
] as const;

export default function LocationContact() {
  return (
    <section
      id="location"
      className="bg-spirit-black py-20 text-spirit-white md:py-28"
      aria-labelledby="location-heading"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.1 } },
          }}
          className="mb-12 max-w-2xl"
        >
          <motion.p
            variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
            className="mb-3 text-sm font-semibold text-spirit-yellow"
          >
            Location & Contact
          </motion.p>
          <motion.h2
            id="location-heading"
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
            className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
          >
            Visit Spirit Gym
          </motion.h2>
          <motion.p
            variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
            className="mt-4 text-spirit-muted"
          >
            Walk in for a tour or message us on WhatsApp to start your Gym or
            Gym + Cardio membership today.
          </motion.p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-3xl border border-white/10"
          >
            <iframe
              title="Spirit Gym location on Google Maps"
              src="https://www.google.com/maps?q=Shop%20no%2002%20%26%2003%2C%20opp%20DSP%20bungalow%2C%20Hanuman%20Mandir%20Road%2C%20Old%20Gaon%20East%2C%20Ambernath%2C%20Maharashtra%20421501&z=16&output=embed"
              width="100%"
              height="100%"
              className="min-h-[420px] w-full border-0 grayscale invert-[0.9] contrast-125"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <address
              className="not-italic rounded-3xl border border-white/10 bg-spirit-dark p-6 md:p-8"
              itemScope
              itemType="https://schema.org/ExerciseGym"
            >
              <meta itemProp="name" content="Spirit Gym" />
              <h3 className="font-display text-xl font-bold">Address & Hours</h3>
              <p
                className="mt-3 text-spirit-muted"
                itemProp="address"
                itemScope
                itemType="https://schema.org/PostalAddress"
              >
                <span itemProp="streetAddress">
                  Shop No. 02 &amp; 03, Opp. DSP Bungalow, Hanuman Mandir Road,
                  Old Gaon East
                </span>
                <br />
                <span itemProp="addressLocality">Ambernath</span>,{" "}
                <span itemProp="addressRegion">Maharashtra</span>{" "}
                <span itemProp="postalCode">421501</span>
                <meta itemProp="addressCountry" content="IN" />
              </p>
              <p className="mt-4 flex flex-wrap items-center gap-3 text-sm text-spirit-muted">
                <a
                  href={SPIRIT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  itemProp="telephone"
                  className="font-semibold text-spirit-yellow hover:underline"
                >
                  {SPIRIT_PHONE_DISPLAY}
                </a>
                <a
                  href={SPIRIT_TEL_URL}
                  className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-spirit-muted transition hover:border-spirit-yellow hover:text-spirit-yellow"
                >
                  Call
                </a>
                <a
                  href={SPIRIT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-spirit-yellow px-3 py-1 text-xs font-semibold text-spirit-black transition hover:scale-[1.02]"
                >
                  WhatsApp
                </a>
              </p>
              <ul className="mt-5 space-y-2 text-sm">
                {HOURS.map((row) => (
                  <li
                    key={row.day}
                    className="flex justify-between gap-4 border-t border-white/10 pt-2"
                  >
                    <span>{row.day}</span>
                    <span className="text-spirit-yellow">{row.time}</span>
                  </li>
                ))}
              </ul>
            </address>

            <div className="rounded-3xl border border-spirit-yellow/30 bg-spirit-dark p-6 md:p-8">
              <h3 className="font-display text-xl font-bold">Ready To Start?</h3>
              <p className="mt-3 text-sm leading-relaxed text-spirit-muted">
                Message us your preferred plan — Gym or Gym + Cardio — and we
                will confirm membership details on WhatsApp.
              </p>
              <MagneticButton
                href={SPIRIT_WHATSAPP_URL}
                className="mt-5 inline-flex items-center justify-center rounded-full bg-spirit-yellow px-5 py-3 text-sm font-semibold text-spirit-black"
              >
                Chat on WhatsApp
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
