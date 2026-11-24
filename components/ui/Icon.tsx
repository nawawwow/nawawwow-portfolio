import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { FontAwesomeIconProps } from '@fortawesome/react-fontawesome';
import {
  faArrowDown,
  faArrowLeft,
  faArrowRight,
  faArrowUp,
  faArrowUpRightFromSquare,
  faAward,
  faBars,
  faBookOpen,
  faBriefcase,
  faCalendar,
  faCertificate,
  faCheck,
  faCircleCheck,
  faCircleExclamation,
  faClock,
  faCloud,
  faCode,
  faCopy,
  faDesktop,
  faDownload,
  faEnvelope,
  faFileLines,
  faFilter,
  faFolderTree,
  faGamepad,
  faGaugeHigh,
  faGlobe,
  faGraduationCap,
  faHouse,
  faLanguage,
  faLayerGroup,
  faLocationDot,
  faMoon,
  faNewspaper,
  faPaperPlane,
  faPhone,
  faRocket,
  faServer,
  faShieldHalved,
  faSpinner,
  faSun,
  faTerminal,
  faUser,
  faUsers,
  faWandMagicSparkles,
  faWrench,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';
import {
  faGithub,
  faInstagram,
  faLinkedin,
  faTwitter,
  faWhatsapp,
} from '@fortawesome/free-brands-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

type IconProps = Omit<FontAwesomeIconProps, 'icon'>;

function createIcon(icon: IconDefinition) {
  function Icon({ 'aria-hidden': ariaHidden = true, ...props }: IconProps) {
    return <FontAwesomeIcon icon={icon} aria-hidden={ariaHidden} {...props} />;
  }

  return Icon;
}

export const AlertCircle = createIcon(faCircleExclamation);
export const ArrowDown = createIcon(faArrowDown);
export const ArrowLeft = createIcon(faArrowLeft);
export const ArrowRight = createIcon(faArrowRight);
export const ArrowUp = createIcon(faArrowUp);
export const Award = createIcon(faAward);
export const BadgeCheck = createIcon(faCertificate);
export const BookOpen = createIcon(faBookOpen);
export const Briefcase = createIcon(faBriefcase);
export const Calendar = createIcon(faCalendar);
export const Check = createIcon(faCheck);
export const CheckCircle = createIcon(faCircleCheck);
export const Clock = createIcon(faClock);
export const Cloud = createIcon(faCloud);
export const Code = createIcon(faCode);
export const Code2 = createIcon(faCode);
export const Copy = createIcon(faCopy);
export const Desktop = createIcon(faDesktop);
export const Download = createIcon(faDownload);
export const ExternalLink = createIcon(faArrowUpRightFromSquare);
export const FileText = createIcon(faFileLines);
export const Filter = createIcon(faFilter);
export const FolderGit2 = createIcon(faFolderTree);
export const Gamepad2 = createIcon(faGamepad);
export const Gauge = createIcon(faGaugeHigh);
export const Github = createIcon(faGithub);
export const Globe = createIcon(faGlobe);
export const GraduationCap = createIcon(faGraduationCap);
export const Home = createIcon(faHouse);
export const Instagram = createIcon(faInstagram);
export const Languages = createIcon(faLanguage);
export const Layers = createIcon(faLayerGroup);
export const Linkedin = createIcon(faLinkedin);
export const Loader2 = createIcon(faSpinner);
export const Mail = createIcon(faEnvelope);
export const MapPin = createIcon(faLocationDot);
export const Menu = createIcon(faBars);
export const Moon = createIcon(faMoon);
export const Newspaper = createIcon(faNewspaper);
export const Phone = createIcon(faPhone);
export const Rocket = createIcon(faRocket);
export const Send = createIcon(faPaperPlane);
export const Server = createIcon(faServer);
export const Shield = createIcon(faShieldHalved);
export const Sparkles = createIcon(faWandMagicSparkles);
export const Sun = createIcon(faSun);
export const Terminal = createIcon(faTerminal);
export const Twitter = createIcon(faTwitter);
export const User = createIcon(faUser);
export const Users = createIcon(faUsers);
export const Whatsapp = createIcon(faWhatsapp);
export const Wrench = createIcon(faWrench);
export const X = createIcon(faXmark);
