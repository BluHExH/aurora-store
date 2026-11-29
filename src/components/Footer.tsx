import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/5 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-xl font-semibold text-white">AURORA</span>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-xs">
              Curated premium lifestyle essentials. Designed for those who appreciate quiet luxury and intentional living.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Shop</h4>
            <ul className="space-y-2.5">
              {["All Products", "Apparel", "Footwear", "Tech", "Home"].map((item) => (
                <li key={item}>
                  <Link href="/shop" className="text-sm text-zinc-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-2.5">
              {["Contact", "Shipping", "Returns", "FAQ", "Size Guide"].map((item) => (
                <li key={item}>
                  <span className="text-sm text-zinc-400 cursor-default">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Newsletter</h4>
            <p className="text-sm text-zinc-400 mb-3">New drops & exclusive offers.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/50"
              />
              <button className="px-4 py-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">© 2026 Aurora Store. All rights reserved. Demo e-commerce store.</p>
          <div className="flex gap-6">
            <span className="text-xs text-zinc-500">Privacy</span>
            <span className="text-xs text-zinc-500">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
