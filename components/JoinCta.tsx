"use client";

import MagneticButton from "@/components/MagneticButton";
import { SPIRIT_WHATSAPP_URL } from "@/lib/contact";
import { motion } from "framer-motion";

export default function JoinCta() {
  return (
    <section
      className="bg-spirit-yellow py-16 text-spirit-black md:py-20"
      aria-labelledby="join-cta-heading"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 md:flex-row md:items-center md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl"
        >
          <h2
            id="join-cta-heading"
            className="font-display text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Start Training At Spirit Gym This Week
          </h2>
          <p className="mt-3 text-spirit-black/70">
            WhatsApp us your plan preference and preferred joining date. Our
            team replies quickly during gym hours.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <MagneticButton
            href={SPIRIT_WHATSAPP_URL}
            className="inline-flex items-center justify-center rounded-full bg-spirit-black px-6 py-3.5 text-sm font-semibold text-spirit-yellow"
          >
            Message on WhatsApp
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
