import Image from "next/image";
import { BrassRule } from "./Ornament";

const PHOTOS = [
  {
    src: "/photos/img-4933.jpg",
    width: 1600,
    height: 1404,
    caption: "Juanita Beach entrance",
    alt: "Vintage photograph of a wooden 'Juanita Beach' entrance sign with early-model automobiles parked along a dirt road.",
  },
  {
    src: "/photos/img-8085.jpg",
    width: 1600,
    height: 1136,
    caption: "Juanita Beach",
    alt: "Black-and-white photograph of vintage automobiles parked at Juanita Beach with a long lakeside building in the background.",
  },
  {
    src: "/photos/img-38b6.jpg",
    width: 1600,
    height: 1264,
    caption: "Juanita Beach bath house",
    alt: "Historic photograph of the Juanita Beach bath house with swimmers wading at the shoreline.",
  },
];

export function HeritageStrip() {
  return (
    <section className="bg-wood relative overflow-hidden border-y border-brass/25 py-24 text-cream-soft lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brass to-transparent" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-sans text-[11px] uppercase tracking-widest-plus text-brass-bright">
            The Neighborhood
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-cream-soft sm:text-5xl">
            Juanita <span className="italic text-brass-bright">Village</span>
          </h2>
          <div className="mx-auto mt-6 max-w-xs">
            <BrassRule />
          </div>
          <p className="mx-auto mt-8 max-w-xl font-serif text-lg italic text-cream-soft/80 sm:text-xl">
            The shop is in Juanita Village, Kirkland. A few historical photographs of
            the neighborhood, from the Eastside Heritage Center.
          </p>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {PHOTOS.map((p, i) => (
            <li
              key={p.src}
              className={
                i === 1
                  ? "md:translate-y-6"
                  : i === 2
                    ? "md:translate-y-2"
                    : ""
              }
            >
              <figure className="relative">
                <div className="absolute -inset-2 rounded-sm border border-brass/30" aria-hidden />
                <div className="absolute -inset-0.5 rounded-sm border border-brass/55" aria-hidden />
                <div className="relative overflow-hidden rounded-sm bg-ink/60 shadow-[0_20px_45px_-25px_rgba(0,0,0,0.7)]">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    sizes="(min-width: 768px) 33vw, 90vw"
                    className="block h-auto w-full"
                  />
                </div>
                <figcaption className="mt-4 text-center font-sans text-[10px] uppercase tracking-widest-plus text-cream-soft/65">
                  {p.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <p className="mt-14 text-center font-sans text-[10px] uppercase tracking-widest-plus text-cream-soft/45">
          From the Collections of Eastside Heritage Center
        </p>
      </div>
    </section>
  );
}
