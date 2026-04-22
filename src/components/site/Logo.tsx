import { Link } from "@tanstack/react-router";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const color = tone === "light" ? "text-cream" : "text-forest-deep";
  return (
    <Link to="/" className={`group inline-flex items-center gap-2.5 ${color}`}>
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-forest text-cream shadow-soft">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 21c0-6 4-10 9-11-1 7-4 11-9 11Z" strokeLinejoin="round" />
          <path d="M12 21c0-5-3-9-8-10 1 6 3 10 8 10Z" strokeLinejoin="round" />
          <path d="M12 21V11" strokeLinecap="round" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl tracking-tight">NBM</span>
        <span className="text-[10px] uppercase tracking-[0.22em] opacity-70">International</span>
      </span>
    </Link>
  );
}
