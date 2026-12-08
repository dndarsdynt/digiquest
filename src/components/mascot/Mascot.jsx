import { motion, useReducedMotion } from 'framer-motion'

/**
 * Kiko — maskot DigiQuest. Satu tubuh, empat ekspresi:
 * happy (sambutan), cheer (berhasil), thinking (sedang berpikir), oops (jawaban belum tepat, tetap ramah).
 */
const C = { skin: '#FFD3AE', hair: '#2B2A4A', jacket: '#FFC93C', jacketD: '#E9A800', pack: '#2459CC', pants: '#3B4A8C', ink: '#2B2A4A' }
const LABEL = {
  happy: 'Kiko tersenyum', cheer: 'Kiko bersorak gembira',
  thinking: 'Kiko sedang berpikir', oops: 'Kiko menyemangati kamu',
}

const stroke = { stroke: C.ink, strokeWidth: 3.500, strokeLinecap: 'round', fill: 'none' }
const Eye = ({ x, dx = 0, dy = 0 }) => (
  <g><ellipse cx={x + dx} cy={86 + dy} rx="5.500" ry="7.500" fill={C.ink} /><circle cx={x + dx + 1.800} cy={83 + dy} r="2" fill="#fff" /></g>
)

function Face({ e }) {
  return (
    <g>
      <circle cx="72" cy="100" r="7" fill="#FF9E9E" opacity=".45" />
      <circle cx="128" cy="100" r="7" fill="#FF9E9E" opacity=".45" />
      {e === 'happy' && <><Eye x={84} /><Eye x={116} /><path d="M86 100q14 18 28 0z" fill="#8A3350" /><path d="M92 108q8 6 16 0q-8-3-16 0z" fill="#FF8FA3" /></>}
      {e === 'cheer' && <><path d="M77 88q7-12 14 0M109 88q7-12 14 0" {...stroke} /><path d="M82 99q18 26 36 0z" fill="#8A3350" /><path d="M91 111q9 7 18 0q-9-4-18 0z" fill="#FF8FA3" /></>}
      {e === 'thinking' && <><Eye x={84} dx={3} dy={-3} /><Eye x={116} dx={3} dy={-3} /><path d="M108 70q9-6 17-2" {...stroke} /><path d="M92 106q8 3 16-2" {...stroke} /></>}
      {e === 'oops' && <><Eye x={84} /><Eye x={116} /><path d="M76 75l15-5M124 75l-15-5" {...stroke} /><path d="M90 105q10 7 20 0" {...stroke} /></>}
    </g>
  )
}

export default function Mascot({ expression = 'happy', size = 200, animate = true, className }) {
  const reduce = useReducedMotion()
  const armR = expression === 'cheer' ? 'rotate(-140 147 152)' : undefined
  return (
    <motion.svg
      viewBox="0 0 200 240" width={size} height={(size * 240) / 200} role="img" aria-label={LABEL[expression]} className={className}
      animate={animate && !reduce ? { y: [0, -5, 0] } : undefined}
      transition={{ duration: 2.600, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* tas punggung */}
      <rect x="48" y="128" width="104" height="86" rx="26" fill={C.pack} />
      {/* kaki */}
      <rect x="76" y="208" width="20" height="26" rx="8" fill={C.pants} /><rect x="104" y="208" width="20" height="26" rx="8" fill={C.pants} />
      <ellipse cx="86" cy="234" rx="14" ry="6" fill={C.ink} /><ellipse cx="114" cy="234" rx="14" ry="6" fill={C.ink} />
      {/* lengan kiri */}
      <rect x="42" y="146" width="26" height="58" rx="13" fill={C.jacket} transform="rotate(8 55 150)" />
      <circle cx="51" cy="206" r="10" fill={C.skin} />
      {/* badan jaket */}
      <rect x="62" y="136" width="76" height="82" rx="26" fill={C.jacket} />
      <path d="M100 142v74" stroke={C.jacketD} strokeWidth="3" strokeLinecap="round" />
      <path d="M76 140l-2 62M124 140l2 62" stroke={C.pack} strokeWidth="8" strokeLinecap="round" />
      {/* lengan kanan */}
      <g transform={armR}>
        <rect x="132" y="146" width="26" height="58" rx="13" fill={C.jacket} transform="rotate(-8 145 150)" />
        <circle cx="149" cy="206" r="10" fill={C.skin} />
      </g>
      {/* kepala */}
      <circle cx="54" cy="88" r="8" fill={C.skin} /><circle cx="146" cy="88" r="8" fill={C.skin} />
      <circle cx="100" cy="84" r="46" fill={C.skin} />
      <path d="M54 82C48 40 80 28 102 33C128 29 154 46 146 82C138 62 120 56 100 58C80 56 62 62 54 82Z" fill={C.hair} />
      <path d="M92 36q-6-14 10-14q-2 8 6 12z" fill={C.hair} />
      <Face e={expression} />
      {expression === 'thinking' && (
        <g fill="#fff" stroke={C.pack} strokeWidth="2.500">
          <circle cx="158" cy="52" r="4" /><circle cx="168" cy="38" r="6" />
          <circle cx="182" cy="18" r="13" /><text x="182" y="24" textAnchor="middle" fontSize="16" fontWeight="900" fill={C.pack} stroke="none">?</text>
        </g>
      )}
    </motion.svg>
  )
}
