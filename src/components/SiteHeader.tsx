import Link from "next/link";
import { BRAND } from "@/lib/brand";

const links = [
  { href: "/", label: "Préparer ma visite" },
  { href: "/base", label: "Bibliothèque de politiques" },
  { href: "/scenarios", label: "Labs de clearance" },
  { href: "/rapport", label: "Rapport" },
];

export function SiteHeader({ page }: { page: string }) {
  return (
    <header className="sticky top-0 z-40">
      <div className="bg-navy text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2 text-[11px] text-white/55">
          <span>
            {BRAND.network} · {BRAND.city}
          </span>
          <span>Session sécurisée · Service membres {BRAND.support}</span>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-bright">
                {BRAND.org}
              </p>
              <p className="font-display text-xl leading-tight">
                {BRAND.product}
                <span className="ml-2 text-sm font-sans font-normal text-white/55">
                  {BRAND.productLine}
                </span>
              </p>
            </div>
            <nav className="flex flex-wrap gap-1 text-sm">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={
                    page === l.href
                      ? "rounded-full bg-white px-3.5 py-1.5 font-semibold text-navy"
                      : "rounded-full px-3.5 py-1.5 text-white/80 hover:bg-white/10"
                  }
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
