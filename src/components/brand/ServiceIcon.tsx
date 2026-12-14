import {
  Building2,
  ClipboardCheck,
  Compass,
  HardHat,
  HeartHandshake,
  Stethoscope,
  Waves,
} from "lucide-react";
import type { ServiceIconName } from "@/data/services";

interface ServiceIconProps {
  name: ServiceIconName;
  className?: string;
}

export function ServiceIcon({ name, className = "h-5 w-5" }: ServiceIconProps) {
  switch (name) {
    case "road":
      return <HardHat className={className} aria-hidden="true" />;
    case "building":
      return <Building2 className={className} aria-hidden="true" />;
    case "erosion":
      return <Waves className={className} aria-hidden="true" />;
    case "medical":
      return <Stethoscope className={className} aria-hidden="true" />;
    case "contracts":
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case "consultancy":
      return <Compass className={className} aria-hidden="true" />;
    case "empowerment":
      return <HeartHandshake className={className} aria-hidden="true" />;
  }
}
