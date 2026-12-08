import { BadgeChip } from '../ui'
import { BADGE_ICONS } from './badgeIcons'

export default function BadgeCard({ badge, earned }) {
  return (
    <li className="flex flex-col items-center gap-1 rounded-3xl bg-white p-4 text-center shadow-soft">
      <BadgeChip icon={BADGE_ICONS[badge.icon]} label={badge.title} locked={!earned} />
      <p className="text-sm text-ink-soft">{badge.description}</p>
    </li>
  )
}
