import { Flame, HardHat, Sun, Zap } from "lucide-react";
import type { ServiceCardData } from "../data/services";

const serviceIcons = {
  electrical: Zap,
  fire: Flame,
  solar: Sun,
  construction: HardHat,
};

export function ServiceIcon({ kind }: { kind: ServiceCardData["icon"] }) {
  const Icon = serviceIcons[kind];
  return <Icon size={21} strokeWidth={1.75} />;
}
