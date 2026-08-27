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
  faDownload,
  faEnvelope,
  faFilter,
  faFolderTree,
  faGamepad,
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
  faSpinner,
  faSun,
  faUser,
  faUsers,
  faWandMagicSparkles,
  faWrench,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';
import { faGithub, faInstagram, faLinkedin, faTwitter } from '@fortawesome/free-brands-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

type IconProps = Omit<FontAwesomeIconProps, 'icon'>;

function createIcon(icon: IconDefinition) {
  function Icon(props: IconProps) {
    return <FontAwesomeIcon icon={icon} {...props} />;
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
export const Download = createIcon(faDownload);
export const ExternalLink = createIcon(faArrowUpRightFromSquare);
export const Filter = createIcon(faFilter);
export const FolderGit2 = createIcon(faFolderTree);
export const Gamepad2 = createIcon(faGamepad);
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
export const Send = createIcon(faPaperPlane);
export const Sparkles = createIcon(faWandMagicSparkles);
export const Sun = createIcon(faSun);
export const Twitter = createIcon(faTwitter);
export const User = createIcon(faUser);
export const Users = createIcon(faUsers);
export const Wrench = createIcon(faWrench);
export const X = createIcon(faXmark);
