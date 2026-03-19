"use client";

import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

/* ───────────────────────────────────────────────────────────────────────────
   MENU DATA — 13 burger products, best seller first
   ─────────────────────────────────────────────────────────────────────────── */

interface MenuItem {
  id: number;
  name: string;
  price: number;
  desc: string;
  img: string;
  badge?: string;
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "CLASSIC MEGA BEEF",
    price: 199,
    desc: "300g pure beef patty, melted cheddar, lettuce, tomato, KeDe's special sauce on a toasted sesame bun",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop",
    badge: "⭐ #1 BEST SELLER",
  },
  {
    id: 2,
    name: "DOUBLE CHEESE MEGA",
    price: 249,
    desc: "Two 150g beef patties stacked with double American cheese, pickles, caramelized onions",
    img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&h=400&fit=crop",
    badge: "🔥 MVP",
  },
  {
    id: 3,
    name: "TRIPLE PATTY MONSTER",
    price: 329,
    desc: "Three juicy beef patties, crispy bacon, cheese overload, special Monster sauce — our biggest!",
    img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&h=400&fit=crop",
    badge: "🏆 CROWD FAVORITE",
  },
  {
    id: 4,
    name: "BACON CHEESEBURGER MEGA",
    price: 279,
    desc: "300g beef patty, thick-cut crispy bacon, aged cheddar, smoky BBQ drizzle, lettuce",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&h=400&fit=crop",
  },
  {
    id: 5,
    name: "SPICY CHICKEN MEGA",
    price: 229,
    desc: "Crispy 300g chicken fillet, spicy mayo, fresh jalapeños, crunchy coleslaw",
    img: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&h=400&fit=crop",
  },
  {
    id: 6,
    name: "BBQ MEGA BURGER",
    price: 259,
    desc: "Smoky BBQ-glazed 300g patty, crispy onion rings, pepper jack cheese, tangy slaw",
    img: "https://images.unsplash.com/photo-1596956470007-2bf6095e7e16?w=600&h=400&fit=crop",
  },
  {
    id: 7,
    name: "MEGA BEEF & MUSHROOM",
    price: 269,
    desc: "Grilled 300g beef, sautéed button mushrooms, garlic aioli, melted Swiss cheese",
    img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&h=400&fit=crop",
  },
  {
    id: 8,
    name: "MEGA EGG BURGER",
    price: 209,
    desc: "300g beef patty topped with a sunny-side-up egg, cheese, garlic mayo, arugula",
    img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600&h=400&fit=crop",
  },
  {
    id: 9,
    name: "MEGA TERIYAKI BURGER",
    price: 239,
    desc: "Japanese-inspired teriyaki-glazed beef patty, grilled pineapple, wasabi mayo, nori",
    img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&h=400&fit=crop",
  },
  {
    id: 10,
    name: "HALAL MEGA BEEF",
    price: 219,
    desc: "Certified halal 300g beef patty, fresh vegetables, secret KeDe's sauce, halal bun",
    img: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=600&h=400&fit=crop",
  },
  {
    id: 11,
    name: "MEGA HAWAIIAN BURGER",
    price: 259,
    desc: "Grilled beef with caramelized pineapple ring, Canadian bacon, teriyaki glaze",
    img: "https://images.unsplash.com/photo-1582196016295-f8c8bd4b3a99?w=600&h=400&fit=crop",
  },
  {
    id: 12,
    name: "MEGA VEGGIE BURGER",
    price: 189,
    desc: "Plant-based patty, avocado, roasted peppers, vegan cheese, herb aioli, whole wheat bun",
    img: "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=600&h=400&fit=crop",
  },
  {
    id: 13,
    name: "KIDS MINI MEGA",
    price: 149,
    desc: "Mini beef patty with cheese, ketchup, and a soft bun — perfect for little ones!",
    img: "https://images.unsplash.com/photo-1549611016-3a70d82b5040?w=600&h=400&fit=crop",
  },
];

/* ─── Home preview items (top 3 burgers for hero section cards) ─── */
const homePreview = menuItems.slice(0, 3);

