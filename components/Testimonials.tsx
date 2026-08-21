"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const TESTIMONIALS = [
  {
    name: "Alex Rivera",
    result: "Lost 28 lbs in 16 weeks",
    quote:
      "Spirit Gym rebuilt my confidence. The coaching is sharp, the community is real, and every session feels purposeful.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80",
    alt: "Member Alex Rivera after a successful transformation",
  },
  {
    name: "Priya Nair",
    result: "Added 40 lbs to deadlift",
    quote:
      "I finally train with intention. Programming, recovery, and the turf zone changed how strong I feel every week.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80",
    alt: "Member Priya Nair celebrating strength progress",
  },
  {
    name: "Marcus Lee",
    result: "Completed first Hyrox",
    quote:
      "From inconsistent gym visits to race-day ready. The coaches pushed me harder than I ever pushed myself.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=900&q=80",
    alt: "Member Marcus Lee mid-workout at Spirit Gym",
  },
] as const;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const active = TESTIMONIALS[index];

  const next = () => setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () =>
    setIndex((current) => (current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section
      id="testimonials"
      className="bg-spirit-yellow py-20 text-spirit-black md:py-28"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mb-12 max-w-2xl"
        >
          <p className="mb-3 text-sm font-semibold text-spirit-black/65">
            Transformations
          </p>
          <h2
            id="testimonials-heading"
            className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
          >
            Real Members. Measurable Results.
          </h2>
        </motion.div>

        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <AnimatePresence mode="wait">
            <motion.article
              key={active.name}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.4 }}
              className="relative overflow-hidden rounded-3xl bg-spirit-black text-spirit-white"
            >
              <div className="relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5]">
                <Image
                  src={active.image}
                  alt={active.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <div className="mb-3 flex gap-1" aria-label={`${active.rating} out of 5 stars`}>
                  {Array.from({ length: active.rating }).map((_, i) => (
                    <span key={i} className="text-spirit-yellow">
                      ★
                    </span>
                  ))}
                </div>
                <blockquote className="text-lg leading-relaxed md:text-xl">
                  “{active.quote}”
                </blockquote>
                <p className="mt-5 font-display text-xl font-bold">{active.name}</p>
                <p className="text-sm text-spirit-yellow">{active.result}</p>
              </div>
            </motion.article>
          </AnimatePresence>

          <div>
            <ul className="space-y-3">
              {TESTIMONIALS.map((item, i) => (
                <li key={item.name}>
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    className={`w-full rounded-2xl border px-4 py-4 text-left transition ${
                      i === index
                        ? "border-spirit-black bg-spirit-black text-spirit-white"
                        : "border-spirit-black/15 bg-transparent hover:bg-spirit-black/5"
                    }`}
                  >
                    <p className="font-display text-lg font-bold">{item.name}</p>
                    <p
                      className={`text-sm ${
                        i === index ? "text-spirit-yellow" : "text-spirit-black/65"
                      }`}
                    >
                      {item.result}
                    </p>
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={prev}
                className="rounded-full border border-spirit-black/20 px-4 py-2 text-sm font-semibold"
                aria-label="Previous testimonial"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={next}
                className="rounded-full bg-spirit-black px-4 py-2 text-sm font-semibold text-spirit-yellow"
                aria-label="Next testimonial"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
