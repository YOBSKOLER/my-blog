export default function BrandMark() {
  return (
    <span className="brand-lockup" aria-label="Le Carnet">
      <svg className="brand-symbol" viewBox="0 0 74 78" aria-hidden="true">
        <text
          x="4"
          y="56"
          fill="currentColor"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="66"
        >
          c
        </text>
        <circle cx="53" cy="49" r="3.3" fill="var(--coral)" />
        <path d="M7 64h50M7 69h41" fill="none" stroke="var(--olive)" strokeWidth="1.3" />
      </svg>
      <span className="brand-name">Le Carnet</span>
    </span>
  );
}
