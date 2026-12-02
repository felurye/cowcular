import {
  IconClipboard,
  IconFlame,
  IconGift,
  IconHome,
  IconPlane,
  type IconProps,
  IconWallet,
} from "@/components/icons";

export function GroupTypeIcon({
  type,
  eventType,
  ...props
}: IconProps & { type: string; eventType?: string | null }) {
  if (type === "HOME") return <IconHome {...props} />;
  switch (eventType) {
    case "TRIP":
      return <IconPlane {...props} />;
    case "BBQ":
      return <IconFlame {...props} />;
    case "GIFT":
      return <IconGift {...props} />;
    case "FUNDRAISER":
      return <IconWallet {...props} />;
    default:
      return <IconClipboard {...props} />;
  }
}
