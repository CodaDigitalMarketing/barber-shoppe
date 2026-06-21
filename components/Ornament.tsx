type OrnamentProps = {
  className?: string;
  glyph?: string;
};

export function Ornament({ className = "", glyph = "❖" }: OrnamentProps) {
  return (
    <div
      className={`divider-diamond flex items-center gap-4 text-brass ${className}`}
      aria-hidden
    >
      <span className="font-display text-lg leading-none">{glyph}</span>
    </div>
  );
}

export function BrassRule({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden>
      <span className="hairline" />
      <span className="font-display text-base leading-none text-brass">❖</span>
      <span className="hairline" />
    </div>
  );
}
