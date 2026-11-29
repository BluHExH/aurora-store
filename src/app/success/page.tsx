import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="pt-32 pb-20 flex flex-col items-center justify-center text-center px-4">
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center mb-6">
        <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h1 className="text-3xl md:text-4xl font-semibold text-white mb-3">Order confirmed</h1>
      <p className="text-zinc-400 max-w-md mb-8">
        Thank you for your purchase. A confirmation email has been sent. This is a demo store — no real order was placed.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/shop"
          className="px-8 py-3 bg-white text-black font-medium rounded-full hover:bg-zinc-100 transition-colors"
        >
          Continue Shopping
        </Link>
        <Link
          href="/"
          className="px-8 py-3 border border-white/20 text-white font-medium rounded-full hover:bg-white/5 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
