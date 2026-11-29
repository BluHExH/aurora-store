"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { formatPrice, cn } from "@/lib/utils";
import { useCart } from "@/store/cart";
import { IconBag, IconStar } from "./Icons";

interface Props {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({ product, priority }: Props) {
  const { addItem } = useCart();

  return (
    <div className="group relative flex flex-col">
      <Link href={`/product/${product.slug}`} className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-zinc-900">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority={priority}
        />
        {product.badge && (
          <span
            className={cn(
              "absolute top-3 left-3 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-full",
              product.badge === "Sale"
                ? "bg-rose-500 text-white"
                : product.badge === "New"
                ? "bg-violet-500 text-white"
                : "bg-white text-black"
            )}
          >
            {product.badge}
          </span>
        )}
        <button
          onClick={(e) => {
            e.preventDefault();
            addItem(product);
          }}
          className="absolute bottom-3 right-3 p-2.5 rounded-full bg-white/90 text-black opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-white shadow-lg"
          aria-label="Add to cart"
        >
          <IconBag className="w-4 h-4" />
        </button>
      </Link>

      <div className="mt-3 flex flex-col gap-1">
        <div className="flex items-center gap-1.5">
          <IconStar className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-xs text-zinc-400">
            {product.rating} ({product.reviews})
          </span>
        </div>
        <Link href={`/product/${product.slug}`}>
          <h3 className="text-sm font-medium text-white group-hover:text-violet-300 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-white">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs text-zinc-500 line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
