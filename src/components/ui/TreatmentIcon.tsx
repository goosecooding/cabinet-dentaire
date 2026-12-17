import {
  Anchor,
  Baby,
  Gem,
  ScanFace,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { TreatmentIcon as IconName } from "@/config/clinic";

const icons = {
  anchor: Anchor,
  "scan-face": ScanFace,
  gem: Gem,
  sparkles: Sparkles,
  "shield-check": ShieldCheck,
  baby: Baby,
};

export function TreatmentIcon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon aria-hidden className={className} />;
}
