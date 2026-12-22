/** De N van Nieuwblik, met hetzelfde wit-naar-grijs als de koppen van de homepage. */
const NMerk = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 392 436.8"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient id="n-merk" x1="0" y1="0" x2="0" y2="1">
        <stop offset=".2" stopColor="#f5f6f6" />
        <stop offset=".95" stopColor="#c4c9cb" />
      </linearGradient>
    </defs>
    <path
      fill="url(#n-merk)"
      d="M0 0L133.3 0L258.7 222.9L258.7 0L392 0L392 436.8L358.7 423.2L325.4 412.1L292 403.6L258.7 397.6L133.3 174.7L133.3 397.6L100 403.6L66.6 412.1L33.3 423.2L0 436.8Z"
    />
  </svg>
);

export default NMerk;
