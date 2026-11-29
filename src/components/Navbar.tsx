"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useCart } from "@/store/cart";
import { cn } from "@/lib/utils";
import { IconBag, IconSearch, IconMenu, IconX, IconUser } from "./Icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-black/70 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="text-xl font-semibold tracking-tight text-white group-hover:text-violet-300 transition-colors">
              AURORA
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {[
              { href: "/shop", label: "Shop" },
              { href: "/shop?category=apparel", label: "Apparel" },
              { href: "/shop?category=footwear", label: "Footwear" },
              { href: "/shop?category=tech", label: "Tech" },
              { href: "/shop?category=home", label: "Home" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-white/80 hover:text-white transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-violet-400 after:transition-all hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <Link href="/shop" className="p-2 text-white/80 hover:text-white transition-colors hidden sm:block" aria-label="Search">
              <IconSearch />
            </Link>
            <Link href="/account" className="p-2 text-white/80 hover:text-white transition-colors hidden sm:block" aria-label="Account">
              <IconUser />
            </Link>
            <button onClick={openCart} className="relative p-2 text-white/80 hover:text-white transition-colors" aria-label="Cart">
              <IconBag />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-[10px] font-bold text-white rounded-full flex items-center justify-center">
                  {totalItems > 9 ? "9+" : totalItems}
                </span>
              )}
            </button>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 text-white md:hidden" aria-label="Menu">
              {mobileOpen ? <IconX /> : <IconMenu />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/10">
          <nav className="flex flex-col px-4 py-4 gap-1">
            {[
              { href: "/shop", label: "Shop All" },
              { href: "/shop?category=apparel", label: "Apparel" },
              { href: "/shop?category=footwear", label: "Footwear" },
              { href: "/shop?category=tech", label: "Tech" },
              { href: "/shop?category=home", label: "Home" },
              { href: "/shop?category=accessories", label: "Accessories" },
              { href: "/account", label: "My Account" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 text-white/90 hover:bg-white/5 rounded-lg font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