export default function Home() {
  return (
    <main className="min-h-screen bg-[#1a0a0a]">
      {/* ─── Navbar ─── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-red-950/80 backdrop-blur-xl border-b border-red-800/40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 overflow-hidden rounded-xl shadow-lg shadow-red-500/20">
              <img
                src="/logo.png"
                alt="KeDe's Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="leading-tight">
              <span className="text-xl font-black tracking-tight text-yellow-400 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                KeDe&apos;s
              </span>
              <span className="block text-[10px] font-black tracking-[0.2em] text-red-400 -mt-0.5">
                MEGA BURGER
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-yellow-200/70">
            <a href="#hero" className="hover:text-yellow-400 transition-colors">
              Home
            </a>
            <a href="#menu" className="hover:text-yellow-400 transition-colors">
              Full Menu
            </a>
            <a
              href="#franchise"
              className="hover:text-yellow-400 transition-colors"
            >
              Franchise
            </a>
            <a
              href="#careers"
              className="hover:text-yellow-400 transition-colors"
            >
              Careers
            </a>
          </div>

          <button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all hover:shadow-lg hover:shadow-red-500/30 active:scale-95 border border-red-500/30">
            Order Now
          </button>
        </div>
      </nav>

      {/* ─── Hero Section with Container Scroll Animation ─── */}
      <section id="hero">
        <div className="flex flex-col overflow-hidden">
          <ContainerScroll
            titleComponent={
              <>
                <div className="inline-flex items-center gap-2 bg-red-700/60 backdrop-blur-sm px-5 py-1.5 rounded-full border border-red-500/30 mb-6">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                  <span className="text-xs font-bold tracking-[0.25em] text-yellow-300 uppercase">
                    Proudly Filipino • Est. 2023
                  </span>
                </div>
                <h1 className="mega-title text-4xl md:text-5xl font-black text-white mb-2">
                  The Biggest Burgers in the
                </h1>
                <h1 className="mega-title text-5xl md:text-[6rem] font-black leading-none bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 bg-clip-text text-transparent drop-shadow-lg">
                  Philippines
                </h1>
                <p className="mt-4 inline-block bg-yellow-400 text-black px-6 py-2 rounded-full text-sm md:text-base font-black tracking-wide">
                  Mega Sarap Mega Sulit 🍔
                </p>
                <p className="mt-4 text-base text-yellow-100/60 max-w-2xl mx-auto">
                  Juicy 300g patties • Fresh ingredients daily • Now
                  franchising across Luzon, Visayas &amp; Mindanao
                </p>
              </>
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero-burger.png"
              alt="KeDe's Mega Burger hero showcase — juicy double cheeseburger"
              className="mx-auto rounded-2xl object-cover h-full w-full object-center"
              draggable={false}
            />
          </ContainerScroll>
        </div>
      </section>

      {/* ─── Home Preview — Top 3 Burgers ─── */}
      <section className="py-20 px-6 bg-gradient-to-b from-[#1a0a0a] via-red-950/30 to-[#1a0a0a]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block px-5 py-1.5 rounded-full bg-yellow-400/10 text-yellow-400 text-xs font-black tracking-[0.2em] uppercase border border-yellow-500/20 mb-4">
              ⭐ Top Picks
            </span>
            <h2 className="mega-title text-4xl md:text-5xl font-black text-white">
              Mega Flavor, <span className="text-yellow-400">Mega Size</span>
            </h2>
            <p className="text-red-300/50 mt-3 max-w-lg mx-auto">
              Hand-crafted burgers using only the freshest local ingredients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {homePreview.map((item) => (
              <div
                key={item.id}
                className="group relative bg-gradient-to-b from-red-950/50 to-red-950/20 rounded-3xl overflow-hidden border border-red-800/20 hover:border-yellow-500/40 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-red-600/15"
              >
                {item.badge && (
                  <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-yellow-400 text-black text-xs font-black rounded-full shadow-lg">
                    {item.badge}
                  </div>
                )}
                <div className="overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-lg text-white">
                      {item.name}
                    </h3>
                    <span className="text-2xl font-black text-yellow-400">
                      ₱{item.price}
                    </span>
                  </div>
                  <p className="text-sm text-red-200/40 line-clamp-2">
                    {item.desc}
                  </p>
                  <button className="mt-5 w-full py-3 rounded-xl bg-red-700/30 border border-red-600/30 text-sm font-bold text-white hover:bg-yellow-400 hover:text-black hover:border-yellow-400 transition-all duration-300 active:scale-95">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Full Menu — 13 Burger Products ─── */}
      <section id="menu" className="py-24 px-6 bg-[#120808]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-5 py-1.5 rounded-full bg-red-600/20 text-red-400 text-xs font-black tracking-[0.2em] uppercase border border-red-500/20 mb-4">
              🍔 Full Menu • 13 Mega Burgers
            </span>
            <h2 className="mega-title text-4xl md:text-6xl font-black text-white">
              OUR <span className="text-yellow-400">MEGA</span> MENU
            </h2>
            <p className="text-red-300/40 mt-3 max-w-lg mx-auto">
              All prices in Philippine Pesos (₱) • Delivery via Grab /
              FoodPanda ready
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {menuItems.map((item, index) => (
              <div
                key={item.id}
                className={`group relative bg-gradient-to-b from-red-950/40 to-black/60 rounded-2xl overflow-hidden border transition-all duration-500 hover:-translate-y-2 hover:shadow-xl ${
                  index === 0
                    ? "border-yellow-500/50 ring-2 ring-yellow-400/20 hover:shadow-yellow-500/15 sm:col-span-2 lg:col-span-2"
                    : "border-red-900/20 hover:border-yellow-500/30 hover:shadow-red-500/10"
                }`}
              >
                {item.badge && (
                  <div
                    className={`absolute top-3 left-3 z-10 px-3 py-1 text-xs font-black rounded-full shadow-lg ${
                      index === 0
                        ? "bg-yellow-400 text-black"
                        : "bg-red-600 text-white"
                    }`}
                  >
                    {item.badge}
                  </div>
                )}
                <div className="overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.img}
                    alt={item.name}
                    className={`w-full object-cover group-hover:scale-105 transition-transform duration-700 ${
                      index === 0 ? "h-72" : "h-48"
                    }`}
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h3
                      className={`font-bold text-white ${
                        index === 0 ? "text-xl" : "text-sm"
                      }`}
                    >
                      {item.name}
                    </h3>
                    <span
                      className={`font-black text-yellow-400 whitespace-nowrap ${
                        index === 0 ? "text-3xl" : "text-xl"
                      }`}
                    >
                      ₱{item.price}
                    </span>
                  </div>
                  <p
                    className={`text-red-200/35 line-clamp-2 ${
                      index === 0 ? "text-sm" : "text-xs"
                    }`}
                  >
                    {item.desc}
                  </p>
                  <button className="mt-4 w-full py-2.5 rounded-lg bg-red-800/30 border border-red-700/30 text-xs font-bold text-white hover:bg-yellow-400 hover:text-black hover:border-yellow-400 transition-all duration-300 active:scale-95">
                    ADD TO CART
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA / Franchise Section ─── */}
      <section
        id="franchise"
        className="py-24 px-6 bg-gradient-to-b from-[#120808] via-red-950/20 to-[#1a0a0a]"
      >
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-5 py-1.5 rounded-full bg-yellow-400/10 text-yellow-400 text-xs font-black tracking-[0.2em] uppercase border border-yellow-500/20 mb-6">
            Franchise Opportunity 2026
          </span>
          <h2 className="mega-title text-4xl md:text-5xl font-black text-white mb-6">
            Ready to Start Your Own{" "}
            <span className="text-yellow-400">KeDe&apos;s</span>?
          </h2>
          <p className="text-red-200/40 text-lg mb-10 max-w-xl mx-auto">
            Join our growing franchise network across the Philippines. Full
            turnkey package starting at ₱1.48M with 11-14 month ROI.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-10">
            {[
              { value: "14", label: "MONTHS ROI" },
              { value: "97%", label: "RENEWAL" },
              { value: "₱8.2M", label: "YR 2 REVENUE" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-red-950/40 border border-red-800/20 rounded-2xl p-5"
              >
                <span className="block text-3xl md:text-4xl font-black text-yellow-400">
                  {stat.value}
                </span>
                <span className="text-[10px] font-bold tracking-wider text-red-300/40">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-lg hover:shadow-xl hover:shadow-red-500/25 transition-all active:scale-95 border border-red-500/30">
              Start Your Franchise →
            </button>
            <button className="px-8 py-4 rounded-full bg-yellow-400 text-black font-bold text-lg hover:bg-yellow-300 hover:shadow-xl hover:shadow-yellow-400/20 transition-all active:scale-95">
              View Full Menu
            </button>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="py-12 border-t border-red-900/30 bg-[#0d0505]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 overflow-hidden rounded-lg">
              <img
                src="/logo.png"
                alt="KeDe's"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="text-sm font-black text-yellow-400">
                KeDe&apos;s Mega Burger
              </span>
              <span className="block text-[10px] text-red-400/40">
                © 2026 Philippines. All rights reserved.
              </span>
            </div>
          </div>
          <p className="text-xs font-bold text-yellow-400/40 bg-yellow-400/5 px-4 py-1.5 rounded-full">
            Mega Sarap Mega Sulit 🍔
          </p>
          <div className="flex gap-6 text-red-300/30 text-sm">
            <a href="#" className="hover:text-yellow-400 transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-yellow-400 transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-yellow-400 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
