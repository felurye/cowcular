import {
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  Banknote,
  BarChart3,
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  Clipboard,
  Clock,
  Flame,
  Gauge,
  Gift,
  Handshake,
  Home,
  Lock,
  LogOut,
  type LucideProps,
  PartyPopper,
  Pause,
  Pencil,
  Plane,
  Plus,
  Scale,
  Search,
  Trash2,
  Undo2,
  User,
  UserPlus,
  Users,
  Wallet,
  X,
} from "lucide-react";
import type { ComponentType } from "react";

export type IconProps = LucideProps;

function makeIcon(LucideIcon: ComponentType<LucideProps>) {
  return function WrappedIcon({ size = 18, strokeWidth = 2, style, ...rest }: IconProps) {
    return (
      <LucideIcon
        size={size}
        strokeWidth={strokeWidth}
        style={{ display: "block", flexShrink: 0, ...style }}
        {...rest}
      />
    );
  };
}

export const IconGauge = makeIcon(Gauge);
export const IconArrowLeftRight = makeIcon(ArrowLeftRight);
export const IconBarChart = makeIcon(BarChart3);
export const IconBell = makeIcon(Bell);
export const IconLogOut = makeIcon(LogOut);
export const IconUsers = makeIcon(Users);
export const IconUser = makeIcon(User);
export const IconPlus = makeIcon(Plus);
export const IconX = makeIcon(X);
export const IconArrowUp = makeIcon(ArrowUp);
export const IconArrowDown = makeIcon(ArrowDown);
export const IconArrowRight = makeIcon(ArrowRight);
export const IconUndo = makeIcon(Undo2);
export const IconCalendar = makeIcon(Calendar);
export const IconClock = makeIcon(Clock);
export const IconPause = makeIcon(Pause);
export const IconSearch = makeIcon(Search);
export const IconCheck = makeIcon(Check);
export const IconCheckCircle = makeIcon(CheckCircle2);
export const IconPencil = makeIcon(Pencil);
export const IconTrash = makeIcon(Trash2);
export const IconLock = makeIcon(Lock);
export const IconHandshake = makeIcon(Handshake);
export const IconPartyPopper = makeIcon(PartyPopper);
export const IconScale = makeIcon(Scale);
export const IconWallet = makeIcon(Wallet);
export const IconBanknote = makeIcon(Banknote);
export const IconUserPlus = makeIcon(UserPlus);
export const IconClipboard = makeIcon(Clipboard);
export const IconHome = makeIcon(Home);
export const IconPlane = makeIcon(Plane);
export const IconFlame = makeIcon(Flame);
export const IconGift = makeIcon(Gift);
