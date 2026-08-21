import About from "@/components/About";
import Benefits from "@/components/Benefits";
import Facilities from "@/components/Facilities";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import JoinCta from "@/components/JoinCta";
import LocationContact from "@/components/LocationContact";
import Navbar from "@/components/Navbar";
import Pricing from "@/components/Pricing";
import ProgramsCursorHover, {
  type CursorHoverItem,
} from "@/components/ProgramsCursorHover";
import Testimonials from "@/components/Testimonials";
import Trainers from "@/components/Trainers";

const PROGRAMS: CursorHoverItem[] = [
  {
    id: "strength",
    title: "Strength & Hypertrophy",
    description:
      "Progressive overload with free weights, machines, and coach-led form checks for muscle and strength.",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80",
    alt: "Athlete performing a barbell lift for strength and hypertrophy",
  },
  {
    id: "cardio",
    title: "High-Intensity Cardio",
    description:
      "Conditioning work that raises capacity — available on Gym + Cardio memberships.",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
    alt: "High-intensity cardio training on gym floor",
  },
  {
    id: "functional",
    title: "Functional Cross-Training",
    description:
      "Athletic movement patterns with kettlebells, bodyweight circuits, and floor conditioning.",
    image:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=80",
    alt: "Functional cross-training workout with sleds and turf",
  },
  {
    id: "combat",
    title: "Combat & MMA Style Conditioning",
    description:
      "High-energy drills that build grit, footwork, and fight-ready fitness with coach support.",
    image:
      "https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=1200&q=80",
    alt: "Combat and MMA training session",
  },
  {
    id: "recovery",
    title: "Recovery & Mobility",
    description:
      "Stretching, mobility, and recovery habits that keep you training longer without burnout.",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80",
    alt: "Athlete stretching during a recovery and mobility session",
  },
];

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <ProgramsCursorHover
          sectionId="programs"
          theme="yellow"
          layout="list"
          eyebrow="Programs & Workouts"
          heading="Train With Purpose Across Every Discipline"
          subheading="Hover any program to preview the energy on the floor — then pick the path that matches your goals."
          items={PROGRAMS}
        />
        <Benefits />
        <Facilities />
        <Pricing />
        <Trainers />
        <Testimonials />
        <Faq />
        <JoinCta />
        <LocationContact />
      </main>
      <Footer />
    </>
  );
}
