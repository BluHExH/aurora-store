import Link from "next/link";
import Image from "next/image";
import { getFeaturedProducts, products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { IconChevronRight } from "@/components/Icons";

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80"
            alt="Hero"
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/60 via-zinc-950/40 to-zinc-950" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center pt-20">
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-violet-300 mb-4">
            New Season Collection
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tight text-white mb-6 leading-[1.1]">
            Quiet luxury,
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              intentional living
            </span>
          </h1>
          <p className="text-lg text-zinc-300 max-w-xl mx-auto mb-10">
            Discover curated essentials in apparel, tech, and home — designed for those who value quality over quantity.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/shop"
              className="px-8 py-3.5 bg-white text-black font-medium rounded-full hover:bg-zinc-100 transition-colors"
            >
              Shop Collection
            </Link>
            <Link
              href="/shop?category=apparel"
              className="px-8 py-3.5 border border-white/20 text-white font-medium rounded-full hover:bg-white/5 transition-colors"
            >
              Explore Apparel
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-white">Shop by Category</h2>
            <p className="text-zinc-400 mt-1">Find your next essential</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Apparel", slug: "apparel", img: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80" },
            { name: "Footwear", slug: "footwear", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80" },
            { name: "Tech", slug: "tech", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80" },
            { name: "Home", slug: "home", img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80" },
          ].map((cat) => (
            <Link
              key={cat.slug}
              href={`/shop?category=${cat.slug}`}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden"
            >
              <Image src={cat.img} alt={cat.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="25vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="text-lg font-medium text-white">{cat.name}</span>
                <IconChevronRight className="w-5 h-5 text-white/70 group-hover:text-white transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-white">Featured</h2>
            <p className="text-zinc-400 mt-1">Hand-picked favorites</p>
          </div>
          <Link href="/shop" className="text-sm text-violet-400 hover:text-violet-300 flex items-center gap-1">
            View all <IconChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 4} />
          ))}
        </div>
      </section>

      {/* Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative rounded-3xl overflow-hidden min-h-[320px] flex items-center">
          <Image
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&q=80"
            alt="Banner"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 via-zinc-950/60 to-transparent" />
          <div className="relative z-10 px-8 md:px-16 py-12 max-w-lg">
            <p className="text-sm font-medium tracking-widest uppercase text-violet-300 mb-3">Limited Drop</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
              Elevated essentials for every season
            </h2>
            <p className="text-zinc-300 mb-6">
              Explore our latest arrivals crafted with premium materials and timeless design.
            </p>
            <Link
              href="/shop"
              className="inline-flex px-6 py-3 bg-white text-black font-medium rounded-full hover:bg-zinc-100 transition-colors"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* All products preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16 pb-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-white">Latest Arrivals</h2>
            <p className="text-zinc-400 mt-1">Fresh additions to the collection</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.slice(0, 8).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="inline-flex px-8 py-3.5 border border-white/20 text-white font-medium rounded-full hover:bg-white/5 transition-colors"
          >
            View All Products
          </Link>
        </div>
      </section>
    </>
  );
}
