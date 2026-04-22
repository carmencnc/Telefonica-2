"use client";

import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle 
} from "@/components/ui/alert-dialog";

interface DecisionCardProps {
  resolutionText: string;
  onDecision: (accept: boolean) => Promise<void>;
}

export function DecisionCard({ resolutionText, onDecision }: DecisionCardProps) {
  const [loading, setLoading] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [decisionType, setDecisionType] = useState<"accept" | "reject" | null>(null);

  const handleAction = (type: "accept" | "reject") => {
    setDecisionType(type);
    setConfirmOpen(true);
  };

  const confirmDecision = async () => {
    if (decisionType) {
      setLoading(true);
      await onDecision(decisionType === "accept");
      setLoading(false);
    }
  };

  return (
    <>
      <Card className="border-primary/20 shadow-lg bg-blue-50/50">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2 text-primary font-semibold">
            <CheckCircle2 className="w-5 h-5" />
            <CardTitle className="text-lg">Propuesta de Resolución</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-foreground/80 leading-relaxed bg-white p-4 rounded-lg border border-primary/10 italic">
            "{resolutionText}"
          </p>
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row gap-3 pt-2">
          <Button 
            className="w-full sm:flex-1 h-12 text-base font-semibold" 
            onClick={() => handleAction("accept")}
            disabled={loading}
          >
            Aceptar resolución
          </Button>
          <Button 
            variant="outline" 
            className="w-full sm:w-auto h-12 text-sm font-medium border-destructive/20 text-destructive hover:bg-destructive/10"
            onClick={() => handleAction("reject")}
            disabled={loading}
          >
            Rechazar y cancelar
          </Button>
        </CardFooter>
      </Card>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6 text-warning" />
            </div>
            <AlertDialogTitle className="text-xl">
              ¿Confirmar {decisionType === "accept" ? "aceptación" : "cancelación"}?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-base">
              {decisionType === "accept" 
                ? "Al aceptar la resolución, el proceso se marcará como Finalizado y se procederá con las acciones acordadas."
                : "Si rechazas la propuesta, la reclamación se cerrará como Cancelada sin más trámites."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:space-x-4 mt-6">
            <AlertDialogCancel className="h-11">Volver</AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmDecision}
              className={decisionType === "accept" ? "bg-primary h-11" : "bg-destructive h-11 hover:bg-destructive/90"}
            >
              Confirmar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}