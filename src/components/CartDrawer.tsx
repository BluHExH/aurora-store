"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { IconX, IconBag, IconMinus, IconPlus } from "./Icons";

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal, totalItems } = useCart();

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm" onClick={closeCart} />
      <div className="fixed top-0 right-0 z-[70] h-full w-full max-w-md bg-zinc-950 border-l border-white/10 shadow-2xl flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <IconBag className="w-5 h-5" />
            Cart ({totalItems})
          </h2>
          <button onClick={closeCart} className="p-2 text-zinc-400 hover:text-white transition-colors">
            <IconX />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3">
              <IconBag className="w-12 h-12 text-zinc-600" />
              <p className="text-zinc-400">Your cart is empty</p>
              <button
                onClick={closeCart}
                className="mt-2 px-5 py-2.5 bg-white text-black text-sm font-medium rounded-full hover:bg-zinc-200 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`} className="flex gap-4">
                  <div className="relative w-20 h-24 rounded-xl overflow-hidden bg-zinc-900 shrink-0">
                    <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="80px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <h3 className="text-sm font-medium text-white line-clamp-1">{item.product.name}</h3>
                      <button
                        onClick={() => removeItem(item.product.id, item.selectedColor, item.selectedSize)}
                        className="text-zinc-500 hover:text-white shrink-0"
                      >
                        <IconX className="w-4 h-4" />
                      </button>
                    </div>
                    {(item.selectedColor || item.selectedSize) && (
                      <p className="text-xs text-zinc-500 mt-0.5">
                        {[item.selectedColor, item.selectedSize].filter(Boolean).join(" · ")}
                      </p>
                    )}
                    <p className="text-sm font-semibold text-white mt-1">{formatPrice(item.product.price)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.selectedColor, item.selectedSize)}
                        className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center text-white hover:bg-white/10"
                      >
                        <IconMinus className="w-3 h-3" />
                      </button>
                      <span className="text-sm text-white w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.selectedColor, item.selectedSize)}
                        className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center text-white hover:bg-white/10"
                      >
                        <IconPlus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-white/10 px-5 py-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Subtotal</span>
              <span className="font-semibold text-white">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-xs text-zinc-500">Shipping & taxes calculated at checkout</p>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full py-3.5 text-center bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-medium rounded-xl hover:opacity-90 transition-opacity"
            >
              Checkout
            </Link>
            <button onClick={closeCart} className="block w-full py-2.5 text-center text-sm text-zinc-400 hover:text-white transition-colors">
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
