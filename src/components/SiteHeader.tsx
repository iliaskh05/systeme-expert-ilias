import Link from "next/link";

const links = [
  { href: "/", label: "Vérifier mon dossier" },
  { href: "/base", label: "Base de connaissances" },
  { href: "/scenarios", label: "Simulation" },
  { href: "/rapport", label: "Rapport" },
];

export function SiteHeader({ page }: { page: string }) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div>
          <p className="text-sm font-semibold text-slate-900">
            Clinique Nord Santé
          </p>
          <p className="text-xs text-slate-500">
            Système expert — projet Ilias Kharbouch
          </p>
        </div>
        <nav className="flex flex-wrap gap-1 text-sm">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={
                page === l.href
                  ? "rounded bg-slate-800 px-3 py-1.5 text-white"
                  : "rounded px-3 py-1.5 text-slate-700 hover:bg-slate-100"
              }
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs text-amber-900">
        Outil administratif d&apos;une clinique fictive — aucun avis médical.
      </div>
    </header>
  );
}
