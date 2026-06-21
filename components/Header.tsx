import Image from "next/image";

const NAV = [
  { label: "Services", href: "#services" },
  { label: "History", href: "#history" },
  { label: "Barbers", href: "#barbers" },
  { label: "Visit", href: "#visit" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-paper-line/70 bg-cream/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3 lg:py-4">
        <a
          href="#top"
          className="group flex items-center gap-4"
          aria-label="The Barber Shoppe, home"
        >
          <span className="relative block overflow-hidden rounded-sm bg-mahogany ring-1 ring-brass/40">
            <Image
              src="/photos/logo.jpg"
              alt="The Barber Shoppe, Est. 1964"
              width={2667}
              height={400}
              priority
              className="block h-9 w-auto"
            />
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-sans text-[10px] uppercase tracking-widest-plus text-burgundy/80">
              Kirkland, Washington
            </span>
            <span className="font-script text-base text-burgundy">
              Est. 1964
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8 font-sans text-[12px] uppercase tracking-widest-plus text-mahogany/85">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative inline-block py-1 transition hover:text-burgundy"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#visit"
          className="hidden items-center gap-2 rounded-sm border border-mahogany/80 bg-mahogany px-4 py-2 font-sans text-[11px] uppercase tracking-widest-plus text-cream-soft transition hover:bg-burgundy md:inline-flex"
        >
          Walk In
          <span aria-hidden>→</span>
        </a>
      </div>
    </header>
  );
}
