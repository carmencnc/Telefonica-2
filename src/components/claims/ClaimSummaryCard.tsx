import { Claim } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { ClaimStatusBadge } from "./ClaimStatusBadge";
import { Calendar, User, FileText } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface ClaimSummaryCardProps {
  claim: Claim;
}

export function ClaimSummaryCard({ claim }: ClaimSummaryCardProps) {
  return (
    <Card className="border-none shadow-md overflow-hidden bg-white">
      <div className="h-2 bg-primary" />
      <CardContent className="p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-wider mb-1 block">
              Número de Reclamación
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
              {claim.claimId}
            </h2>
          </div>
          <div className="flex items-center gap-3 mt-1">
            <ClaimStatusBadge status={claim.status} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
              <User className="w-4 h-4 text-muted-foreground" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Titular</p>
              <p className="text-sm font-semibold">{claim.customerName} ({claim.customerIdMasked})</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 text-muted-foreground" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Reclamación</p>
              <p className="text-sm font-semibold">{claim.serviceType}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
              <Calendar className="w-4 h-4 text-muted-foreground" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Creada el</p>
              <p className="text-sm font-semibold">{format(claim.createdAt.toDate(), "d 'de' MMMM, yyyy", { locale: es })}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
