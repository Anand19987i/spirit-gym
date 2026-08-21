"use client";

import MagneticButton from "@/components/MagneticButton";
import { SPIRIT_WHATSAPP_URL } from "@/lib/contact";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 70, damping: 20 });

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = `${Math.round(latest).toLocaleString()}${suffix}`;
      }
    });
    return unsubscribe;
  }, [spring, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden bg-spirit-black text-spirit-white"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2400&q=80"
          alt="Athletes training hard inside Spirit Gym"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-spirit-black via-spirit-black/80 to-spirit-black/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-spirit-black via-transparent to-spirit-black/50" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-4 pb-16 pt-32 md:justify-center md:px-6 md:pb-24 md:pt-28">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.p
            variants={item}
            className="font-display logo-glow mb-4 text-2xl font-bold tracking-tight text-spirit-yellow sm:text-3xl"
          >
            Spirit Gym
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={item}
            className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Transform Your Spirit & Sculpt Your Body
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-base leading-relaxed text-spirit-muted sm:text-lg"
          >
            Strength training and cardio in Old Gaon East, Ambernath — with male
            and female coaches ready to guide every session.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <MagneticButton
              href={SPIRIT_WHATSAPP_URL}
              className="inline-flex items-center justify-center rounded-full bg-spirit-yellow px-6 py-3.5 text-sm font-semibold text-spirit-black shadow-[0_0_30px_rgba(229,255,0,0.25)]"
            >
              Join on WhatsApp
            </MagneticButton>
            <MagneticButton
              href="#programs"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-spirit-white backdrop-blur-md hover:bg-white/10"
            >
              Explore Programs
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mt-14 grid max-w-3xl grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3"
        >
          <div>
            <dt className="text-xs text-spirit-muted sm:text-sm">Members</dt>
            <dd className="font-display mt-1 text-2xl font-bold text-spirit-yellow sm:text-3xl">
              <AnimatedCounter value={100} suffix="+" />
            </dd>
          </div>
          <div>
            <dt className="text-xs text-spirit-muted sm:text-sm">Coaches</dt>
            <dd className="font-display mt-1 text-xl font-bold text-spirit-yellow sm:text-2xl">
              Male & Female Available
            </dd>
          </div>
          <div>
            <dt className="text-xs text-spirit-muted sm:text-sm">Timing</dt>
            <dd className="font-display mt-1 text-xl font-bold text-spirit-yellow sm:text-2xl">
              Mon–Sat · 6 AM–11 PM
            </dd>
          </div>
        </motion.dl>
      </div>
    </section>
  );
}
