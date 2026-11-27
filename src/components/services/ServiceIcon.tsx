import {
  Search,
  Palette,
  UserRound,
  DatabaseBackup,
  Compass,
  Megaphone,
} from "lucide-react";
import type { ServicePageIcon } from "@/data/servicePages";

const ICONS = { Search, Palette, UserRound, DatabaseBackup, Compass, Megaphone };

export default function ServiceIcon({
  name,
  className = "w-5 h-5",
}: {
  name: ServicePageIcon;
  className?: string;
}) {
  const Icon = ICONS[name];
  return <Icon className={className} aria-hidden="true" />;
}
