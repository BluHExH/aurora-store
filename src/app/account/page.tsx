"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { IconUser, IconBag, IconChevronRight } from "@/components/Icons";

const mockOrders = [
  {
    id: "ORD-28491",
    date: "Nov 22, 2026",
    status: "Delivered",
    total: 354,
    items: 2,
  },
  {
    id: "ORD-27103",
    date: "Oct 14, 2026",
    status: "Delivered",
    total: 189,
    items: 1,
  },
  {
    id: "ORD-25847",
    date: "Sep 3, 2026",
    status: "Delivered",
    total: 420,
    items: 1,
  },
];

export default function AccountPage() {
  const { totalItems, subtotal } = useCart();
  const [activeTab, setActiveTab] = useState<"overview" | "orders" | "settings">("overview");

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-10">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 flex items-center justify-center shrink-0">
            <span className="text-2xl font-bold text-white">A</span>
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-white">Alex Rivera</h1>
            <p className="text-zinc-400 mt-1">alex.rivera@email.com</p>
            <p className="text-sm text-zinc-500 mt-0.5">Member since September 2025</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-white/10 pb-px overflow-x-auto">
          {(
            [
              { id: "overview", label: "Overview" },
              { id: "orders", label: "Orders" },
              { id: "settings", label: "Settings" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-sm font-medium rounded-t-lg transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? "text-white border-b-2 border-violet-500"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === "overview" && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h2 className="text-lg font-medium text-white mb-4">Quick Stats</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Total Orders</span>
                  <span className="text-white font-semibold">{mockOrders.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Items in Cart</span>
                  <span className="text-white font-semibold">{totalItems}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Cart Value</span>
                  <span className="text-white font-semibold">{formatPrice(subtotal)}</span>
                </div>
              </div>
              {totalItems > 0 && (
                <Link
                  href="/checkout"
                  className="mt-6 flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-sm font-medium rounded-xl hover:opacity-90 transition-opacity"
                >
                  <IconBag className="w-4 h-4" />
                  Checkout Now
                </Link>
              )}
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h2 className="text-lg font-medium text-white mb-4">Recent Order</h2>
              {mockOrders[0] && (
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="text-white font-medium">{mockOrders[0].id}</p>
                      <p className="text-sm text-zinc-500">{mockOrders[0].date}</p>
                    </div>
                    <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-emerald-500/20 text-emerald-400">
                      {mockOrders[0].status}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">{mockOrders[0].items} items</span>
                    <span className="text-white font-medium">{formatPrice(mockOrders[0].total)}</span>
                  </div>
                  <button
                    onClick={() => setActiveTab("orders")}
                    className="mt-4 text-sm text-violet-400 hover:text-violet-300 flex items-center gap-1"
                  >
                    View all orders <IconChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            <div className="md:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6">
              <h2 className="text-lg font-medium text-white mb-4">Account Actions</h2>
              <div className="grid sm:grid-cols-3 gap-3">
                <Link
                  href="/shop"
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <span className="text-sm text-white">Continue Shopping</span>
                  <IconChevronRight className="w-4 h-4 text-zinc-500" />
                </Link>
                <button
                  onClick={() => setActiveTab("orders")}
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left"
                >
                  <span className="text-sm text-white">Order History</span>
                  <IconChevronRight className="w-4 h-4 text-zinc-500" />
                </button>
                <button
                  onClick={() => setActiveTab("settings")}
                  className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left"
                >
                  <span className="text-sm text-white">Account Settings</span>
                  <IconChevronRight className="w-4 h-4 text-zinc-500" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Orders */}
        {activeTab === "orders" && (
          <div className="space-y-4">
            {mockOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <p className="text-white font-medium">{order.id}</p>
                    <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-emerald-500/20 text-emerald-400">
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-500">
                    {order.date} · {order.items} item{order.items > 1 ? "s" : ""}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-white font-semibold">{formatPrice(order.total)}</span>
                  <button className="text-sm text-violet-400 hover:text-violet-300">View details</button>
                </div>
              </div>
            ))}
            {mockOrders.length === 0 && (
              <div className="text-center py-16">
                <IconBag className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
                <p className="text-zinc-400">No orders yet</p>
                <Link href="/shop" className="mt-4 inline-block text-violet-400 hover:text-violet-300">
                  Start shopping
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Settings */}
        {activeTab === "settings" && (
          <div className="max-w-lg space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-medium text-white">Profile</h2>
              <div>
                <label className="block text-sm text-zinc-400 mb-1.5">Full name</label>
                <input
                  type="text"
                  defaultValue="Alex Rivera"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500/50"
                />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1.5">Email</label>
                <input
                  type="email"
                  defaultValue="alex.rivera@email.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500/50"
                />
              </div>
              <button className="px-5 py-2.5 bg-white text-black text-sm font-medium rounded-full hover:bg-zinc-200 transition-colors">
                Save changes
              </button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-medium text-white">Shipping Address</h2>
              <div>
                <label className="block text-sm text-zinc-400 mb-1.5">Address</label>
                <input
                  type="text"
                  defaultValue="1428 Market Street, Apt 4B"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500/50"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-zinc-400 mb-1.5">City</label>
                  <input
                    type="text"
                    defaultValue="San Francisco"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500/50"
                  />
                </div>
                <div>
                  <label className="block text-sm text-zinc-400 mb-1.5">ZIP</label>
                  <input
                    type="text"
                    defaultValue="94102"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500/50"
                  />
                </div>
              </div>
              <button className="px-5 py-2.5 bg-white text-black text-sm font-medium rounded-full hover:bg-zinc-200 transition-colors">
                Update address
              </button>
            </div>

            <p className="text-xs text-zinc-500">
              This is a demo account. Changes are not saved permanently.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
