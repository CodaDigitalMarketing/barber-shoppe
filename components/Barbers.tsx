import Image from "next/image";
import { BrassRule } from "./Ornament";

const BARBERS = [
  { name: "Henry" },
  { name: "Dana" },
  { name: "Jay" },
  { name: "Kovus" },
];

const SWATCHES = [
  { name: "Henry", color: "bg-mahogany" },
  { name: "Dana", color: "bg-[#d96b9d]" },
  { name: "Jay", color: "bg-pole-blue" },
  { name: "Kovus", color: "bg-[#3d8b4a]" },
];

export function Barbers() {
  return (
    <section
      id="barbers"
      className="bg-paper-soft relative border-t border-paper-line/70 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-sans text-[11px] uppercase tracking-widest-plus text-burgundy">
            Behind the Chairs
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-mahogany sm:text-5xl">
            The <span className="italic text-burgundy">Master Barbers</span>
          </h2>
          <div className="mx-auto mt-6 max-w-xs">
            <BrassRule />
          </div>
          <p className="mx-auto mt-6 max-w-2xl font-serif text-lg italic text-mahogany/75">
            Henry, Dana, Jay, and Kovus. Four skilled professional master barbers.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
          {BARBERS.map((b) => (
            <li key={b.name} className="group relative">
              <article className="relative flex h-full flex-col items-center rounded-sm border border-paper-line/70 bg-cream-soft px-6 py-8 text-center">
                <span className="text-brass/70" aria-hidden>
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    aria-hidden
                    className="block"
                  >
                    <path d="M12 2 L22 12 L12 22 L2 12 Z" fill="currentColor" />
                  </svg>
                </span>
                <h3 className="mt-5 font-display text-2xl font-medium tracking-wide text-mahogany sm:text-[1.75rem]">
                  {b.name}
                </h3>
                <p className="mt-3 font-sans text-[10px] uppercase tracking-widest-plus text-burgundy/85">
                  Master Barber
                </p>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-widest-plus text-burgundy">
              This Month at the Shop
            </p>
            <h3 className="mt-3 font-display text-3xl font-medium text-mahogany sm:text-4xl">
              The Barber&apos;s <span className="italic text-burgundy">Schedule</span>
            </h3>
            <div className="mt-5 max-w-xs">
              <BrassRule />
            </div>
            <p className="mt-6 font-serif text-lg leading-relaxed text-mahogany/85">
              Each barber&apos;s days for the month are listed on the schedule. Stop in
              any day from 7:30 to 6:00 and write your name on the list.
            </p>
            <ul className="mt-7 grid grid-cols-2 gap-3 font-sans text-[11px] uppercase tracking-widest-plus text-mahogany/70">
              {SWATCHES.map((s) => (
                <li key={s.name} className="flex items-center gap-3">
                  <span
                    className={`block h-3 w-6 rounded-sm ${s.color}`}
                    aria-hidden
                  />
                  <span className="text-mahogany/85">{s.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <figure className="relative">
            <div className="absolute -inset-3 rounded-sm border border-brass/35" aria-hidden />
            <div className="absolute -inset-1 rounded-sm border border-brass/65" aria-hidden />
            <div className="relative overflow-hidden rounded-sm bg-cream-deep shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]">
              <Image
                src="/photos/june-schedule.jpg"
                alt="Photograph of the monthly barber schedule, color-coded by barber: Henry in black, Dana in pink, Jay in blue, and Kovus in green."
                width={1600}
                height={1216}
                sizes="(min-width: 1024px) 620px, 92vw"
                className="block h-auto w-full"
              />
            </div>
            <figcaption className="mt-4 text-center font-sans text-[10px] uppercase tracking-widest-plus text-mahogany/55">
              Barber&apos;s schedule, as posted
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
