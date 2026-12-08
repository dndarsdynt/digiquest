export default function Logo({ size = 32, withText = true }) {
  return (
    <span className="inline-flex items-center gap-1.5 font-black text-ink sm:gap-2">
      <svg width={size} height={size} viewBox="0 0 40 40" className="shrink-0" aria-hidden>
        <path d="M20 3 33 8v10c0 9-5.5 15.5-13 19C12.500 33.500 7 27 7 18V8z" fill="#2F6BEA" />
        <path d="M20 3 33 8v10c0 9-5.500 15.500-13 19z" fill="#2459CC" opacity=".5" />
        <path d="m20 11 2.600 5.400 5.900.8-4.300 4.100 1 5.900L20 24.500l-5.200 2.700 1-5.900-4.300-4.100 5.900-.8z" fill="#FFC93C" />
      </svg>
      {withText && <span className="text-lg sm:text-xl">DigiQuest</span>}
    </span>
  )
}
