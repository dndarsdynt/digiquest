import ChatSimulation from './ChatSimulation'
import SocialPostSimulation from './SocialPostSimulation'
import GameChatSimulation from './GameChatSimulation'
import SecurityAlertSimulation from './SecurityAlertSimulation'
import GameProfileSimulation from './GameProfileSimulation'
import WifiListSimulation from './WifiListSimulation'
import PermissionSimulation from './PermissionSimulation'
import NewsArticleSimulation from './NewsArticleSimulation'
import PrivacyToggleSimulation from './PrivacyToggleSimulation'

const MAP = {
  chat: ChatSimulation, social: SocialPostSimulation, gamechat: GameChatSimulation, alert: SecurityAlertSimulation,
  gameprofile: GameProfileSimulation, wifi: WifiListSimulation, permission: PermissionSimulation,
  news: NewsArticleSimulation, privacy: PrivacyToggleSimulation,
}

/** Memilih komponen visual dari case.visual.type. Satu template untuk semua kasus. */
export default function SimulationRenderer({ visual }) {
  const Sim = MAP[visual.type]
  return Sim ? <Sim {...visual.props} /> : null
}
