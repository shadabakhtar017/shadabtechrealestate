export default function SectionHeader({
  eyebrow,
  titlePrefix,
  titleAccent,
  titleSuffix = '',
  subtitle,
  dark = false,
  className = '',
}) {
  return (
    <div className={className}>
      <div className="mb-5 flex items-center gap-3">
        <span className="font-mono text-xs tracking-[0.18em] text-[#9A7B4F] uppercase">
          {eyebrow}
        </span>
        <span
          className={`h-px w-12 ${
            dark ? 'bg-[#F6F4EF]/20' : 'bg-[#121210]/15'
          }`}
        />
      </div>
      <h2
        className={`font-display text-[clamp(2.35rem,4.8vw,4.5rem)] leading-[0.98] tracking-[-0.03em] ${
          dark ? 'text-[#F6F4EF]' : 'text-[#121210]'
        }`}
      >
        {titlePrefix}{' '}
        {titleAccent && (
          <em className="italic text-[#9A7B4F]">{titleAccent}</em>
        )}
        {titleSuffix ? ` ${titleSuffix}` : ''}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-xl text-base leading-relaxed ${
            dark ? 'text-[#F6F4EF]/70' : 'text-[#5E5B53]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
