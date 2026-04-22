"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Claim, ClaimStatus, TimelineStep } from "@/lib/types";
import { ClaimsList } from "@/components/claims/ClaimsList";
import { ClaimDetail } from "@/components/claims/ClaimDetail";
import { LoadingSpinner } from "@/components/claims/LoadingSpinner";
import { ErrorScreen } from "@/components/claims/ErrorScreen";
import { MOCK_TOKEN, MOCK_CLAIMS } from "@/lib/mock-data";
import { Timestamp } from "firebase/firestore";

function HomeContent() {
  const searchParams = useSearchParams();
  const tokenParam = searchParams.get("token");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [claims, setClaims] = useState<Claim[]>([]);
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);
  const [view, setView] = useState<"list" | "detail">("list");
  const [isDemo, setIsDemo] = useState(false);

  const loadDemoData = () => {
    setLoading(true);
    setTimeout(() => {
      setClaims(MOCK_CLAIMS);
      setIsDemo(true);
      setError(null);
      if (MOCK_CLAIMS.length === 1) {
        setSelectedClaim(MOCK_CLAIMS[0]);
        setView("detail");
      } else {
        setView("list");
      }
      setLoading(false);
    }, 500);
  };

  useEffect(() => {
    async function validateAndFetch() {
      setLoading(true);
      setError(null);

      // Si hay un token en la URL, intentamos validar
      if (tokenParam) {
        await new Promise(resolve => setTimeout(resolve, 800));
        if (tokenParam === MOCK_TOKEN.token) {
          setClaims(MOCK_CLAIMS);
          if (MOCK_CLAIMS.length === 1) {
            setSelectedClaim(MOCK_CLAIMS[0]);
            setView("detail");
          } else {
            setView("list");
          }
        } else {
          setError("El código de acceso no es válido. ¿Quieres usar el modo demo?");
        }
      } else {
        // Si no hay token, mostramos error con opción a demo
        setError("No se ha detectado un token de acceso.");
      }
      
      setLoading(false);
    }

    validateAndFetch();
  }, [tokenParam]);

  const handleUpdateStatus = async (id: string, accept: boolean) => {
    setClaims(prev => prev.map(c => {
      if (c.id === id) {
        const newStatus: ClaimStatus = accept ? "Finalizado" : "Cancelado";
        const newTimestamp = Timestamp.now();
        
        const updatedSteps: TimelineStep[] = c.steps.map(step => {
          if (step.key === "Resuelto") return { ...step, state: "completed" as const };
          if (step.key === "Finalizado") {
            return { 
              ...step, 
              label: newStatus, 
              description: accept ? "Has aceptado la resolución" : "El proceso ha sido cancelado",
              state: "current" as const,
              timestamp: newTimestamp
            };
          }
          return step;
        });

        const updatedClaim = {
          ...c,
          status: newStatus,
          acceptedResolution: accept,
          updatedAt: newTimestamp,
          steps: updatedSteps,
          notes: [
            { message: `Cliente ha ${accept ? 'ACEPTADO' : 'RECHAZADO'} la propuesta.`, timestamp: newTimestamp },
            ...c.notes
          ]
        };

        if (selectedClaim?.id === id) {
          setSelectedClaim(updatedClaim);
        }
        return updatedClaim;
      }
      return c;
    }));
  };

  if (loading) return <LoadingSpinner />;
  
  if (error && !isDemo) {
    return (
      <ErrorScreen 
        message={error} 
        onRetry={() => window.location.reload()} 
        onDemoAccess={loadDemoData}
      />
    );
  }

  return (
    <main className="min-h-screen bg-background pb-10">
      <header className="bg-white border-b sticky top-0 z-30 shadow-sm">
        <div className="max-w-2xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-lg">R</span>
            </div>
            <span className="font-black text-xl tracking-tight">Reclamaciones Telco</span>
          </div>
          <div className="flex items-center gap-3">
            {(isDemo || !tokenParam) && (
              <span className="text-[9px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter">
                Modo Demo
              </span>
            )}
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest border border-muted px-2 py-1 rounded">
              Portal Cliente
            </div>
          </div>
        </div>
      </header>

      {view === "list" && (
        <ClaimsList 
          claims={claims} 
          onSelect={(claim) => {
            setSelectedClaim(claim);
            setView("detail");
          }} 
        />
      )}

      {view === "detail" && selectedClaim && (
        <ClaimDetail 
          claim={selectedClaim} 
          onBack={claims.length > 1 ? () => setView("list") : undefined} 
          onUpdateStatus={handleUpdateStatus}
        />
      )}
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <HomeContent />
    </Suspense>
  );
}
