import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import type { StyleProp, ViewStyle } from 'react-native';
import {
  faArrowUpRightFromSquare,
  faBan,
  faBell,
  faBookOpen,
  faCalendarDays,
  faCircleQuestion,
  faChevronRight,
  faCopy,
  faCrown,
  faCrosshairs,
  faEllipsis,
  faGamepad,
  faHeadset,
  faHeart,
  faHouse,
  faMapLocationDot,
  faMicrophoneSlash,
  faPaintbrush,
  faServer,
  faShop,
  faSignal,
  faSnowflake,
  faStopwatch,
  faTrophy,
  faUser,
  faUsers,
  type IconDefinition,
} from '@fortawesome/free-solid-svg-icons';
import { faDiscord, faSteam, faTelegram, faVk } from '@fortawesome/free-brands-svg-icons';

const icons = {
  arrow: faArrowUpRightFromSquare,
  ban: faBan,
  bell: faBell,
  book: faBookOpen,
  calendar: faCalendarDays,
  discord: faDiscord,
  help: faCircleQuestion,
  circleQuestion: faCircleQuestion,
  chevron: faChevronRight,
  copy: faCopy,
  crown: faCrown,
  crosshairs: faCrosshairs,
  ellipsis: faEllipsis,
  gamepad: faGamepad,
  headset: faHeadset,
  heart: faHeart,
  home: faHouse,
  location: faMapLocationDot,
  microphone: faMicrophoneSlash,
  paintbrush: faPaintbrush,
  server: faServer,
  shop: faShop,
  signal: faSignal,
  snowflake: faSnowflake,
  stopwatch: faStopwatch,
  steam: faSteam,
  telegram: faTelegram,
  trophy: faTrophy,
  user: faUser,
  users: faUsers,
  vk: faVk,
};

export type FaIconName = keyof typeof icons;

export function FaIcon({ name, color = '#ffffff', size = 16, style }: { name: FaIconName; color?: string; size?: number; style?: StyleProp<ViewStyle> }) {
  return <FontAwesomeIcon icon={icons[name] as IconDefinition} color={color} size={size} style={style} />;
}
