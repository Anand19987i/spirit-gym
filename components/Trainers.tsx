"use client";

import ProgramsCursorHover, {
  type CursorHoverItem,
} from "@/components/ProgramsCursorHover";

const TRAINERS: CursorHoverItem[] = [
  {
    id: "maya",
    title: "Maya Chen",
    description:
      "CSCS · Strength & hypertrophy specialist. Former collegiate athlete with 8 years coaching.",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80",
    alt: "Coach Maya Chen demonstrating strength training cues",
  },
  {
    id: "jordan",
    title: "Jordan Blake",
    description:
      "NASM-CPT · HIIT & conditioning coach. Known for high-energy group sessions and race prep.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80",
    alt: "Coach Jordan Blake leading an intense conditioning workout",
  },
  {
    id: "sofia",
    title: "Sofia Reyes",
    description:
      "RKC · Mobility & combat conditioning. Blends martial arts footwork with functional strength.",
    image:
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=1200&q=80",
    alt: "Coach Sofia Reyes focusing on athletic mobility work",
  },
];

export default function Trainers() {
  return (
    <ProgramsCursorHover
      sectionId="trainers"
      theme="dark"
      layout="cards"
      eyebrow="Trainers"
      heading="Coaches Who Raise The Standard"
      subheading="Every Spirit Gym coach brings elite certifications, proven programming, and the energy to keep you accountable."
      items={TRAINERS}
    />
  );
}
