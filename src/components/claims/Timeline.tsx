"use client";

import { TimelineStep } from "@/lib/types";
import { Check, Clock, Activity } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface TimelineProps {
  steps: TimelineStep[];
  currentProgress?: string;
}

export function ClaimTimeline({ steps, currentProgress }: TimelineProps) {
  return (
    <div className="relative space-y-8 py-4">
      {steps.map((step, idx) => {
        const isLast = idx === steps.length - 1;
        const isCompleted = step.state === "completed";
        const isCurrent = step.state === "current";
        const isPending = step.state === "pending";

        return (
          <div key={step.key} className="relative flex gap-4">
            {/* Connector Line */}
            {!isLast && (
              <div 
                className={cn(
                  "absolute left-[1.125rem] top-8 w-[2px] h-[calc(100%+0.5rem)]",
                  isCompleted ? "bg-primary" : "bg-muted"
                )}
              />
            )}

            {/* Step Icon */}
            <div className="relative z-10 flex flex-col items-center">
              <div 
                className={cn(
                  "w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all duration-300",
                  isCompleted && "bg-primary border-primary text-white shadow-md",
                  isCurrent && "bg-white border-primary text-primary shadow-lg scale-110",
                  isPending && "bg-white border-muted text-muted-foreground"
                )}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5" />
                ) : isCurrent ? (
                  <Clock className="w-5 h-5 animate-pulse" />
                ) : (
                  <div className="w-2 h-2 rounded-full bg-muted-foreground" />
                )}
              </div>
            </div>

            {/* Step Content */}
            <div className="flex-1 pt-1 pb-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <div className="flex items-center gap-3">
                  <h4 className={cn(
                    "font-semibold text-base transition-colors",
                    isCurrent ? "text-primary text-lg" : isPending ? "text-muted-foreground" : "text-foreground"
                  )}>
                    {step.label}
                  </h4>
                  {isCurrent && currentProgress && (
                    <div className="flex items-center gap-1 px-2 py-0.5 bg-primary/10 text-primary rounded-full border border-primary/20">
                      <Activity className="w-3 h-3" />
                      <span className="text-[10px] font-black">{currentProgress}</span>
                    </div>
                  )}
                </div>
                {step.timestamp && (
                  <span className="text-xs text-muted-foreground font-medium">
                    {format(step.timestamp.toDate(), "d MMM, HH:mm", { locale: es })}
                  </span>
                )}
              </div>
              <p className={cn(
                "text-sm mt-1 leading-relaxed",
                isPending ? "text-muted-foreground/60" : "text-muted-foreground"
              )}>
                {step.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
