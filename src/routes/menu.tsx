import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search } from "lucide-react";
import { allMenu, categories } from "@/lib/meals";
import { MealCard } from "@/components/MealCard";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Moyo's Kitchen" },
      { name: "description", content: "Browse the Moyo's Kitchen menu: rice dishes, soups, swallows, grills, snacks and drinks — all made fresh and served hot." },
      { property: "og:title", content: "The Menu — Moyo's Kitchen" },
      { property: "og:description", content: "Hot, fresh, and authentically Nigerian. Browse and order online." },
      { property: "og:url", content: "/menu" },
    ],
    links: [{ rel: "canonical", href: "/menu" }],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    return allMenu.filter((m) => {
      const inCat = category === "All" || m.category === category;
      const q = query.trim().toLowerCase();
      const inQ = !q || m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q);
      return inCat && inQ;
    });
  }, [category, query]);

  return (
    <>
      <section className="container-px mx-auto max-w-7xl pt-40 pb-12">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">The Menu</span>
          <h1 className="mt-3 font-display text-5xl font-bold leading-[1.02] text-balance sm:text-6xl md:text-7xl">
            Everything we cook, all in one place.
          </h1>
          <p className="mt-5 max-w-xl text-muted-foreground">
            Browse, search, and add your favorites to the order. We'll have it hot and ready.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the menu…"
              className="w-full rounded-full border border-border bg-card py-3.5 pl-11 pr-4 text-sm shadow-card outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="-mx-2 flex gap-2 overflow-x-auto px-2 pb-1 lg:overflow-visible">
            {categories.map((c) => {
              const active = c === category;
              return (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-primary text-primary-foreground shadow-soft"
                      : "bg-card text-foreground/70 hover:bg-primary/10 hover:text-primary"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-px mx-auto max-w-7xl pb-24">
        <AnimatePresence mode="popLayout">
          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="rounded-3xl bg-card p-16 text-center shadow-card"
            >
              <p className="font-display text-2xl">No dishes match your search.</p>
              <p className="mt-2 text-sm text-muted-foreground">Try a different keyword or category.</p>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {items.map((m, i) => (
                <MealCard key={m.name + i} meal={m} index={i} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </>
  );
}
