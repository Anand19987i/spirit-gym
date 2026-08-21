"use client";

import { motion } from "framer-motion";

const PILLARS = [
  {
    title: "Local & Accessible",
    body: "Located on Hanuman Mandir Road in Old Gaon East — easy to reach for Ambernath East residents who want consistent training.",
  },
  {
    title: "Male & Female Coaches",
    body: "Train with coaches who understand your goals, correct your form, and keep you accountable — whether you are a beginner or returning lifter.",
  },
  {
    title: "Gym Or Gym + Cardio",
    body: "Pick the membership that matches your routine. Add cardio when you want fat loss, endurance, and full conditioning support.",
  },
  {
    title: "Long Training Window",
    body: "Open Monday to Saturday from 6 AM to 11 PM, so early risers and late finishers both get a proper session.",
  },
] as const;

export default function About() {
  return (
    <section
      id="about"
      className="bg-spirit-white py-20 text-spirit-black md:py-28"
      aria-labelledby="about-heading"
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
          className="mb-12 max-w-2xl md:mb-16"
        >
          <motion.p
            variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
            className="mb-3 text-sm font-semibold text-zinc-500"
          >
            About Spirit Gym
          </motion.p>
          <motion.h2
            id="about-heading"
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
            className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
          >
            Built For Ambernath Athletes Who Show Up
          </motion.h2>
          <motion.p
            variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
            className="mt-4 text-zinc-500"
          >
            Spirit Gym is a focused training space for strength, physique, and
            conditioning. Over 100 members trust our floor, coaches, and simple
            membership plans — no complicated packages, just clear results.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.1 } },
          }}
          className="grid gap-5 sm:grid-cols-2"
        >
          {PILLARS.map((pillar) => (
            <motion.article
              key={pillar.title}
              variants={{
                hidden: { opacity: 0, y: 22 },
                show: { opacity: 1, y: 0 },
              }}
              className="border-t border-black/10 pt-5"
            >
              <h3 className="font-display text-xl font-bold">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500 md:text-base">
                {pillar.body}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
