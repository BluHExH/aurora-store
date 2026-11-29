"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/store/cart";
import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const { items, subtotal, clearCart, totalItems } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    zip: "",
    country: "United States",
    card: "",
    expiry: "",
    cvc: "",
  });

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="text-2xl font-semibold text-white mb-4">Your cart is empty</h1>
        <Link href="/shop" className="text-violet-400 hover:text-violet-300">
          Continue shopping
        </Link>
      </div>
    );
  }

  const shipping = subtotal >= 150 ? 0 : 12;
  const total = subtotal + shipping;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    clearCart();
    router.push("/success");
  };

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold text-white mb-10">Checkout</h1>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3 space-y-8">
            <section>
              <h2 className="text-lg font-medium text-white mb-4">Contact</h2>
              <input
                required
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/50"
              />
            </section>

            <section>
              <h2 className="text-lg font-medium text-white mb-4">Shipping address</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  required
                  placeholder="First name"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/50"
                />
                <input
                  required
                  placeholder="Last name"
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/50"
                />
                <input
                  required
                  placeholder="Address"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="sm:col-span-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/50"
                />
                <input
                  required
                  placeholder="City"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/50"
                />
                <input
                  required
                  placeholder="ZIP / Postal"
                  value={form.zip}
                  onChange={(e) => setForm({ ...form, zip: e.target.value })}
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/50"
                />
              </div>
            </section>

            <section>
              <h2 className="text-lg font-medium text-white mb-4">Payment</h2>
              <p className="text-xs text-zinc-500 mb-3">Demo only — no real charges. Use any card details.</p>
              <div className="space-y-4">
                <input
                  required
                  placeholder="Card number"
                  value={form.card}
                  onChange={(e) => setForm({ ...form, card: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/50"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    required
                    placeholder="MM / YY"
                    value={form.expiry}
                    onChange={(e) => setForm({ ...form, expiry: e.target.value })}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/50"
                  />
                  <input
                    required
                    placeholder="CVC"
                    value={form.cvc}
                    onChange={(e) => setForm({ ...form, cvc: e.target.value })}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/50"
                  />
                </div>
              </div>
            </section>
          </div>

          <div className="lg:col-span-2">
            <div className="sticky top-28 bg-white/5 border border-white/10 rounded-2xl p-6">
              <h2 className="text-lg font-medium text-white mb-5">Order summary</h2>
              <ul className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <li key={`${item.product.id}-${item.selectedColor}`} className="flex gap-3">
                    <div className="relative w-16 h-20 rounded-lg overflow-hidden bg-zinc-900 shrink-0">
                      <Image src={item.product.images[0]} alt="" fill className="object-cover" sizes="64px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white line-clamp-1">{item.product.name}</p>
                      <p className="text-xs text-zinc-500">Qty {item.quantity}</p>
                      <p className="text-sm font-medium text-white mt-1">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="space-y-2 border-t border-white/10 pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Subtotal ({totalItems})</span>
                  <span className="text-white">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Shipping</span>
                  <span className="text-white">{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-base font-semibold pt-2">
                  <span className="text-white">Total</span>
                  <span className="text-white">{formatPrice(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-6 py-3.5 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-medium rounded-xl hover:opacity-90 transition-opacity disabled:opacity-60"
              >
                {loading ? "Processing..." : `Pay ${formatPrice(total)}`}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
