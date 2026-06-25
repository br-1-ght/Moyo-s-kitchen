import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Moyo's Kitchen" },
      { name: "description", content: "Answers to common questions about ordering, delivery, payments and dining at Moyo's Kitchen." },
      { property: "og:title", content: "Frequently Asked Questions — Moyo's Kitchen" },
      { property: "og:description", content: "Everything you need to know about ordering from Moyo's Kitchen." },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
  }),
  component: FaqPage,
});

interface FaqItem { q: string; a: string }
interface FaqGroup { title: string; items: FaqItem[] }

const groups: FaqGroup[] = [
  {
    title: "Ordering",
    items: [
      { q: "How do I place an order?", a: "Browse the Menu, tap 'Add to order' on any dish, then open your cart and tap 'Order on WhatsApp'. A chat opens with your full order pre-filled so you can confirm and pay." },
      { q: "Can I customize a dish?", a: "Yes — once you're chatting with us on WhatsApp, tell us about spice level, allergies, or extra protein. We'll adjust before we start cooking." },
      { q: "Is there a minimum order?", a: "There's no minimum for pickup. For delivery, the minimum order is ₦5,000." },
      { q: "Do you cater large events?", a: "Absolutely. For 20+ guests, send a note via the Contact page and we'll send a tailored quote within 24 hours." },
    ],
  },
  {
    title: "Delivery",
    items: [
      { q: "Which areas do you deliver to?", a: "We currently deliver across Lagos Mainland and Island. Outside these zones we partner with trusted dispatch riders — delivery fee is quoted on WhatsApp before you pay." },
      { q: "How long does delivery take?", a: "Most orders arrive within 30–60 minutes of confirmation. Peak hours (12–2pm, 7–9pm) may run slightly longer." },
      { q: "How is the food kept hot?", a: "Everything ships in insulated thermal packaging straight from the pan, so it arrives at the same temperature you'd get in our dining room." },
      { q: "Can I schedule an order for later?", a: "Yes. Just mention the date and time on WhatsApp and we'll prepare your meal to arrive exactly when you need it." },
    ],
  },
  {
    title: "Payments",
    items: [
      { q: "What payment methods do you accept?", a: "Bank transfer, card payment links, and cash on delivery within Lagos. Payment details are shared once you confirm your order on WhatsApp." },
      { q: "Do prices include VAT?", a: "All menu prices are inclusive of VAT. Delivery is billed separately based on your location." },
      { q: "Can I get a refund?", a: "If anything's wrong with your order, message us within 30 minutes of delivery and we'll re-cook or refund — no fuss." },
    ],
  },
  {
    title: "The Website",
    items: [
      { q: "Do I need an account to order?", a: "No account required. Your cart is saved on this device so you can come back to it anytime." },
      { q: "Is my information secure?", a: "We never store payment details on this site. All ordering happens through WhatsApp's encrypted chat." },
      { q: "Something's broken — how do I report it?", a: "Send us a quick message via the Contact page and we'll fix it fast." },
    ],
  },
];

function FaqPage() {
  return (
    <>
      <section className="container-px mx-auto max-w-7xl pt-40 pb-12">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Frequently Asked</span>
          <h1 className="mt-3 font-display text-5xl font-bold leading-[1.02] text-balance sm:text-6xl md:text-7xl">
            Questions, answered hot.
          </h1>
          <p className="mt-5 max-w-xl text-muted-foreground">
            Everything you need to know about ordering, delivery, payments and our kitchen. Still curious? Reach us anytime.
          </p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-4xl pb-24">
        <div className="space-y-12">
          {groups.map((group) => (
            <Reveal key={group.title}>
              <h2 className="font-display text-2xl font-bold text-accent">{group.title}</h2>
              <div className="mt-4 divide-y divide-border overflow-hidden rounded-3xl bg-card shadow-card">
                {group.items.map((item, i) => (
                  <FaqRow key={item.q} item={item} index={i} />
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-[2rem] bg-gradient-warm p-8 text-white shadow-glow sm:flex-row sm:p-10">
            <div>
              <h3 className="font-display text-2xl font-bold">Didn't find your answer?</h3>
              <p className="mt-1 text-white/85 text-sm">Our team replies on WhatsApp within minutes.</p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-primary shadow-soft transition hover:scale-[1.02]"
            >
              <MessageCircle className="h-4 w-4" /> Contact us
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function FaqRow({ item, index }: { item: FaqItem; index: number }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-primary/5"
        aria-expanded={open}
      >
        <span className="font-display text-lg font-semibold">{item.q}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} className="shrink-0 text-primary">
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
