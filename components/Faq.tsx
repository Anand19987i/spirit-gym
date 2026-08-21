"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const FAQS = [
  {
    question: "What memberships do you offer?",
    answer:
      "We offer Gym and Gym + Cardio plans for 1, 3, 6, and 12 months. Yearly plans also have a cash payment discount.",
  },
  {
    question: "Do you have male and female coaches?",
    answer:
      "Yes. Male and female coaches are available to guide form, create training direction, and support members of all experience levels.",
  },
  {
    question: "What are your opening hours?",
    answer:
      "Spirit Gym is open Monday to Saturday from 6:00 AM to 11:00 PM. We are closed on Sunday.",
  },
  {
    question: "Where are you located?",
    answer:
      "Shop No. 02 & 03, Opp. DSP Bungalow, Hanuman Mandir Road, Old Gaon East, Ambernath, Maharashtra 421501.",
  },
  {
    question: "How do I join?",
    answer:
      "Message us on WhatsApp at +91 74472 27113 with the plan you want. You can also visit the gym during open hours to enroll.",
  },
  {
    question: "Is Spirit Gym good for beginners?",
    answer:
      "Absolutely. Beginners get coach support on equipment use and technique so you can build confidence safely from the first week.",
  },
] as const;

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-spirit-dark py-20 text-spirit-white md:py-28"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mb-12 max-w-2xl"
        >
          <p className="mb-3 text-sm font-semibold text-spirit-yellow">
            Common Questions
          </p>
          <h2
            id="faq-heading"
            className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
          >
            Questions Members Ask Before Joining
          </h2>
        </motion.div>

        <div className="mx-auto max-w-3xl divide-y divide-white/10 border-y border-white/10">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="font-display text-lg font-bold md:text-xl">
                    {faq.question}
                  </span>
                  <span className="text-spirit-yellow" aria-hidden>
                    {isOpen ? "–" : "+"}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm leading-relaxed text-spirit-muted md:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
