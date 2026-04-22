"use client";

import { Claim } from "@/lib/types";
import { ClaimStatusBadge } from "./ClaimStatusBadge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Calendar, FileText } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface ClaimsListProps {
  claims: Claim[];
  onSelect: (claim: Claim) => void;
}

export function ClaimsList({ claims, onSelect }: ClaimsListProps) {
  return (
    <div className="max-w-2xl mx-auto py-8 px-4 space-y-6">
      <div className="space-y-2 mb-8 text-center sm:text-left">
        <h1 className="text-3xl font-black text-foreground tracking-tight">Tus Reclamaciones</h1>
        <p className="text-muted-foreground text-sm">Gestiona y consulta el estado de tus incidencias abiertas.</p>
      </div>

      <div className="grid gap-4">
        {claims.map((claim) => (
          <Card 
            key={claim.id} 
            className="group hover:ring-2 hover:ring-primary/20 transition-all cursor-pointer shadow-sm border-none overflow-hidden"
            onClick={() => onSelect(claim)}
          >
            <div className="h-1 bg-primary group-hover:h-1.5 transition-all" />
            <CardContent className="p-5">
              <div className="flex justify-between items-start gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Ticket ID</span>
                  <h3 className="text-xl font-bold">{claim.claimId}</h3>
                </div>
                <ClaimStatusBadge status={claim.status} />
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <FileText className="w-4 h-4" />
                  <span className="text-sm font-medium">{claim.serviceType}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm font-medium">
                    {format(claim.updatedAt.toDate(), "d MMM yyyy", { locale: es })}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end text-primary font-bold text-sm gap-2">
                Ver detalle
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <footer className="text-center py-12">
        <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Powered by AITO - NTT DATA</p>
      </footer>
    </div>
  );
}
