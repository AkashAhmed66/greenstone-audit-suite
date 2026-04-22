import { Link } from "@tanstack/react-router";
import logoImage from "@/assets/logo.png";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const color = tone === "light" ? "text-cream" : "text-forest-deep";
  return (
    <Link to="/" className={`group inline-flex items-center gap-2.5 ${color}`}>
      <img
        src={logoImage}
        alt="NBM International logo"
        className="h-10 w-auto shrink-0"
      />
      <span className="flex flex-col leading-none">
        {/* <span className="font-display text-xl tracking-tight">NBM</span> */}
        {/* <span className="text-[10px] uppercase tracking-[0.22em] opacity-70">International</span> */}
      </span>
    </Link>
  );
}
