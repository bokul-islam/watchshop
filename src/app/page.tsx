"use client";

import { useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Crown,
  Gem,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";

type Watch = {
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  dial: string;
  strap: string;
  accent: string;
};

const watches: Watch[] = [
  { name: "Datejust 41 Oystersteel", brand: "Rolex", price: 8250, oldPrice: 8950, rating: 4.9, reviews: 212, badge: "Iconic", dial: "#10261f", strap: "#8a8f98", accent: "#c9a86a" },
  { name: "Seamaster Diver 300M", brand: "Omega", price: 5400, rating: 4.8, reviews: 164, badge: "Best Seller", dial: "#0b2a4a", strap: "#3b4a5a", accent: "#7dd3fc" },
  { name: "Presage Cocktail Time", brand: "Seiko", price: 425, oldPrice: 495, rating: 4.7, reviews: 389, dial: "#e8e3d5", strap: "#5b3a29", accent: "#b45309" },
  { name: "PRX Powermatic 80", brand: "Tissot", price: 725, rating: 4.8, reviews: 276, badge: "Trending", dial: "#1e3a5f", strap: "#9aa3ad", accent: "#e5e7eb" },
  { name: "G-Shock GA-2100 Carbon", brand: "Casio", price: 99, oldPrice: 129, rating: 4.6, reviews: 512, dial: "#111827", strap: "#1f2937", accent: "#f97316" },
  { name: "Heritage Chronograph", brand: "Longines", price: 3100, rating: 4.9, reviews: 98, badge: "Limited", dial: "#f5efe0", strap: "#3f2d20", accent: "#92400e" },
];

function WatchFace({ watch, large = false }: { watch: Watch; large?: boolean }) {
  const size = large ? "h-72 w-72" : "h-44 w-44";
  return (
    <div className="relative mx-auto flex items-center justify-center py-4">
      <div
        className="absolute h-full w-14 rounded-full opacity-90"
        style={{ background: `linear-gradient(180deg, ${watch.strap}, #00000055, ${watch.strap})` }}
      />
      <div
        className={`relative ${size} rounded-full border-[10px] shadow-2xl`}
        style={{
          borderColor: watch.accent,
          background: `radial-gradient(circle at 35% 30%, ${watch.dial}dd, ${watch.dial} 65%)`,
        }}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="absolute left-1/2 top-1/2 h-2.5 w-1 rounded-full"
            style={{
              background: watch.accent,
              transform: `translate(-50%,-50%) rotate(${i * 30}deg) translateY(${large ? -118 : -70}px)`,
            }}
          />
        ))}
        <span
          className="absolute left-1/2 top-1/2 h-1.5 origin-left rounded-full"
          style={{
            width: large ? 74 : 44,
            background: watch.accent,
            transform: "translateY(-50%) rotate(-55deg)",
          }}
        />
        <span
          className="absolute left-1/2 top-1/2 h-1 origin-left rounded-full bg-white/90"
          style={{
            width: large ? 104 : 62,
            transform: "translateY(-50%) rotate(38deg)",
          }}
        />
        <span
          className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/70"
          style={{ background: watch.accent }}
        />
        <span
          className="absolute inset-x-0 text-center text-[10px] font-bold uppercase tracking-[0.3em]"
          style={{ top: large ? "27%" : "24%", color: watch.accent }}
        >
          {watch.brand}
        </span>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [cart, setCart] = useState(0);
  const [added, setAdded] = useState<string | null>(null);

  function addToCart(name: string) {
    setCart((c) => c + 1);
    setAdded(name);
    window.setTimeout(() => setAdded(null), 2200);
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-emerald-950/10 bg-[#faf7f1]/90 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#top" className="font-display text-2xl font-bold tracking-tight text-emerald-950">
            Watch<span className="text-amber-600">Shop</span>
          </a>
          <div className="hidden gap-8 text-sm font-medium text-emerald-950/70 md:flex">
            <a className="hover:text-emerald-950" href="#collection">Collection</a>
            <a className="hover:text-emerald-950" href="#why">Why Us</a>
            <a className="hover:text-emerald-950" href="#reviews">Reviews</a>
          </div>
          <button className="relative inline-flex items-center gap-2 rounded-full bg-emerald-950 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-900">
            <ShoppingBag size={17} /> Cart
            {cart > 0 && (
              <span className="absolute -right-1.5 -top-1.5 grid h-6 w-6 place-items-center rounded-full bg-amber-500 text-xs font-extrabold text-emerald-950">
                {cart}
              </span>
            )}
          </button>
        </nav>
        {added && (
          <p className="bg-emerald-950 py-2 text-center text-sm font-semibold text-amber-300">
            ✓ {added} added to your cart
          </p>
        )}
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-amber-600/30 bg-amber-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-700">
              <Crown size={14} /> Certified Authentic · Worldwide Shipping
            </p>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] text-emerald-950 md:text-7xl">
              Premium Watches for Every Moment
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-emerald-950/70">
              Discover timeless style and unmatched quality. Rolex, Omega, Seiko,
              Tissot, Casio and more — certified authentic, insured, and delivered
              to your door.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#collection"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-950 px-7 py-3.5 font-bold text-white shadow-xl transition hover:scale-105"
              >
                Shop the Collection <ArrowRight size={18} />
              </a>
              <a
                href="#why"
                className="rounded-full border border-emerald-950/20 px-7 py-3.5 font-bold text-emerald-950 transition hover:bg-emerald-950/5"
              >
                Why WatchShop
              </a>
            </div>
            <div className="mt-10 flex gap-10">
              {[
                ["120+", "Maisons"],
                ["25k+", "Happy Clients"],
                ["4.9★", "Avg. Rating"],
              ].map(([num, label]) => (
                <div key={label}>
                  <p className="font-display text-3xl font-bold text-emerald-950">{num}</p>
                  <p className="text-sm text-emerald-950/60">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="animate-floaty rounded-[2.5rem] border border-emerald-950/10 bg-gradient-to-br from-emerald-950 via-emerald-900 to-[#0a1f18] p-8 shadow-2xl">
            <WatchFace watch={watches[0]} large />
            <p className="mt-2 text-center font-display text-xl font-bold text-white">
              Rolex Datejust 41
            </p>
            <p className="text-center text-amber-300">
              $8,250 <span className="text-white/50 line-through">$8,950</span>
            </p>
          </div>
        </section>

        <section id="collection" className="mx-auto max-w-7xl px-5 py-14">
          <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-amber-700">
            Most Loved Watches
          </p>
          <h2 className="mt-3 text-center font-display text-4xl font-bold text-emerald-950 md:text-5xl">
            Best Sellers
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {watches.map((w) => (
              <article
                key={w.name}
                className="group rounded-[1.8rem] border border-emerald-950/10 bg-white p-6 shadow-sm transition hover:-translate-y-1.5 hover:shadow-2xl"
              >
                <div className="relative rounded-3xl bg-[#f3eee3]">
                  {w.badge && (
                    <span className="absolute left-4 top-4 z-10 rounded-full bg-amber-500 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-emerald-950">
                      {w.badge}
                    </span>
                  )}
                  <WatchFace watch={w} />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-widest text-amber-700">{w.brand}</p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-emerald-950">{w.name}</h3>
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-emerald-950/60">
                  <Star size={15} className="fill-amber-500 text-amber-500" />
                  {w.rating} ({w.reviews} reviews)
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-xl font-extrabold text-emerald-950">
                    ${w.price.toLocaleString()}
                    {w.oldPrice && (
                      <span className="ml-2 text-sm font-medium text-emerald-950/40 line-through">
                        ${w.oldPrice.toLocaleString()}
                      </span>
                    )}
                  </p>
                  <button
                    onClick={() => addToCart(w.name)}
                    className="rounded-full bg-emerald-950 px-5 py-2.5 text-sm font-bold text-white transition hover:scale-105 hover:bg-emerald-900"
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="why" className="mx-auto max-w-7xl px-5 py-14">
          <div className="grid gap-5 md:grid-cols-4">
            {[
              { icon: BadgeCheck, title: "Certified Authentic", desc: "Every watch verified by expert watchmakers before dispatch." },
              { icon: ShieldCheck, title: "Insured Delivery", desc: "Fully insured, tracked shipping to 90+ countries." },
              { icon: Truck, title: "Fast Dispatch", desc: "In-stock pieces ship within 24 hours, worldwide." },
              { icon: Gem, title: "5-Year Warranty", desc: "International warranty and lifetime servicing support." },
            ].map((f) => (
              <div key={f.title} className="rounded-3xl border border-emerald-950/10 bg-white p-7">
                <f.icon className="text-amber-600" size={30} />
                <h3 className="mt-4 font-display text-lg font-bold text-emerald-950">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-emerald-950/65">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="reviews" className="mx-auto max-w-7xl px-5 py-14">
          <div className="rounded-[2.5rem] bg-emerald-950 p-9 text-center md:p-14">
            <Sparkles className="mx-auto text-amber-400" size={30} />
            <blockquote className="mx-auto mt-5 max-w-2xl font-display text-2xl font-medium leading-relaxed text-white md:text-3xl">
              “The Datejust arrived in three days, papers and box perfect. This is
              now the only place I buy watches.”
            </blockquote>
            <p className="mt-5 text-amber-300">★★★★★ · Verified Buyer, Dubai</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-emerald-950/10 py-9 text-center text-sm text-emerald-950/55">
        © {new Date().getFullYear()} WatchShop — Premium Watches for Every Moment
      </footer>
    </div>
  );
}
