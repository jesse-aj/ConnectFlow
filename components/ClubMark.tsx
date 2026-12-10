/**
 * Original club mark in the brand colours: a gold cog around a royal-blue centre.
 * Placeholder only. Replace with the club's official logo (rotary.org/brandcenter).
 */
export default function ClubMark({ size = 40 }: { size?: number }) {
  const teeth = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role="img"
      aria-label="Club mark"
      className="shrink-0"
    >
      <g fill="#f7a81b">
        {teeth.map((deg) => (
          <rect key={deg} x="20.5" y="0.5" width="7" height="8" transform={`rotate(${deg} 24 24)`} />
        ))}
        <circle cx="24" cy="24" r="16" />
      </g>
      <circle cx="24" cy="24" r="11" fill="#17458f" />
      <circle cx="24" cy="24" r="5" fill="#ffffff" />
      <circle cx="24" cy="24" r="2.2" fill="#d41367" />
    </svg>
  );
}
