"use client";

import { motion } from "framer-motion";

const BENEFITS = [
  {
    title: "Beginners Welcome",
    body: "New to the gym? Our coaches help you learn machines, free weights, and safe form from day one.",
  },
  {
    title: "Women-Friendly Floor",
    body: "Female coaches are available so every member can train with comfort, guidance, and confidence.",
  },
  {
    title: "Strength First",
    body: "Power racks, free weights, and machines set up for hypertrophy, fat loss, and athletic strength.",
  },
  {
    title: "Cardio When You Need It",
    body: "Upgrade to Gym + Cardio for treadmills and conditioning work that supports endurance goals.",
  },
  {
    title: "Flexible Timing",
    body: "Train before work, after college, or late evening — we stay open until 11 PM, Monday to Saturday.",
  },
  {
    title: "Clear Pricing",
    body: "1, 3, 6, and 12 month plans in Indian Rupees, with cash savings on yearly memberships.",
  },
] as const;

export default function Benefits() {
  return (
    <section
      id="why-us"
      className="bg-spirit-yellow py-20 text-spirit-black md:py-28"
      aria-labelledby="why-us-heading"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mb-12 max-w-2xl"
        >
          <p className="mb-3 text-sm font-semibold text-spirit-black/65">
            Why Members Stay
          </p>
          <h2
            id="why-us-heading"
            className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
          >
            Everything You Need To Train Consistently
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.08 } },
          }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {BENEFITS.map((benefit, index) => (
            <motion.article
              key={benefit.title}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 },
              }}
              className="border-t border-spirit-black/15 pt-5"
            >
              <p className="text-xs font-semibold text-spirit-black/50">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="font-display mt-2 text-xl font-bold">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-spirit-black/70">
                {benefit.body}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
