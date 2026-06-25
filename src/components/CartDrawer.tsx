import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { buildWhatsAppUrl, useCart } from "@/lib/cart";

export function CartDrawer() {
  const { items, count, total, isOpen, close, removeItem, updateQty, clear } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 240 }}
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col bg-background shadow-2xl"
            aria-label="Your cart"
          >
            <header className="flex items-center justify-between border-b border-border px-6 py-5">
              <div>
                <h2 className="font-display text-2xl font-bold">Your Order</h2>
                <p className="text-xs text-muted-foreground">{count} {count === 1 ? "item" : "items"}</p>
              </div>
              <button onClick={close} aria-label="Close cart" className="grid h-10 w-10 place-items-center rounded-full bg-card hover:bg-primary/10">
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="grid h-20 w-20 place-items-center rounded-full bg-primary/10 text-primary">
                    <ShoppingBag className="h-8 w-8" />
                  </div>
                  <p className="mt-5 font-display text-xl font-semibold">Your cart is empty</p>
                  <p className="mt-1 text-sm text-muted-foreground">Add a few hot dishes from the menu.</p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li key={item.name} className="flex gap-4 rounded-2xl bg-card p-3 shadow-card">
                      <img src={item.image} alt={item.name} className="h-20 w-20 shrink-0 rounded-xl object-cover" />
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display text-base font-semibold leading-tight">{item.name}</h3>
                          <button onClick={() => removeItem(item.name)} aria-label={`Remove ${item.name}`} className="text-muted-foreground hover:text-primary">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-primary">₦{(item.price * item.quantity).toLocaleString()}</p>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center gap-2 rounded-full bg-background p-1">
                            <button onClick={() => updateQty(item.name, item.quantity - 1)} aria-label="Decrease" className="grid h-7 w-7 place-items-center rounded-full hover:bg-primary/10">
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[1.5rem] text-center text-sm font-semibold">{item.quantity}</span>
                            <button onClick={() => updateQty(item.name, item.quantity + 1)} aria-label="Increase" className="grid h-7 w-7 place-items-center rounded-full hover:bg-primary/10">
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-xs text-muted-foreground">₦{item.price.toLocaleString()} each</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <footer className="border-t border-border bg-card/60 px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-muted-foreground">Subtotal</span>
                  <span className="font-display text-2xl font-bold">₦{total.toLocaleString()}</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">Delivery & taxes confirmed on WhatsApp.</p>
                <a
                  href={buildWhatsAppUrl(items, total)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground shadow-glow transition hover:scale-[1.01]"
                >
                  Order on WhatsApp
                </a>
                <button onClick={clear} className="mt-2 w-full rounded-full px-6 py-2.5 text-xs font-medium text-muted-foreground hover:text-primary">
                  Clear cart
                </button>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
