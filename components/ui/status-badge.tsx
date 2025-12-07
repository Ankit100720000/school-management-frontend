import { cn } from "@/lib/utils"

interface StatusBadgeProps {
  status: string
  variant?: "default" | "success" | "warning" | "destructive" | "secondary"
}

const variantStyles = {
  default: "bg-primary/10 text-primary",
  success: "bg-accent/10 text-accent",
  warning: "bg-warning/10 text-warning-foreground",
  destructive: "bg-destructive/10 text-destructive",
  secondary: "bg-secondary text-secondary-foreground",
}

const statusToVariant: Record<string, StatusBadgeProps["variant"]> = {
  active: "success",
  paid: "success",
  present: "success",
  completed: "success",
  adequate: "success",
  pending: "warning",
  late: "warning",
  low: "warning",
  upcoming: "warning",
  scheduled: "default",
  inactive: "secondary",
  absent: "destructive",
  overdue: "destructive",
  on_leave: "secondary",
}

export function StatusBadge({ status, variant }: StatusBadgeProps) {
  const resolvedVariant = variant || statusToVariant[status.toLowerCase()] || "default"

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
        variantStyles[resolvedVariant],
      )}
    >
      {status.replace("_", " ")}
    </span>
  )
}
