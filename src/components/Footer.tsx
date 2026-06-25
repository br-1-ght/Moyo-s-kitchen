import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter, Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="mt-24 bg-accent text-accent-foreground">
      <div className="container-px mx-auto max-w-7xl py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <img src={logo} alt="" className="h-10 w-10 object-contain brightness-0 invert" />
              <span className="font-display text-xl font-bold">Moyo's Kitchen</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-accent-foreground/70">
              Authentic Nigerian cuisine, crafted with love and served hot.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" aria-label="social" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-primary">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold">Explore</h4>
            <ul className="mt-4 space-y-2 text-sm text-accent-foreground/70">
              <li><Link to="/" className="hover:text-primary">Home</Link></li>
              <li><Link to="/menu" className="hover:text-primary">Menu</Link></li>
              <li><Link to="/about" className="hover:text-primary">About</Link></li>
              <li><Link to="/faq" className="hover:text-primary">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-accent-foreground/70">
              <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> 12 Akin Adesola St, Victoria Island, Lagos</li>
              <li className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> +234 800 MOYO KIT</li>
              <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> hello@moyoskitchen.com</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold">Hours</h4>
            <ul className="mt-4 space-y-2 text-sm text-accent-foreground/70">
              <li className="flex justify-between"><span>Mon – Fri</span><span>10am – 10pm</span></li>
              <li className="flex justify-between"><span>Saturday</span><span>11am – 11pm</span></li>
              <li className="flex justify-between"><span>Sunday</span><span>12pm – 9pm</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-accent-foreground/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Moyo's Kitchen. All rights reserved.</p>
          <p>Made with love in Lagos.</p>
        </div>
      </div>
    </footer>
  );
}
