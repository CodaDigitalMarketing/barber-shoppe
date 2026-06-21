type Props = {
  className?: string;
  height?: number;
};

export function BarberPole({ className = "", height = 220 }: Props) {
  return (
    <div
      className={`relative inline-flex flex-col items-center ${className}`}
      style={{ height }}
      aria-hidden
    >
      <span className="block h-3 w-12 rounded-t-full bg-gradient-to-b from-brass-bright to-brass-deep shadow-[inset_0_-2px_0_rgba(0,0,0,0.25)]" />
      <span className="block h-2 w-14 rounded-sm bg-gradient-to-b from-brass to-brass-deep" />
      <span className="relative block w-8 flex-1 overflow-hidden rounded-sm border border-brass-deep/60 shadow-[inset_0_0_8px_rgba(0,0,0,0.45)]">
        <span className="pole-stripes" />
      </span>
      <span className="block h-2 w-14 rounded-sm bg-gradient-to-b from-brass to-brass-deep" />
      <span className="block h-3 w-12 rounded-b-full bg-gradient-to-b from-brass to-brass-deep shadow-[inset_0_2px_0_rgba(0,0,0,0.25)]" />
    </div>
  );
}
