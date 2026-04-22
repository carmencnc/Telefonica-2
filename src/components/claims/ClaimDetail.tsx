"use client";

import { Claim, ClaimStatus } from "@/lib/types";
import { ClaimSummaryCard } from "./ClaimSummaryCard";
import { ClaimTimeline } from "./Timeline";
import { DecisionCard } from "./DecisionCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MessageSquare, Phone, ShieldCheck, Mail } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface ClaimDetailProps {
  claim: Claim;
  onBack?: () => void;
  onUpdateStatus: (id: string, accept: boolean) => Promise<void>;
}

export function ClaimDetail({ claim, onBack, onUpdateStatus }: ClaimDetailProps) {
  const isDecisionPending = claim.status === "Resuelto" && claim.acceptedResolution === null;

  const getProgressPercentage = (status: ClaimStatus) => {
    switch (status) {
      case "En gestión": return "25%";
      case "Escalado": return "50%";
      case "Resuelto": return "75%";
      case "Finalizado": return "100%";
      case "Cancelado": return "0%";
      default: return "25%";
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20 px-4 pt-4">
      {onBack && (
        <Button variant="ghost" onClick={onBack} className="mb-2 -ml-2 text-muted-foreground hover:text-primary">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver a mis reclamaciones
        </Button>
      )}

      {/* 1. Summary Card */}
      <ClaimSummaryCard claim={claim} />

      {/* 2. Timeline Module */}
      <Card className="border-none shadow-md">
        <CardHeader className="border-b bg-slate-50/50 rounded-t-lg">
          <CardTitle className="text-base font-bold flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" />
            Estado de Seguimiento
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <ClaimTimeline 
            steps={claim.steps} 
            currentProgress={getProgressPercentage(claim.status)} 
          />
        </CardContent>
      </Card>

      {/* 3. Decision Area */}
      {isDecisionPending && (
        <DecisionCard 
          resolutionText={claim.resolutionText} 
          onDecision={(accept) => onUpdateStatus(claim.id, accept)} 
        />
      )}

      {/* 4. Issue Description */}
      <Card className="border-none shadow-md overflow-hidden">
        <CardHeader className="bg-slate-50/50">
          <CardTitle className="text-base font-bold">Descripción de la Reclamación</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {claim.issueDescription}
          </p>
        </CardContent>
      </Card>

      {/* 5. Notes / Updates */}
      {claim.notes.length > 0 && (
        <Card className="border-none shadow-md">
          <CardHeader className="bg-slate-50/50">
            <CardTitle className="text-base font-bold flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-primary" />
              Historial de Actualizaciones
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {claim.notes.map((note, idx) => (
                <div key={idx} className="p-4 hover:bg-slate-50/30 transition-colors">
                  <p className="text-sm font-medium mb-1">{note.message}</p>
                  <span className="text-[10px] text-muted-foreground uppercase font-bold">
                    {format(note.timestamp.toDate(), "d MMM yyyy, HH:mm", { locale: es })}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* 6. Contact Area */}
      <Card className="border-none shadow-md bg-primary text-primary-foreground">
        <CardContent className="p-6">
          <h4 className="font-bold text-lg mb-2">¿Necesitas ayuda adicional?</h4>
          <p className="text-sm opacity-90 mb-6">Nuestro equipo de atención al cliente está disponible para resolver cualquier duda.</p>
          <div className="grid grid-cols-2 gap-4">
            <a href="tel:1004" className="flex flex-col items-center gap-2 p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
              <Phone className="w-5 h-5" />
              <span className="text-xs font-bold">Llamar 1004</span>
            </a>
            <a href="mailto:soporte@reclamaciones-telco.es" className="flex flex-col items-center gap-2 p-3 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
              <Mail className="w-5 h-5" />
              <span className="text-xs font-bold">Email Soporte</span>
            </a>
          </div>
        </CardContent>
      </Card>

      <footer className="text-center py-8">
        <p className="text-xs text-muted-foreground">Reclamaciones Telco © 2024 - NTT DATA Corporate Portal</p>
        <div className="flex justify-center gap-4 mt-2">
          <span className="text-[10px] text-muted-foreground hover:underline cursor-pointer">Privacidad</span>
          <span className="text-[10px] text-muted-foreground hover:underline cursor-pointer">Aviso Legal</span>
        </div>
      </footer>
    </div>
  );
}
