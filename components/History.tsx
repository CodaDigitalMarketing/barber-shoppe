import Image from "next/image";
import { BrassRule } from "./Ornament";

export function History() {
  return (
    <section id="history" className="bg-paper-soft relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-sans text-[11px] uppercase tracking-widest-plus text-burgundy">
            Chapter One
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-mahogany sm:text-5xl">
            Our Shop&apos;s <span className="italic text-burgundy">History</span>
          </h2>
          <div className="mx-auto mt-6 max-w-xs">
            <BrassRule />
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <article className="space-y-6 font-serif text-lg leading-relaxed text-mahogany/90 sm:text-xl">
            <p className="font-display text-2xl italic leading-snug text-burgundy sm:text-3xl">
              &ldquo;Bitz Barbershop had its original Grand Opening in June of 1964.&rdquo;
            </p>
            <p>
              The shop opened as Bitz Barbershop in June of 1964, in Juanita Village,
              Kirkland. It was renamed <span className="italic">The Barber Shoppe</span> in
              August of 2002.
            </p>
            <p>
              It is still owned by the founding family and operated only by skilled
              professional master barbers. There is a custom cherry-wood back bar,
              comfortable barber chairs, and an old-time nostalgic theme.
            </p>
            <dl className="grid grid-cols-2 gap-4 border-t border-paper-line/80 pt-6 font-sans text-[12px] uppercase tracking-widest-plus text-mahogany/70 sm:grid-cols-3">
              <div>
                <dt>Founded</dt>
                <dd className="mt-1 font-display text-2xl font-medium normal-case tracking-normal text-burgundy">
                  1964
                </dd>
              </div>
              <div>
                <dt>Renamed</dt>
                <dd className="mt-1 font-display text-2xl font-medium normal-case tracking-normal text-burgundy">
                  2002
                </dd>
              </div>
              <div>
                <dt>Ownership</dt>
                <dd className="mt-1 font-display text-2xl font-medium normal-case tracking-normal text-burgundy">
                  Family
                </dd>
              </div>
            </dl>
          </article>

          <aside className="relative">
            <div className="relative">
              <figure className="relative">
                <div className="absolute -inset-3 rounded-sm border border-brass/40" aria-hidden />
                <div className="absolute -inset-1 rounded-sm border border-brass/70" aria-hidden />
                <div className="relative overflow-hidden rounded-sm bg-cream-deep">
                  <Image
                    src="/photos/img-1877.jpg"
                    alt="Vintage newspaper photo of Bitz Barber Shop in Juanita, with the caption naming owner Bill Bitz alongside barbers Joe and Jim."
                    width={1600}
                    height={1400}
                    sizes="(min-width: 1024px) 480px, 90vw"
                    className="block h-auto w-full"
                  />
                </div>
                <figcaption className="mt-4 text-center font-sans text-[10px] uppercase tracking-widest-plus text-mahogany/60">
                  Bitz Barber Shop, as it ran in the paper
                </figcaption>
              </figure>

              <figure className="relative mt-10 ml-auto w-3/4 max-w-xs sm:-mt-16 sm:ml-12 lg:-mt-20 lg:ml-20">
                <div className="absolute -inset-3 rounded-sm border border-brass/40" aria-hidden />
                <div className="absolute -inset-1 rounded-sm border border-brass/70" aria-hidden />
                <div className="relative overflow-hidden rounded-sm bg-cream-deep shadow-[0_24px_50px_-25px_rgba(0,0,0,0.5)]">
                  <Image
                    src="/photos/img-ac74.jpg"
                    alt="'Now Open. Bitz Barber Shop. In Juanita Village, next to PX Sooper Market.' Original Grand-Opening advertisement."
                    width={1600}
                    height={2243}
                    sizes="(min-width: 1024px) 280px, 60vw"
                    className="block h-auto w-full"
                  />
                </div>
                <figcaption className="mt-4 text-center font-sans text-[10px] uppercase tracking-widest-plus text-mahogany/60">
                  The Grand-Opening notice
                </figcaption>
              </figure>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
