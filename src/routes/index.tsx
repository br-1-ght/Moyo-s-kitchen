import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, Star, Utensils, Flame, Leaf, Clock } from "lucide-react";
import heroImg from "@/assets/hero-jollof.jpg";
import chefImg from "@/assets/about-chef.jpg";
import jollof from "@/assets/meal-jollof.jpg";
import friedrice from "@/assets/meal-friedrice.jpg";
import poundedyam from "@/assets/meal-poundedyam.jpg";
import peppersoup from "@/assets/meal-peppersoup.jpg";
import grilledchicken from "@/assets/meal-grilledchicken.jpg";
import amala from "@/assets/meal-amala.jpg";
import { featured } from "@/lib/meals";
import { MealCard } from "@/components/MealCard";
import { Reveal } from "@/components/Reveal";
import { SteamyVideo } from "@/components/SteamyVideo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Moyo's Kitchen — Freshly Prepared Meals, Served Hot" },
      { name: "description", content: "Authentic Nigerian cuisine made with fresh ingredients and served hot at Moyo's Kitchen. Order jollof, pepper soup, suya and more online." },
      { property: "og:title", content: "Moyo's Kitchen — Freshly Prepared Meals, Served Hot" },
      { property: "og:description", content: "Experience authentic flavors crafted with love at Moyo's Kitchen." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Featured />
      <AboutPreview />
      <Testimonials />
      <Gallery />
      <FinalCTA />
    </>
  );
}

function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <motion.img
          src={heroImg}
          alt="Steaming hot Nigerian jollof rice plated on slate"
          width={1920}
          height={1280}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-background" />
      </div>

      <div className="container-px mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end pb-20 pt-40">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-white">
            <Flame className="h-3.5 w-3.5 text-primary" /> Authentic Nigerian Kitchen
          </span>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.02] text-white text-balance sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            Freshly Prepared <br />
            Meals,{" "}
            <span className="italic text-secondary">Served Hot.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Experience authentic flavors crafted with love at Moyo's Kitchen — where every plate tells a Nigerian story.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground shadow-glow transition hover:scale-[1.02]"
            >
              View Menu
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              Order Now
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-white/70">
            <Stat value="20+" label="Years of flavor" />
            <Stat value="50k+" label="Plates served" />
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />)}
              </div>
              <span className="text-sm">Loved by 4,800+ guests</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-3xl font-bold text-white">{value}</div>
      <div className="text-xs uppercase tracking-wider">{label}</div>
    </div>
  );
}

function Marquee() {
  const words = ["Jollof", "Suya", "Egusi", "Pepper Soup", "Amala", "Fried Rice", "Pounded Yam", "Zobo"];
  const repeated = [...words, ...words, ...words];
  return (
    <div className="border-y border-border bg-accent py-6 text-accent-foreground overflow-hidden">
      <div className="marquee flex w-max items-center gap-12 whitespace-nowrap">
        {repeated.map((w, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-2xl italic">
            {w} <Flame className="h-5 w-5 text-primary" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Featured() {
  return (
    <section className="container-px mx-auto max-w-7xl py-24">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Our Signature</span>
            <h2 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
              Meals our guests can't stop ordering.
            </h2>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <Link to="/menu" className="group inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-primary">
            See full menu <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((m, i) => (
          <MealCard key={m.name} meal={m} index={i} />
        ))}
      </div>
    </section>
  );
}

function AboutPreview() {
  const features = [
    { icon: Leaf, label: "Fresh, daily ingredients" },
    { icon: Flame, label: "Wood-fire technique" },
    { icon: Clock, label: "Hot in 30 minutes" },
    { icon: Utensils, label: "Chef-crafted recipes" },
  ];
  return (
    <section className="container-px mx-auto max-w-7xl py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Our Story</span>
          <h2 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
            A kitchen where tradition meets fire.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            At Moyo's Kitchen, we honor the recipes passed down from grandmothers and the techniques learned over open flames. Every plate is built from scratch — peppers ground that morning, stock simmered slowly, smoke kissed onto every grill.
          </p>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            We believe great food should arrive hot, look beautiful, and taste like home.
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {features.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 rounded-2xl bg-card p-3 shadow-card">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium">{label}</span>
              </li>
            ))}
          </ul>

          <Link
            to="/about"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground transition hover:bg-primary"
          >
            Learn more <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative">
            <SteamyVideo src={chefImg} alt="Chef plating a hot meal with steam rising" className="aspect-[4/5]" />
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl glass p-4 shadow-soft sm:block">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="h-8 w-8 rounded-full border-2 border-cream bg-gradient-warm" />
                  ))}
                </div>
                <div>
                  <div className="font-display text-lg font-bold">4.9 ★</div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">From 2,300 reviews</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    { name: "Adaeze O.", role: "Lagos", quote: "The jollof tastes like my grandmother made it. Smoky, perfect grain, hot every single time." },
    { name: "Tunde A.", role: "Abuja", quote: "Pepper soup so aromatic I could smell it from the lift. Moyo's is now our Friday tradition." },
    { name: "Chiamaka E.", role: "Port Harcourt", quote: "Fast delivery, beautifully packaged, and the suya chicken is unreal. Highly recommend." },
  ];
  return (
    <section className="bg-accent py-24 text-accent-foreground">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Loved by guests</span>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Word of mouth, served warm.</h2>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.1}>
              <div className="h-full rounded-3xl bg-white/5 p-8 backdrop-blur transition hover:bg-white/10">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-secondary text-secondary" />)}
                </div>
                <p className="mt-5 font-display text-lg leading-relaxed italic text-white/90">"{r.quote}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-warm" />
                  <div>
                    <div className="text-sm font-semibold">{r.name}</div>
                    <div className="text-xs text-white/60">{r.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const imgs = [jollof, grilledchicken, peppersoup, friedrice, poundedyam, amala];
  return (
    <section className="container-px mx-auto max-w-7xl py-24">
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">From our kitchen</span>
          <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">A feast for the eyes.</h2>
        </div>
      </Reveal>
      <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {imgs.map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            className={`relative overflow-hidden rounded-2xl bg-muted ${i % 3 === 0 ? "row-span-2 aspect-[3/4] md:aspect-[3/4]" : "aspect-square"}`}
          >
            <img src={src} alt="Moyo's Kitchen dish" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-110" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="container-px mx-auto max-w-7xl py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-warm p-10 text-center text-white shadow-glow sm:p-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-secondary/40 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-4xl font-bold leading-tight text-balance sm:text-5xl">
              Hungry? Your hot plate is 30 minutes away.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85">
              Order online, schedule a pickup, or book a table — we'll have the kitchen ready.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/menu" className="rounded-full bg-white px-7 py-4 text-sm font-semibold text-primary shadow-soft transition hover:scale-[1.02]">
                Order Online
              </Link>
              <Link to="/contact" className="rounded-full border border-white/40 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10">
                Book a Table
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
