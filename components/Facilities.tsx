"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const FACILITIES = [
  {
    title: "Strength Floor",
    caption: "Olympic platforms, free weights, and power racks.",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=80",
    alt: "Barbell and plates arranged on Spirit Gym strength floor",
  },
  {
    title: "Turf Zone",
    caption: "Sleds, prowlers, and athletic conditioning space.",
    image:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1600&q=80",
    alt: "Open turf training zone for functional workouts",
  },
  {
    title: "Recovery Sauna",
    caption: "Heat therapy to accelerate recovery between sessions.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=80",
    alt: "Relaxing recovery and wellness space at Spirit Gym",
  },
  {
    title: "Locker Rooms",
    caption: "Premium lockers, showers, and day-to-day comfort.",
    image:
      "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=1600&q=80",
    alt: "Clean modern locker room amenities",
  },
] as const;

export default function Facilities() {
  return (
    <section
      id="facilities"
      className="bg-spirit-dark py-20 text-spirit-white md:py-28"
      aria-labelledby="facilities-heading"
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
            variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
            className="mb-3 text-sm font-semibold text-spirit-yellow"
          >
            Facilities
          </motion.p>
          <motion.h2
            id="facilities-heading"
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
            className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl"
          >
            Train In A Space Built To Perform
          </motion.h2>
          <motion.p
            variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
            className="mt-4 text-spirit-muted"
          >
            From heavy lifting to recovery, every zone is designed for focus,
            intensity, and flow.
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
          className="grid gap-4 sm:grid-cols-2"
        >
          {FACILITIES.map((facility, index) => (
            <motion.article
              key={facility.title}
              variants={{
                hidden: { opacity: 0, y: 28 },
                show: { opacity: 1, y: 0 },
              }}
              className={`group relative overflow-hidden rounded-2xl ${
                index === 0 ? "sm:col-span-2 sm:aspect-[21/9]" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={facility.image}
                alt={facility.alt}
                fill
                sizes={index === 0 ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                <h3 className="font-display text-2xl font-bold md:text-3xl">
                  {facility.title}
                </h3>
                <p className="mt-2 max-w-md text-sm text-white/75 md:text-base">
                  {facility.caption}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
