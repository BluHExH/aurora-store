"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/data/products";
import { useCart } from "@/store/cart";
import { formatPrice, cn } from "@/lib/utils";
import ProductCard from "@/components/ProductCard";
import { IconStar, IconBag } from "@/components/Icons";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);
  const { addItem } = useCart();
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || "");
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || "");
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  if (!product) {
    notFound();
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="text-sm text-zinc-500 mb-8">
          <Link href="/" className="hover:text-white">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/shop" className="hover:text-white">Shop</Link>
          <span className="mx-2">/</span>
          <span className="text-white">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          <div className="space-y-4">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-zinc-900">
              <Image
                src={product.images[activeImg]}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={cn(
                      "relative w-20 h-24 rounded-xl overflow-hidden border-2 transition-colors",
                      activeImg === i ? "border-violet-500" : "border-transparent opacity-70 hover:opacity-100"
                    )}
                  >
                    <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:py-4">
            {product.badge && (
              <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-violet-500/20 text-violet-300 mb-4">
                {product.badge}
              </span>
            )}
            <h1 className="text-3xl md:text-4xl font-semibold text-white mb-3">{product.name}</h1>
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-1">
                <IconStar className="w-4 h-4 text-amber-400" />
                <span className="text-sm text-white">{product.rating}</span>
              </div>
              <span className="text-sm text-zinc-500">({product.reviews} reviews)</span>
            </div>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-2xl font-semibold text-white">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-lg text-zinc-500 line-through">{formatPrice(product.originalPrice)}</span>
              )}
            </div>

            <p className="text-zinc-400 leading-relaxed mb-8">{product.description}</p>

            {product.colors.length > 0 && (
              <div className="mb-6">
                <p className="text-sm font-medium text-white mb-3">
                  Color: <span className="text-zinc-400 font-normal">{selectedColor}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedColor(c)}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm border transition-colors",
                        selectedColor === c
                          ? "border-white bg-white text-black"
                          : "border-white/20 text-zinc-300 hover:border-white/40"
                      )}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-8">
                <p className="text-sm font-medium text-white mb-3">Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={cn(
                        "w-12 h-12 rounded-full text-sm border flex items-center justify-center transition-colors",
                        selectedSize === s
                          ? "border-white bg-white text-black"
                          : "border-white/20 text-zinc-300 hover:border-white/40"
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center border border-white/15 rounded-full">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-12 h-12 flex items-center justify-center text-white hover:bg-white/5 rounded-l-full"
                >
                  −
                </button>
                <span className="w-12 text-center text-white">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="w-12 h-12 flex items-center justify-center text-white hover:bg-white/5 rounded-r-full"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => addItem(product, qty, selectedColor, selectedSize)}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-medium rounded-full hover:opacity-90 transition-opacity"
              >
                <IconBag className="w-5 h-5" />
                Add to Cart
              </button>
            </div>

            <div className="border-t border-white/10 pt-6 space-y-3 text-sm text-zinc-400">
              <p>✓ Free shipping on orders over $150</p>
              <p>✓ 30-day easy returns</p>
              <p>✓ Secure checkout</p>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="text-2xl font-semibold text-white mb-8">You may also like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
