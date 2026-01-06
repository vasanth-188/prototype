import { Shield, AlertTriangle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Verdict } from "@/lib/types";

interface VerdictBadgeProps {
  verdict: Verdict;
  size?: "sm" | "md" | "lg";
}

const config = {
  real: {
    label: "Likely Real",
    icon: Shield,
    className: "bg-success/10 text-success border-success/20",
  },
  suspicious: {
    label: "Suspicious",
    icon: AlertTriangle,
    className: "bg-warning/10 text-warning border-warning/20",
  },
  fake: {
    label: "Likely Fake",
    icon: XCircle,
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
};

const sizeClasses = {
  sm: "px-2 py-1 text-xs gap-1",
  md: "px-3 py-1.5 text-sm gap-1.5",
  lg: "px-4 py-2 text-base gap-2",
};

const iconSizes = {
  sm: "h-3 w-3",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

export function VerdictBadge({ verdict, size = "md" }: VerdictBadgeProps) {
  const { label, icon: Icon, className } = config[verdict];

  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-full border",
        className,
        sizeClasses[size]
      )}
    >
      <Icon className={iconSizes[size]} />
      {label}
    </span>
  );
}
