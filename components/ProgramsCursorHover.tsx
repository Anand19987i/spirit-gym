"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export type CursorHoverItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

type ProgramsCursorHoverProps = {
  items: CursorHoverItem[];
  eyebrow?: string;
  heading: string;
  subheading?: string;
  theme?: "yellow" | "dark" | "white";
  sectionId: string;
  layout?: "list" | "cards";
};

const themeStyles = {
  yellow: {
    section: "bg-spirit-yellow text-spirit-black",
    muted: "text-spirit-black/65",
    border: "border-spirit-black/15",
    hoverText: "group-hover:text-spirit-black",
    pill: "bg-spirit-black text-spirit-yellow",
  },
  dark: {
    section: "bg-spirit-black text-spirit-white",
    muted: "text-spirit-muted",
    border: "border-white/10",
    hoverText: "group-hover:text-spirit-yellow",
    pill: "bg-spirit-yellow text-spirit-black",
  },
  white: {
    section: "bg-spirit-white text-spirit-black",
    muted: "text-zinc-500",
    border: "border-black/10",
    hoverText: "group-hover:text-spirit-black",
    pill: "bg-spirit-yellow text-spirit-black",
  },
} as const;

export default function ProgramsCursorHover({
  items,
  eyebrow,
  heading,
  subheading,
  theme = "yellow",
  sectionId,
  layout = "list",
}: ProgramsCursorHoverProps) {
  const styles = themeStyles[theme];
  const [active, setActive] = useState<CursorHoverItem | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.7 });
  const springY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.7 });

  const handleMove = (event: React.MouseEvent) => {
    mouseX.set(event.clientX + 24);
    mouseY.set(event.clientY - 40);
  };

  return (
    <section
      id={sectionId}
      className={`relative overflow-hidden py-20 md:py-28 ${styles.section}`}
      onMouseMove={handleMove}
      aria-labelledby={`${sectionId}-heading`}
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.1 },
            },
          }}
          className="mb-12 max-w-2xl md:mb-16"
        >
          {eyebrow && (
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: { opacity: 1, y: 0 },
              }}
              className={`mb-3 text-sm font-semibold ${styles.muted}`}
            >
              {eyebrow}
            </motion.p>
          )}
          <motion.h2
            id={`${sectionId}-heading`}
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 },
            }}
            className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl"
          >
            {heading}
          </motion.h2>
          {subheading && (
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: { opacity: 1, y: 0 },
              }}
              className={`mt-4 text-base leading-relaxed md:text-lg ${styles.muted}`}
            >
              {subheading}
            </motion.p>
          )}
        </motion.div>

        {layout === "list" ? (
          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.08 },
              },
            }}
            className={`divide-y ${styles.border.replace("border-", "divide-")}`}
          >
            {items.map((item, index) => (
              <motion.li
                key={item.id}
                variants={{
                  hidden: { opacity: 0, x: -18 },
                  show: { opacity: 1, x: 0 },
                }}
                className={`group cursor-pointer border-t ${styles.border} py-6 md:py-8`}
                onMouseEnter={() => setActive(item)}
                onMouseLeave={() => setActive(null)}
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className={`mb-2 text-xs font-semibold ${styles.muted}`}>
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3
                      className={`font-display text-2xl font-bold transition-colors md:text-3xl ${styles.hoverText}`}
                    >
                      {item.title}
                    </h3>
                    <p className={`mt-2 max-w-xl text-sm md:text-base ${styles.muted}`}>
                      {item.description}
                    </p>
                  </div>
                  <span
                    className={`mt-1 hidden shrink-0 rounded-full px-3 py-1 text-xs font-semibold sm:inline-flex ${styles.pill}`}
                  >
                    View
                  </span>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        ) : (
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.1 },
              },
            }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {items.map((item) => (
              <motion.article
                key={item.id}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  show: { opacity: 1, y: 0 },
                }}
                className={`group cursor-pointer overflow-hidden rounded-2xl border ${styles.border} bg-black/20 p-5 transition-transform hover:-translate-y-1`}
                onMouseEnter={() => setActive(item)}
                onMouseLeave={() => setActive(null)}
              >
                <div className="relative mb-4 aspect-[4/5] overflow-hidden rounded-xl">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <h3 className="font-display text-xl font-bold">{item.title}</h3>
                <p className={`mt-2 text-sm ${styles.muted}`}>{item.description}</p>
              </motion.article>
            ))}
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="pointer-events-none fixed top-0 left-0 z-40 hidden overflow-hidden rounded-2xl border border-white/20 shadow-2xl md:block"
            style={{
              x: springX,
              y: springY,
              width: 280,
              height: 360,
            }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            <Image
              src={active.image}
              alt={active.alt}
              fill
              sizes="280px"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <p className="text-sm font-semibold text-white">{active.title}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
