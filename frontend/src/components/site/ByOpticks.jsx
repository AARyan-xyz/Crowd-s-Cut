import { BRAND } from "@/lib/content";

export default function ByOpticks({ className = "", size = "xs", asLink = true }) {
  const sizeClass =
    size === "sm"
      ? "text-sm"
      : size === "md"
        ? "text-base"
        : size === "lg"
          ? "text-lg"
          : "text-[10px]";
  return (
    <span
      data-testid="by-opticks"
      className={`inline-flex items-center gap-1.5 tracking-[0.25em] uppercase text-[#a1a4ab] ${sizeClass} ${className}`}
    >
      <span className="opacity-70">by</span>
      {asLink ? (
        <a
          href={BRAND.parentUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="opticks-link"
          className="text-[#d4af37] hover:text-[#c5a059] transition-colors gold-link"
        >
          OPTICKS
        </a>
      ) : (
        <span
          data-testid="opticks-text"
          className="text-[#d4af37]"
        >
          OPTICKS
        </span>
      )}
    </span>
  );
}
