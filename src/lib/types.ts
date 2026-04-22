import { Timestamp } from "firebase/firestore";

export type ClaimStatus = "En gestión" | "Escalado" | "Resuelto" | "Finalizado" | "Cancelado";

export type TimelineStepState = "completed" | "current" | "pending";

export interface TimelineStep {
  key: string;
  label: string;
  description: string;
  timestamp: Timestamp | null;
  state: TimelineStepState;
}

export interface ClaimNote {
  message: string;
  timestamp: Timestamp;
}

export interface Claim {
  id: string;
  claimId: string;
  customerName: string;
  customerIdMasked: string;
  serviceType: string;
  status: ClaimStatus;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  acceptedResolution: boolean | null;
  resolutionText: string;
  issueDescription: string;
  assignedTeam?: string;
  steps: TimelineStep[];
  notes: ClaimNote[];
  attachments: string[];
}

export interface TokenDoc {
  token: string;
  claimIds: string[];
  createdAt: Timestamp;
  expiresAt: Timestamp;
}
