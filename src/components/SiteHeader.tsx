import Link from "next/link";

const links = [
  { href: "/", label: "Vérifier mon dossier" },
  { href: "/base", label: "Base de connaissances" },
  { href: "/scenarios", label: "Simulation" },
  { href: "/rapport", label: "Rapport" },
];

export function SiteHeader({ page }: { page: string }) {
  return (
    <header className="sticky top-0 z-40">
      <div className="border-b border-white/10 bg-teal-deep/95 text-white backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3.5">
          <div className="animate-rise">
            <p className="font-display text-lg font-semibold tracking-tight">
              Clinique Nord Santé
            </p>
            <p className="text-xs text-white/70">
              Système expert administratif — Ilias Kharbouch
            </p>
          </div>
          <nav className="flex flex-wrap gap-1 text-sm">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={
                  page === l.href
                    ? "rounded-lg bg-white px-3 py-1.5 font-semibold text-teal"
                    : "rounded-lg px-3 py-1.5 text-white/85 hover:bg-white/10"
                }
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="border-b border-amber-brand/25 bg-[#fff4ec] px-4 py-2 text-center text-xs text-[#7a3a14]">
        Outil administratif d&apos;une clinique fictive — aucun avis médical,
        aucune information inventée.
      </div>
    </header>
  );
}
