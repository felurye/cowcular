import type { CSSProperties, SVGProps } from "react";

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "style"> {
  size?: number;
  style?: CSSProperties;
}

function Icon({ size = 18, style, children, ...rest }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: "block", flexShrink: 0, ...style }}
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export function IconGauge(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.2 18a8 8 0 1 1 15.6 0" />
      <path d="M12 13 15 9" />
      <circle cx="12" cy="13" r="1" fill="currentColor" stroke="none" />
    </Icon>
  );
}

export function IconArrowLeftRight(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M7 4 3 8l4 4" />
      <path d="M3 8h12" />
      <path d="M17 12l4 4-4 4" />
      <path d="M21 16H9" />
    </Icon>
  );
}

export function IconBarChart(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 20V10" />
      <path d="M12 20V4" />
      <path d="M20 20v-6" />
    </Icon>
  );
}

export function IconBell(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6 9a6 6 0 0 1 12 0c0 4 1.5 5.5 2 6.5H4c.5-1 2-2.5 2-6.5Z" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </Icon>
  );
}

export function IconLogOut(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M9 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h4" />
      <path d="M15 16l4-4-4-4" />
      <path d="M19 12H9" />
    </Icon>
  );
}

export function IconUsers(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
      <path d="M16 6.2c1.3.4 2.2 1.6 2.2 3 0 1.2-.7 2.3-1.7 2.8" />
      <path d="M17.5 14.3c2 .7 3.5 2.5 3.5 5" />
    </Icon>
  );
}

export function IconUser(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.5 20c0-3.6 3.1-6 7.5-6s7.5 2.4 7.5 6" />
    </Icon>
  );
}

export function IconPlus(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </Icon>
  );
}

export function IconX(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </Icon>
  );
}

export function IconArrowUp(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 19V5" />
      <path d="M6 11l6-6 6 6" />
    </Icon>
  );
}

export function IconArrowDown(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 5v14" />
      <path d="M18 13l-6 6-6-6" />
    </Icon>
  );
}

export function IconArrowRight(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </Icon>
  );
}

export function IconUndo(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8 7 4 11l4 4" />
      <path d="M4 11h10a5.5 5.5 0 0 1 0 11H9" />
    </Icon>
  );
}

export function IconCalendar(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10h17" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
    </Icon>
  );
}

export function IconClock(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3.2 2" />
    </Icon>
  );
}

export function IconPause(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M9 5v14" />
      <path d="M15 5v14" />
    </Icon>
  );
}

export function IconSearch(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M20 20l-4.8-4.8" />
    </Icon>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.5 12.5 9 17l10.5-10.5" />
    </Icon>
  );
}

export function IconCheckCircle(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.5 12.3 11 15l4.5-5.5" />
    </Icon>
  );
}

export function IconPencil(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M14.5 5.5 18.5 9.5 8 20H4v-4Z" />
      <path d="M13 7 17 11" />
    </Icon>
  );
}

export function IconTrash(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 7h14" />
      <path d="M9.5 7V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v2" />
      <path d="M7 7l1 12.5A1.5 1.5 0 0 0 9.5 21h5a1.5 1.5 0 0 0 1.5-1.5L17 7" />
      <path d="M10.3 11v6" />
      <path d="M13.7 11v6" />
    </Icon>
  );
}

export function IconLock(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </Icon>
  );
}

export function IconHandshake(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.5 11.5 7 8l4 2.3" />
      <path d="M21.5 11.5 17 8l-3 1.8" />
      <path d="M7 8l3.3 6.2a1.6 1.6 0 0 0 2.6.3l.4-.4a1.4 1.4 0 0 1 2 0l.4.4a1.4 1.4 0 0 0 2-.1L19 12" />
      <path d="M9.5 14.8 8.3 16a1.3 1.3 0 0 0 1.9 1.8l1-1" />
    </Icon>
  );
}

export function IconPartyPopper(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 20 14 10" />
      <path d="M14 4v2" />
      <path d="M19 9h2" />
      <path d="M17.5 5.5l1.4-1.4" />
      <path d="M9 15l-1.5 5.5L4 19" />
      <circle cx="18" cy="14" r="1" fill="currentColor" stroke="none" />
      <circle cx="12.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
    </Icon>
  );
}

