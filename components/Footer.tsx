export function Footer() {
  return (
    <footer className="bg-wood relative border-t border-brass/30 text-cream-soft/85">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass to-transparent" aria-hidden />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-medium text-cream-soft">
            The Barber Shoppe
          </p>
          <p className="mt-2 font-script text-2xl text-brass-bright">Est. 1964</p>
          <p className="mt-4 font-serif text-base italic text-cream-soft/75">
            A true traditional gentlemen&apos;s barbershop in Juanita Village.
          </p>
        </div>

        <div>
          <p className="font-sans text-[11px] uppercase tracking-widest-plus text-brass-bright">
            Address
          </p>
          <address className="mt-3 font-serif text-base not-italic leading-relaxed">
            9730 NE 117th Lane
            <br />
            Kirkland, Washington 98034
          </address>
        </div>

        <div>
          <p className="font-sans text-[11px] uppercase tracking-widest-plus text-brass-bright">
            Hours
          </p>
          <p className="mt-3 font-serif text-base leading-relaxed">
            Sunday through Saturday
            <br />
            <span className="font-sans tabular-nums">7:30 a.m. to 6:00 p.m.</span>
          </p>
        </div>

        <div>
          <p className="font-sans text-[11px] uppercase tracking-widest-plus text-brass-bright">
            Good to Know
          </p>
          <ul className="mt-3 space-y-1.5 font-serif text-base">
            <li>Walk-ins only, no appointments</li>
            <li>Cash, check, or PayPal</li>
            <li>Gift certificates available</li>
            <li>No business phone line</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream-soft/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-center font-sans text-[11px] uppercase tracking-widest-plus text-cream-soft/55 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} The Barber Shoppe · Kirkland, WA
          </p>
          <p>
            Originally Bitz Barbershop · Family-owned since 1964
          </p>
        </div>
      </div>
    </footer>
  );
}
