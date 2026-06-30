import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 space-y-6 text-center max-w-lg mx-auto font-sans bg-cream-base">
      <span className="p-4 rounded-full bg-red-50 text-red-700">
        <svg className="h-10 w-10 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </span>
      <div className="space-y-2">
        <h2 className="font-serif text-2xl md:text-3xl font-black text-primary">
          Page Not Found
        </h2>
        <p className="text-sm text-on-surface-variant font-medium leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
      </div>
      <div className="flex gap-3 justify-center w-full">
        <Link
          to="/"
          className="px-5 py-2.5 bg-cream-low hover:bg-cream-high border border-outline-variant text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all"
        >
          Back to Home
        </Link>
        <Link
          to="/products/all"
          className="px-5 py-2.5 bg-primary hover:bg-primary-container text-white text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all"
        >
          Browse Products
        </Link>
      </div>
    </div>
  );
}