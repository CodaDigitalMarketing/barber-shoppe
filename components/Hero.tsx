import Image from "next/image";
import { BarberPole } from "./BarberPole";
import { BrassRule } from "./Ornament";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-mahogany text-cream-soft"
    >
      <Image
        src="/photos/inside.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-60"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-mahogany/85 via-mahogany/70 to-ink/95"
        aria-hidden
      />
      <div className="hero-vignette absolute inset-0" aria-hidden />

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass to-transparent" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pt-20 pb-10 lg:grid-cols-[1fr_auto_1fr] lg:gap-20 lg:pt-28 lg:pb-12">
        <div className="lg:text-right">
          <p className="font-sans text-[11px] uppercase tracking-widest-plus text-brass-bright/95">
            9730 NE 117th Ln · Kirkland, WA
          </p>
          <p className="mt-3 font-script text-3xl text-brass-bright">Est. 1964</p>
        </div>

        <div className="hidden justify-center lg:flex">
          <BarberPole height={260} />
        </div>

        <div className="lg:text-left">
          <p className="font-sans text-[11px] uppercase tracking-widest-plus text-brass-bright/95">
            Open Daily · 7:30 to 6:00
          </p>
          <p className="mt-3 font-sans text-xs uppercase tracking-widest text-cream-soft/85">
            Walk-Ins Only
          </p>
        </div>
      </div>

      <div className="relative mx-auto -mt-6 max-w-7xl px-6 pb-24 text-center lg:-mt-10 lg:pb-32">
        <h1 className="font-display text-[clamp(3.25rem,9vw,7.75rem)] font-medium leading-[0.95] tracking-tight text-cream-soft drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
          The
          <span className="px-2 italic text-brass-bright">Barber</span>
          Shoppe
        </h1>

        <div className="mx-auto mt-8 max-w-md">
          <BrassRule />
        </div>

        <p className="mx-auto mt-8 max-w-2xl font-serif text-xl leading-relaxed text-cream-soft/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.4)] sm:text-2xl">
          <span className="small-caps font-semibold text-brass-bright">
            True Traditional
          </span>{" "}
          <span className="italic">gentlemen&apos;s barbershop.</span> Custom cherry-wood
          back bar, skilled professional master barbers, and an old-time nostalgic theme
          in Juanita Village.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 font-sans text-[11px] uppercase tracking-widest-plus text-cream-soft/85">
          <span className="rounded-sm border border-cream-soft/20 bg-ink/30 px-3 py-1.5 backdrop-blur-sm">
            Walk-Ins Only
          </span>
          <span className="rounded-sm border border-cream-soft/20 bg-ink/30 px-3 py-1.5 backdrop-blur-sm">
            Cash · Check · PayPal
          </span>
          <span className="rounded-sm border border-cream-soft/20 bg-ink/30 px-3 py-1.5 backdrop-blur-sm">
            Open 7 Days
          </span>
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6">
          <a
            href="#services"
            className="group inline-flex items-center gap-3 rounded-sm border border-brass bg-brass/95 px-7 py-3 font-sans text-xs uppercase tracking-widest-plus text-mahogany shadow-[0_1px_0_rgba(255,255,255,0.25)_inset] transition hover:bg-brass-bright"
          >
            View the Menu
            <span className="transition-transform group-hover:translate-x-1" aria-hidden>
              →
            </span>
          </a>
          <a
            href="#visit"
            className="inline-flex items-center gap-3 rounded-sm border border-cream-soft/45 bg-ink/20 px-7 py-3 font-sans text-xs uppercase tracking-widest-plus text-cream-soft backdrop-blur-sm transition hover:border-brass-bright hover:text-brass-bright"
          >
            Plan Your Visit
          </a>
        </div>

        <p className="mt-12 font-sans text-[10px] uppercase tracking-widest-plus text-cream-soft/55">
          Inside the shop · 9730 NE 117th Lane, Kirkland
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brass to-transparent" aria-hidden />
    </section>
  );
}