export function IconScale(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 3v17" />
      <path d="M8 20h8" />
      <path d="M5 7h5" />
      <path d="M14 7h5" />
      <path d="M5 7 2.5 12a2.5 2.5 0 0 0 5 0Z" />
      <path d="M19 7l-2.5 5a2.5 2.5 0 0 0 5 0Z" />
    </Icon>
  );
}

export function IconWallet(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h12a2.5 2.5 0 0 1 2.5 2.5v9A2.5 2.5 0 0 1 18 19H6a2.5 2.5 0 0 1-2.5-2.5Z" />
      <path d="M3.5 9.5h17" />
      <circle cx="16.3" cy="14" r="1.2" fill="currentColor" stroke="none" />
    </Icon>
  );
}

export function IconBanknote(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.5" y="6" width="19" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6 9v.01" />
      <path d="M18 15v.01" />
    </Icon>
  );
}

export function IconWave(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8.5 13V6.5a1.5 1.5 0 0 1 3 0V11" />
      <path d="M11.5 11V5a1.5 1.5 0 0 1 3 0v6" />
      <path d="M14.5 11V6.5a1.5 1.5 0 0 1 3 0V13" />
      <path d="M17.5 13v-2a1.5 1.5 0 0 1 3 0v4a6 6 0 0 1-6 6h-2a6 6 0 0 1-5.4-3.4L5 13.8c-.6-1 .1-2.3 1.3-2.3.4 0 .9.2 1.1.6l1.1 1.5" />
    </Icon>
  );
}

export function IconClipboard(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="6" y="4.5" width="12" height="17" rx="2" />
      <path d="M9.5 4.5V4a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 4v.5" />
      <path d="M9 11h6" />
      <path d="M9 15h6" />
    </Icon>
  );
}

export function IconHome(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 11.5 12 4l8 7.5" />
      <path d="M6 10v9.5a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V10" />
      <path d="M10 20.5v-5a2 2 0 0 1 4 0v5" />
    </Icon>
  );
}

export function IconPlane(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M13.5 7 20 4.3a1.3 1.3 0 0 1 1.7 1.7L19 12.5l-5.5 1.8-2.3 5.4-1.7-.9.8-4.8-3.8-1.2-1.6 2-1.4-.5.9-3.6 3.6-.9 2-1.6-1.2-3.8 1.8-1.6 5.4-2.3Z" />
    </Icon>
  );
}

export function IconFlame(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 21c-4 0-6.5-2.6-6.5-6 0-2.7 1.7-4.3 2.6-6.4.6 1 1.4 1.7 2.2 1.4-.4-2.5.4-5 3.2-7 .3 2 .6 3.7 2.2 5.4 1.6 1.7 2.8 3.5 2.8 6.6 0 3.4-2.5 6-6.5 6Z" />
      <path d="M12 21c1.8 0 3-1.2 3-2.8 0-1.6-1-2.4-1.5-3.7-.6 1-1.5 1-1.9-.2-.6 1-2.1 2.3-2.1 3.9 0 1.6 1.2 2.8 2.5 2.8Z" />
    </Icon>
  );
}

export function IconGift(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="4" y="9.5" width="16" height="4" rx="1" />
      <rect x="5" y="13.5" width="14" height="7.5" rx="1" />
      <path d="M12 9.5v12" />
      <path d="M12 9.5C10.5 9.5 9 8.3 9 6.8 9 5.5 10 4.5 11.2 4.5c1.6 0 2.8 2.3 2.8 2.3" />
      <path d="M12 9.5c1.5 0 3-1.2 3-2.7 0-1.3-1-2.3-2.2-2.3-1.6 0-2.8 2.3-2.8 2.3" />
    </Icon>
  );
}

export function IconCow(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8 4 5.5 6.3" />
      <path d="M16 4l2.5 2.3" />
      <ellipse cx="12" cy="13" rx="7.5" ry="6.5" />
      <path d="M4.8 11.5 2.5 13l2 2.3" />
      <path d="M19.2 11.5l2.3 1.5-2 2.3" />
      <circle cx="9" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="15" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
      <path d="M9.5 16c.8.7 1.2.9 2.5.9s1.7-.2 2.5-.9" />
    </Icon>
  );
}
