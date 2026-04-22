import { AlertCircle, RotateCcw, Phone, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorScreenProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  onDemoAccess?: () => void;
}

export function ErrorScreen({ 
  title = "Acceso Requerido", 
  message = "Este portal requiere un token de acceso válido. Si has escaneado un código QR y ves este error, puedes intentar acceder al modo de demostración.",
  onRetry,
  onDemoAccess
}: ErrorScreenProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
          <div className="absolute inset-0 bg-primary/10 rounded-full animate-ping opacity-25" />
          <div className="relative bg-white rounded-full p-6 shadow-xl border-4 border-primary/20">
            <AlertCircle className="w-12 h-12 text-primary" />
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-2xl font-black text-foreground tracking-tight">{title}</h2>
          <p className="text-muted-foreground leading-relaxed">
            {message}
          </p>
        </div>

        <div className="pt-6 space-y-4">
          {onDemoAccess && (
            <Button onClick={onDemoAccess} className="w-full h-14 text-lg font-bold shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90">
              <Play className="w-5 h-5 mr-2" />
              Entrar en Modo Demo
            </Button>
          )}

          {onRetry && (
            <Button onClick={onRetry} variant="outline" className="w-full h-12 text-base font-bold">
              <RotateCcw className="w-4 h-4 mr-2" />
              Reintentar
            </Button>
          )}
          
          <div className="p-6 bg-white rounded-2xl border border-border shadow-sm">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4">¿Necesitas ayuda técnica?</p>
            <a 
              href="tel:1004" 
              className="flex items-center justify-center gap-3 text-primary font-bold text-lg hover:scale-105 transition-transform"
            >
              <Phone className="w-5 h-5" />
              Soporte: 1004
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
