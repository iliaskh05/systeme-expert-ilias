import { SiteHeader } from "@/components/SiteHeader";
import { BRAND } from "@/lib/brand";
import Link from "next/link";

export default function RapportPage() {
  return (
    <>
      <SiteHeader page="/rapport" />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <section className="fade-up shell overflow-hidden">
          <div className="bg-navy px-6 py-10 text-white md:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-bright">
              {BRAND.org} · operations brief
            </p>
            <h1 className="mt-2 font-display text-3xl leading-tight md:text-4xl">
              VisitClear specification pack
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-white/75 md:text-base">
              Full write-up: role, intake facts, IF…THEN policies, sparse-intake
              simulation, conflict lab, member guide, and engineering notes.
              Download HTML or print to PDF.
            </p>
            <p className="mt-4 text-sm text-white/60">
              Prepared by Ilias Kharbouch · {BRAND.city}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/rapport.html"
                download="apexcare-visitclear-ops-brief.html"
                className="inline-flex rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-navy"
              >
                Download HTML brief
              </a>
              <a
                href="/rapport.html"
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-full border border-white/35 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Open / print PDF
              </a>
              <Link
                href="https://github.com/iliaskh05/systeme-expert-ilias"
                target="_blank"
                className="inline-flex rounded-full border border-white/35 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Source & README
              </Link>
            </div>
          </div>

          <div className="grid gap-4 p-6 md:grid-cols-3 md:p-8">
            {[
              {
                t: "1. Clearance model",
                d: "Role, 4 signals, 3 policies, 2-fact chain, conflict resolution.",
              },
              {
                t: "2. Member guide",
                d: "How to run VisitClear, read the pathway, and use clearance labs.",
              },
              {
                t: "3. Engineering",
                d: "Forward chaining, Next.js routes, Supabase audit tables, Vercel.",
              },
            ].map((b) => (
              <article
                key={b.t}
                className="rounded-2xl border border-line bg-ice/70 p-4"
              >
                <h2 className="font-display text-lg text-navy">{b.t}</h2>
                <p className="mt-2 text-sm text-muted">{b.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="fade-up shell mt-8 p-6 md:p-8">
          <h2 className="font-display text-2xl text-navy">At a glance</h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted">
            <p>
              <strong className="text-ink">Product.</strong> {BRAND.product} is
              the pre-visit administrative clearance module for {BRAND.org} (
              {BRAND.network}).
            </p>
            <p>
              <strong className="text-ink">Signals.</strong>{" "}
              <code className="rounded bg-ice px-1">type_rdv</code>,{" "}
              <code className="rounded bg-ice px-1">nature_rdv</code>,{" "}
              <code className="rounded bg-ice px-1">documents_fournis</code>,{" "}
              <code className="rounded bg-ice px-1">confirmation_recue</code>.
            </p>
            <p>
              <strong className="text-ink">Policies.</strong> R1 confirmation
              hold · R2 new-patient registration gap · R3 front-desk intake
              (chains from R2).
            </p>
            <p>
              <strong className="text-ink">Labs.</strong> A = two facts only →
              R2 then R3. B = R1+R2 collision → R1 first by priority.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
