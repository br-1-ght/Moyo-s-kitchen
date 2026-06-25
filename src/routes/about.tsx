import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Leaf, Truck, Wallet, ChefHat, Sparkles, Heart, ArrowRight } from "lucide-react";
import chefImg from "@/assets/about-chef.jpg";
import restaurantImg from "@/assets/about-restaurant.jpg";
import { SteamyVideo } from "@/components/SteamyVideo";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Moyo's Kitchen Story — About Us" },
      { name: "description", content: "The story behind Moyo's Kitchen: a passion for authentic Nigerian cuisine, fresh ingredients, and meals that arrive hot and full of soul." },
      { property: "og:title", content: "Moyo's Kitchen Story" },
      { property: "og:description", content: "A passion for quality meals, fresh ingredients, and authentic Nigerian flavor." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <Hero />
      <MainAbout />
      <Why />
      <CTA />
    </>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-40 pb-24">
      <div className="absolute inset-0 -z-10">
        <img src={restaurantImg} alt="" className="h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>
      <div className="container-px mx-auto max-w-5xl text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary"
        >
          <Sparkles className="h-3.5 w-3.5" /> Our Story
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-6 font-display text-5xl font-bold leading-[1.02] text-balance sm:text-6xl md:text-7xl lg:text-[5rem]"
        >
          The Moyo's Kitchen <span className="italic text-primary">Story.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground"
        >
          What started as a single pot of jollof in a Lagos kitchen has grown into a love letter to Nigerian cuisine — served hot, plated proudly, eaten joyfully.
        </motion.p>
      </div>
    </section>
  );
}

function MainAbout() {
  return (
    <section className="container-px mx-auto max-w-7xl py-12">
      <Reveal>
        <SteamyVideo
          src={chefImg}
          alt="Chef plating a steaming hot Nigerian meal"
          className="aspect-video max-h-[640px] w-full"
        />
      </Reveal>

      <div className="mt-20 grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Our craft</span>
          <h2 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">
            Cooked slowly. Served hot. Plated with pride.
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="space-y-5 text-base leading-relaxed text-muted-foreground lg:col-span-7">
          <p>
            Moyo's Kitchen was born from a simple belief: that food made with care tastes better. Our founder, Moyosore, grew up watching her mother turn modest ingredients into feasts that drew the neighborhood. Today, we cook the same way — slowly, attentively, and with the freshest produce sourced from local markets each morning.
          </p>
          <p>
            Every pepper is ground in-house. Every stock simmers for hours. Every grill takes its time. We don't rush the food — and we never compromise on heat. When your meal arrives, it should still steam.
          </p>
          <p>
            From smoky party jollof to silky amala and pounded yam, we serve the dishes our community asks for, the way they remember them. Authentic, generous, unforgettable.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Why() {
  const cards = [
    { icon: Leaf, title: "Fresh Ingredients", desc: "Sourced daily from local markets across Lagos." },
    { icon: Truck, title: "Fast Delivery", desc: "Hot to your door in 30 minutes or less." },
    { icon: Wallet, title: "Honest Prices", desc: "Generous portions at prices that respect you." },
    { icon: ChefHat, title: "Experienced Chefs", desc: "Two decades of mastery behind every plate." },
    { icon: Sparkles, title: "Hygienic Kitchen", desc: "Certified clean — we cook in spaces we'd eat in." },
    { icon: Heart, title: "Service With Soul", desc: "We treat every order like it's for family." },
  ];
  return (
    <section className="container-px mx-auto max-w-7xl py-24">
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Why choose us</span>
          <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Six promises we keep, every plate.</h2>
        </div>
      </Reveal>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.05}>
            <div className="group h-full rounded-3xl bg-card p-8 shadow-card transition hover:-translate-y-1 hover:shadow-glow">
              <span className="inline-grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                <c.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="container-px mx-auto max-w-7xl py-12">
      <Reveal>
        <div className="rounded-[2.5rem] bg-accent p-10 text-center text-accent-foreground sm:p-16">
          <h2 className="mx-auto max-w-2xl font-display text-4xl font-bold leading-tight text-balance sm:text-5xl">
            Come hungry. Leave with stories.
          </h2>
          <div className="mt-8 flex justify-center gap-3">
            <Link to="/menu" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground">
              See the Menu <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
