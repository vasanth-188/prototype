import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ConfidenceGaugeProps {
  value: number;
  label: string;
  invertColors?: boolean;
}

export function ConfidenceGauge({
  value,
  label,
  invertColors = false,
}: ConfidenceGaugeProps) {
  const getColor = () => {
    const threshold = invertColors ? 100 - value : value;
    if (threshold >= 70) return "text-success";
    if (threshold >= 40) return "text-warning";
    return "text-destructive";
  };

  const getBarColor = () => {
    const threshold = invertColors ? 100 - value : value;
    if (threshold >= 70) return "bg-success";
    if (threshold >= 40) return "bg-warning";
    return "bg-destructive";
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={cn("text-2xl font-bold tabular-nums", getColor())}
        >
          {value.toFixed(1)}%
        </motion.span>
      </div>
      <div className="h-3 w-full rounded-full bg-muted overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={cn("h-full rounded-full", getBarColor())}
        />
      </div>
    </div>
  );
}
