import { motion } from "motion/react";
import { Plus } from "lucide-react";
import { useCart } from "@/lib/cart";

export interface Meal {
  name: string;
  description: string;
  price: number;
  image: string;
  tag?: string;
}

export function MealCard({ meal, index = 0 }: { meal: Meal; index?: number }) {
  const { addItem } = useCart();
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: (index % 6) * 0.06, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-card shadow-card transition-shadow hover:shadow-glow"
    >
      <div className="relative aspect-[5/4] overflow-hidden bg-muted">
        <img
          src={meal.image}
          alt={meal.name}
          loading="lazy"
          width={800}
          height={640}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {meal.tag && (
          <span className="absolute left-4 top-4 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
            {meal.tag}
          </span>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-semibold leading-tight">{meal.name}</h3>
          <span className="shrink-0 font-display text-lg font-bold text-primary">
            ₦{meal.price.toLocaleString()}
          </span>
        </div>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{meal.description}</p>
        <button
          onClick={() => addItem({ name: meal.name, price: meal.price, image: meal.image })}
          className="mt-5 inline-flex items-center justify-center gap-2 self-start rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition hover:bg-primary"
        >
          <Plus className="h-4 w-4" /> Add to order
        </button>
      </div>
    </motion.article>
  );
}
