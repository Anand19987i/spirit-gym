"use client";

import MagneticButton from "@/components/MagneticButton";
import { SPIRIT_WHATSAPP_URL } from "@/lib/contact";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";

type Duration = "1m" | "3m" | "6m" | "12m";

const DURATIONS: { id: Duration; label: string }[] = [
  { id: "1m", label: "1 Month" },
  { id: "3m", label: "3 Months" },
  { id: "6m", label: "6 Months" },
  { id: "12m", label: "12 Months" },
];

const PLANS = [
  {
    id: "gym",
    name: "Gym",
    description: "Full strength floor access for focused lifting and training.",
    features: [
      "Weight training floor access",
      "Free weights & machines",
      "Locker room amenities",
      "Coach guidance on the floor",
    ],
    prices: {
      "1m": { amount: 1000 },
      "3m": { amount: 2500 },
      "6m": { amount: 5000 },
      "12m": { amount: 7000, cash: 6500 },
    },
    highlighted: false,
  },
  {
    id: "gym-cardio",
    name: "Gym + Cardio",
    description: "Complete access to strength training and cardio equipment.",
    features: [
      "Everything in Gym",
      "Treadmills & cardio machines",
      "Full conditioning zone",
      "Best value for all-round fitness",
    ],
    prices: {
      "1m": { amount: 1200 },
      "3m": { amount: 3000 },
      "6m": { amount: 6500 },
      "12m": { amount: 8500, cash: 7500 },
    },
    highlighted: true,
  },
] as const;

function formatInr(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function Pricing() {
  const [duration, setDuration] = useState<Duration>("12m");

  const savingsHint = useMemo(() => {
    if (duration === "12m") return "Cash payment saves more on yearly plans";
    if (duration === "6m") return "Commit for 6 months and train with consistency";
    if (duration === "3m") return "A solid block to build the habit";
    return "Flexible month-to-month membership";
  }, [duration]);

  return (
    <section
      id="membership"
      className="bg-spirit-white py-20 text-spirit-black md:py-28"
      aria-labelledby="membership-heading"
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
          className="mb-10 flex flex-col items-start justify-between gap-6 md:mb-14 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <motion.p
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
              className="mb-3 text-sm font-semibold text-zinc-500"
            >
              Membership
            </motion.p>
            <motion.h2
              id="membership-heading"
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
            >
              Simple Pricing In Indian Rupees
            </motion.h2>
            <motion.p
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
              className="mt-4 text-zinc-500"
            >
              Choose Gym or Gym + Cardio, then pick the duration that fits your
              goals. Longer plans unlock better value.
            </motion.p>
          </div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
            className="flex flex-col items-start gap-2 sm:items-end"
          >
            <div
              className="inline-flex flex-wrap rounded-full border border-black/10 bg-zinc-100 p-1"
              role="group"
              aria-label="Membership duration"
            >
              {DURATIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setDuration(option.id)}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                    duration === option.id ? "text-spirit-black" : "text-zinc-500"
                  }`}
                >
                  {duration === option.id && (
                    <motion.span
                      layoutId="billing-pill"
                      className="absolute inset-0 rounded-full bg-spirit-yellow"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              ))}
            </div>
            <p className="text-xs font-medium text-zinc-500">{savingsHint}</p>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.12 } },
          }}
          className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2"
        >
          {PLANS.map((plan) => {
            const price = plan.prices[duration];
            const hasCashDeal = "cash" in price && typeof price.cash === "number";

            return (
              <motion.article
                key={plan.id}
                variants={{
                  hidden: { opacity: 0, y: 28 },
                  show: { opacity: 1, y: 0 },
                }}
                className={`relative flex flex-col rounded-3xl border p-6 md:p-7 ${
                  plan.highlighted
                    ? "border-spirit-yellow bg-spirit-black text-spirit-white shadow-[0_20px_60px_rgba(0,0,0,0.18)]"
                    : "border-black/10 bg-white"
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-6 rounded-full bg-spirit-yellow px-3 py-1 text-xs font-bold text-spirit-black">
                    Most Popular
                  </span>
                )}

                <h3 className="font-display text-2xl font-bold">{plan.name}</h3>
                <p
                  className={`mt-2 text-sm ${
                    plan.highlighted ? "text-spirit-muted" : "text-zinc-500"
                  }`}
                >
                  {plan.description}
                </p>

                <div className="mt-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${plan.id}-${duration}-${price.amount}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                    >
                      <div className="flex items-end gap-2">
                        <span className="font-display text-4xl font-bold sm:text-5xl">
                          {formatInr(price.amount)}
                        </span>
                        <span
                          className={`mb-1.5 text-sm ${
                            plan.highlighted ? "text-spirit-muted" : "text-zinc-500"
                          }`}
                        >
                          / {DURATIONS.find((d) => d.id === duration)?.label.toLowerCase()}
                        </span>
                      </div>
                      {hasCashDeal && (
                        <p
                          className={`mt-2 text-sm font-medium ${
                            plan.highlighted ? "text-spirit-yellow" : "text-zinc-700"
                          }`}
                        >
                          Cash payment: {formatInr(price.cash!)}
                        </p>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <ul className="mt-8 flex flex-1 flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <span
                        className={`mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full ${
                          plan.highlighted ? "bg-spirit-yellow" : "bg-spirit-black"
                        }`}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <MagneticButton
                  href={SPIRIT_WHATSAPP_URL}
                  className={`mt-8 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold ${
                    plan.highlighted
                      ? "bg-spirit-yellow text-spirit-black"
                      : "bg-spirit-black text-spirit-white"
                  }`}
                >
                  Join {plan.name}
                </MagneticButton>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
