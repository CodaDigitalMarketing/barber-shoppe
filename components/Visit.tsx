import Image from "next/image";
import { BrassRule } from "./Ornament";

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function Visit() {
  return (
    <section id="visit" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-sans text-[11px] uppercase tracking-widest-plus text-burgundy">
            Plan Your Stop-In
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-mahogany sm:text-5xl">
            How It <span className="italic text-burgundy">Works</span>
          </h2>
          <div className="mx-auto mt-6 max-w-xs">
            <BrassRule />
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <article className="relative overflow-hidden rounded-sm border border-paper-line/80 bg-cream-soft p-8">
            <span className="absolute right-6 top-6 font-script text-3xl text-brass" aria-hidden>
              i.
            </span>
            <h3 className="font-sans text-[11px] uppercase tracking-widest-plus text-burgundy">
              Hours
            </h3>
            <p className="mt-3 font-display text-2xl font-medium text-mahogany">
              Open Every Day
            </p>
            <ul className="mt-6 divide-y divide-paper-line/70 font-serif text-lg text-mahogany/90">
              {DAYS.map((day) => (
                <li key={day} className="flex items-center justify-between py-2">
                  <span>{day}</span>
                  <span className="font-sans text-sm tabular-nums tracking-wide text-mahogany/80">
                    7:30 to 6:00
                  </span>
                </li>
              ))}
            </ul>
          </article>

          <article className="relative overflow-hidden rounded-sm border border-paper-line/80 bg-cream-soft p-8">
            <span className="absolute right-6 top-6 font-script text-3xl text-brass" aria-hidden>
              ii.
            </span>
            <h3 className="font-sans text-[11px] uppercase tracking-widest-plus text-burgundy">
              The Walk-In Way
            </h3>
            <p className="mt-3 font-display text-2xl font-medium text-mahogany">
              No Appointments
            </p>
            <ol className="mt-6 space-y-5 font-serif text-base text-mahogany/85">
              <li className="flex gap-4">
                <span className="font-display text-xl font-semibold text-burgundy">01</span>
                <span>Come in any day from 7:30 to 6:00.</span>
              </li>
              <li className="flex gap-4">
                <span className="font-display text-xl font-semibold text-burgundy">02</span>
                <span>Write your name on the list.</span>
              </li>
              <li className="flex gap-4">
                <span className="font-display text-xl font-semibold text-burgundy">03</span>
                <span>
                  Take a seat. The next available master barber will call you up.
                </span>
              </li>
              <li className="flex gap-4">
                <span className="font-display text-xl font-semibold text-burgundy">04</span>
                <span>The shop does not have a business phone line.</span>
              </li>
            </ol>
          </article>

          <article className="relative overflow-hidden rounded-sm border border-paper-line/80 bg-cream-soft p-8">
            <span className="absolute right-6 top-6 font-script text-3xl text-brass" aria-hidden>
              iii.
            </span>
            <h3 className="font-sans text-[11px] uppercase tracking-widest-plus text-burgundy">
              Find Us
            </h3>
            <p className="mt-3 font-display text-2xl font-medium text-mahogany">
              Juanita Village
            </p>
            <address className="mt-6 font-serif text-lg not-italic leading-relaxed text-mahogany/90">
              9730 NE 117th Lane
              <br />
              Kirkland, Washington 98034
            </address>
            <div className="mt-6 space-y-2 font-serif text-base text-mahogany/85">
              <p>
                <span className="small-caps text-[11px] text-burgundy">Payment</span>{" "}
                Cash, check, or PayPal.
              </p>
              <p>
                <span className="small-caps text-[11px] text-burgundy">Gifts</span>{" "}
                Gift certificates are available in the shop.
              </p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=9730+NE+117th+Ln+Kirkland+WA+98034"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-sm border border-mahogany/80 bg-mahogany px-5 py-2.5 font-sans text-[11px] uppercase tracking-widest-plus text-cream-soft transition hover:bg-burgundy"
            >
              Open in Maps
              <span aria-hidden>→</span>
            </a>
          </article>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <figure className="relative">
            <div className="absolute -inset-3 rounded-sm border border-brass/35" aria-hidden />
            <div className="absolute -inset-1 rounded-sm border border-brass/65" aria-hidden />
            <div className="relative overflow-hidden rounded-sm bg-cream-deep">
              <Image
                src="/photos/img-5616.gif"
                alt="Neighborhood map showing the shop's location at NE 117th Lane and 98th Ave NE in Juanita Village, with Juanita Beach Park to the southwest and I-405 Exit 20-B labelled to the east."
                width={1600}
                height={1520}
                sizes="(min-width: 1024px) 600px, 92vw"
                className="block h-auto w-full"
              />
            </div>
          </figure>

          <div>
            <p className="font-sans text-[11px] uppercase tracking-widest-plus text-burgundy">
              Getting Here
            </p>
            <h3 className="mt-3 font-display text-3xl font-medium text-mahogany sm:text-4xl">
              In <span className="italic text-burgundy">Juanita Village</span>
            </h3>
            <div className="mt-5 max-w-xs">
              <BrassRule />
            </div>
            <dl className="mt-8 grid grid-cols-1 gap-5 border-t border-paper-line/80 pt-6 font-sans text-[11px] uppercase tracking-widest-plus text-mahogany/70 sm:grid-cols-2">
              <div>
                <dt>Address</dt>
                <dd className="mt-1 font-display text-xl font-medium normal-case tracking-normal text-burgundy">
                  9730 NE 117th Lane
                </dd>
              </div>
              <div>
                <dt>City</dt>
                <dd className="mt-1 font-display text-xl font-medium normal-case tracking-normal text-burgundy">
                  Kirkland, WA 98034
                </dd>
              </div>
              <div>
                <dt>From I-405</dt>
                <dd className="mt-1 font-display text-xl font-medium normal-case tracking-normal text-burgundy">
                  Exit 20-B
                </dd>
              </div>
              <div>
                <dt>Nearest Landmark</dt>
                <dd className="mt-1 font-display text-xl font-medium normal-case tracking-normal text-burgundy">
                  Juanita Beach Park
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
