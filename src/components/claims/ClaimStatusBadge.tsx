import { ClaimStatus } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ClaimStatusBadgeProps {
  status: ClaimStatus;
  className?: string;
}

export function ClaimStatusBadge({ status, className }: ClaimStatusBadgeProps) {
  const getStatusStyles = (status: ClaimStatus) => {
    switch (status) {
      case "En gestión":
        return "bg-primary/10 text-primary border-primary/20";
      case "Escalado":
        return "bg-warning/10 text-warning border-warning/20";
      case "Resuelto":
        return "bg-blue-600 text-white border-blue-700";
      case "Finalizado":
        return "bg-success/10 text-success border-success/20";
      case "Cancelado":
        return "bg-destructive/10 text-destructive border-destructive/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Badge 
      variant="outline" 
      className={cn("font-medium px-3 py-1 text-xs sm:text-sm whitespace-nowrap", getStatusStyles(status), className)}
    >
      {status}
    </Badge>
  );
}
