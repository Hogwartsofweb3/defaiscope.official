import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function HomePage() {
  return (
    <main className="bg-ds-dots-dark min-h-screen text-[var(--ds-ink-light)]">
      {/* Top-left signature gold rule */}
      <div className="h-1.5 w-full bg-[var(--ds-purple-deep)]">
        <div className="h-full w-44 bg-[var(--ds-gold)]" />
      </div>

      <div className="mx-auto flex max-w-5xl flex-col px-6 py-16">
        {/* Brand Header */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-[var(--ds-lavender-muted)]/40 shadow-md">
              <Image
                src="/logo.png"
                alt="DEFAI Scope Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div>
              <div className="text-lg font-extrabold tracking-wide text-[var(--ds-ink-light)]">
                DEFAI
              </div>
              <div className="text-[11px] font-medium tracking-[0.32em] text-[var(--ds-lavender-muted)]">
                SCOPE
              </div>
            </div>
          </div>

          <span className="rounded-full bg-[var(--ds-gold)] px-4 py-1.5 text-xs font-bold tracking-wider text-[var(--ds-ink-dark)]">
            BRAND SYSTEM · PHASE 0
          </span>
        </header>

        {/* Headline */}
        <section className="mt-14">
          <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-[var(--ds-ink-light)] sm:text-5xl">
            Institutional Intelligence at the{" "}
            <span className="border-b-4 border-[var(--ds-gold)] pb-0.5 text-[var(--ds-gold)]">
              DeFi × AI
            </span>{" "}
            Intersection.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ds-lavender-muted)]">
            Official Royal Purple, Warm Cream, Soft Lavender, and Gold brand
            tokens and logo are live. Ready for your custom UI layout and Phase
            1 implementation.
          </p>
        </section>

        {/* Brand Surface Preview */}
        <section className="mt-10 grid gap-5 sm:grid-cols-3">
          <div className="ds-card-dark rounded-2xl p-6">
            <span className="inline-block rounded-full bg-[var(--ds-status-not-hit)] px-3 py-0.5 text-[11px] font-bold tracking-wider text-[var(--ds-ink-dark)]">
              ROYAL PURPLE
            </span>
            <h2 className="mt-4 text-lg font-bold text-[var(--ds-ink-light)]">
              Dark Editorial Canvas
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ds-lavender-muted)]">
              #24134B dot-grid canvas with #361F6E cards, lavender borders, and
              crisp institutional contrast.
            </p>
          </div>

          <div className="bg-ds-dots-cream ds-card-light rounded-2xl p-6">
            <span className="inline-block rounded-full border border-[var(--ds-ink-dark)] bg-[var(--ds-gold)] px-3 py-0.5 text-[11px] font-bold tracking-wider text-[var(--ds-ink-dark)]">
              WARM CREAM
            </span>
            <h2 className="mt-4 text-lg font-bold text-[var(--ds-ink-dark)]">
              Research &amp; Briefs
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ds-ink-dark-muted)]">
              #F5F0D8 canvas with #FBF8EC cards and bold deep-purple offset
              borders for high-readability reports.
            </p>
          </div>

          <div className="bg-ds-dots-lavender ds-card-light rounded-2xl p-6">
            <span className="inline-block rounded-full bg-[var(--ds-ink-dark)] px-3 py-0.5 text-[11px] font-bold tracking-wider text-[var(--ds-ink-light)]">
              SOFT LAVENDER
            </span>
            <h2 className="mt-4 text-lg font-bold text-[var(--ds-ink-dark)]">
              Narratives &amp; Cards
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ds-ink-dark-muted)]">
              #DED1F3 editorial surface paired with #24A159 positive metrics and
              #F2D874 highlight pills.
            </p>
          </div>
        </section>

        {/* Bottom Signature Gold Callout Banner */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[var(--ds-gold)] px-6 py-4 text-[var(--ds-ink-dark)]">
          <div className="flex items-center gap-2.5 text-sm font-bold">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>
              Official logo saved to /public/logo.png · Brand tokens active
            </span>
          </div>
          <a
            href="https://x.com/defaiscope"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-extrabold tracking-wide underline-offset-4 hover:underline"
          >
            @defaiscope <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </main>
  );
}
