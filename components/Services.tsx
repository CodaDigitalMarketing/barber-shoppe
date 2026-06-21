import Image from "next/image";
import { BrassRule } from "./Ornament";

type Service = { name: string; price: number; note?: string };

const HAIR: Service[] = [
  { name: "Regular Taper / Fade", price: 50 },
  { name: "Partial Haircut", price: 45 },
  { name: "Long Scissor", price: 60 },
  { name: "Buzz", price: 40 },
  { name: "Head Shave", price: 80 },
];

const SHAVE: Service[] = [
  { name: "Straight Razor Shave", price: 80 },
  { name: "Long Beard & Shave", price: 70 },
  { name: "Short Beard & Shave", price: 65 },
  { name: "Partial Shave", price: 40 },
];

const TRIM: Service[] = [
  { name: "Long Beard Trim", price: 35 },
  { name: "Short Beard Trim", price: 30 },
  { name: "Shaving Lineup", price: 20 },
  { name: "Neck Shave", price: 20 },
  { name: "Scalp Massage", price: 15 },
];

function ServiceList({ title, items }: { title: string; items: Service[] }) {
  return (
    <div>
      <h3 className="font-sans text-[11px] uppercase tracking-widest-plus text-burgundy">
        {title}
      </h3>
      <ul className="mt-5 space-y-3.5">
        {items.map((s) => (
          <li key={s.name} className="flex items-baseline">
            <span className="font-display text-xl font-medium text-mahogany sm:text-[1.35rem]">
              {s.name}
            </span>
            <span className="leader" aria-hidden />
            <span className="font-display text-xl font-semibold tabular-nums text-burgundy sm:text-[1.35rem]">
              ${s.price}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-6 w-20" aria-hidden>
            <div className="relative h-20 w-20 mx-auto">
              <Image
                src="/photos/img-5604.jpg"
                alt=""
                fill
                sizes="80px"
                className="object-contain"
                style={{ mixBlendMode: "multiply" }}
              />
            </div>
          </div>
          <p className="font-sans text-[11px] uppercase tracking-widest-plus text-burgundy">
            The House Menu
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-mahogany sm:text-5xl">
            Our <span className="italic text-burgundy">Services</span>
          </h2>
          <div className="mx-auto mt-6 max-w-xs">
            <BrassRule />
          </div>
          <p className="mx-auto mt-6 max-w-xl font-serif text-lg italic text-mahogany/75">
            No appointments. Walk in, write your name on the list, take a seat. Cash,
            check, or PayPal.
          </p>
        </div>

        <div className="relative mt-16">
          <div
            className="pointer-events-none absolute -inset-4 rounded-sm border border-brass/40"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -inset-2 rounded-sm border border-brass/70"
            aria-hidden
          />
          <div className="relative grid grid-cols-1 gap-x-16 gap-y-14 bg-cream-soft/60 p-10 sm:p-14 md:grid-cols-2 lg:grid-cols-3">
            <ServiceList title="Cuts" items={HAIR} />
            <ServiceList title="Shaves" items={SHAVE} />
            <ServiceList title="Trims & Touch-Ups" items={TRIM} />
          </div>
        </div>

        <p className="mt-10 text-center font-sans text-[11px] uppercase tracking-widest-plus text-mahogany/55">
          Gift certificates available.
        </p>
      </div>
    </section>
  );
}
