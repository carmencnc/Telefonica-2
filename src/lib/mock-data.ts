import { Timestamp } from "firebase/firestore";
import { Claim, TokenDoc } from "./types";

export const MOCK_TOKEN: TokenDoc = {
  token: "abc123",
  claimIds: ["847291", "938271"],
  createdAt: Timestamp.now(),
  expiresAt: new Timestamp(Timestamp.now().seconds + 3600 * 24 * 7, 0), // 7 days from now
};

export const MOCK_CLAIMS: Claim[] = [
  {
    id: "847291",
    claimId: "847291",
    customerName: "Juan Pérez",
    customerIdMasked: "*******456A",
    serviceType: "Cancelar servicio de fibra",
    status: "En gestión",
    createdAt: new Timestamp(Timestamp.now().seconds - 86400 * 2, 0),
    updatedAt: new Timestamp(Timestamp.now().seconds - 3600 * 4, 0),
    acceptedResolution: null,
    resolutionText: "",
    issueDescription: "Cortes intermitentes en la conexión durante las tardes. El cliente solicita la baja total si no se soluciona en 48h.",
    steps: [
      { key: "En gestión", label: "En gestión", description: "El equipo está revisando tu caso", timestamp: new Timestamp(Timestamp.now().seconds - 86400 * 2, 0), state: "current" },
      { key: "Escalado", label: "Escalado", description: "El caso requiere revisión adicional", timestamp: null, state: "pending" },
      { key: "Resuelto", label: "Resuelto", description: "Se ha propuesto una resolución", timestamp: null, state: "pending" },
      { key: "Finalizado", label: "Finalizado", description: "Has aceptado la resolución", timestamp: null, state: "pending" },
    ],
    notes: [
      { message: "Se ha asignado el caso al equipo de soporte.", timestamp: new Timestamp(Timestamp.now().seconds - 86400 * 1.5, 0) },
      { message: "Estamos realizando pruebas en el nodo local.", timestamp: new Timestamp(Timestamp.now().seconds - 3600 * 4, 0) }
    ],
    attachments: []
  },
  {
    id: "938271",
    claimId: "938271",
    customerName: "Juan Pérez",
    customerIdMasked: "*******456A",
    serviceType: "Aplicar promoción de fidelización",
    status: "Resuelto",
    createdAt: new Timestamp(Timestamp.now().seconds - 86400 * 5, 0),
    updatedAt: new Timestamp(Timestamp.now().seconds - 3600 * 2, 0),
    acceptedResolution: null,
    resolutionText: "Se ha aplicado un descuento del 15% en su próxima factura por las molestias ocasionadas y un bono de 50GB extra.",
    issueDescription: "El cliente reclama una promoción que no se le aplicó en el último ciclo de facturación a pesar de tener compromiso de permanencia.",
    steps: [
      { key: "En gestión", label: "En gestión", description: "El equipo está revisando tu caso", timestamp: new Timestamp(Timestamp.now().seconds - 86400 * 5, 0), state: "completed" },
      { key: "Escalado", label: "Escalado", description: "El caso requiere revisión adicional", timestamp: new Timestamp(Timestamp.now().seconds - 86400 * 3, 0), state: "completed" },
      { key: "Resuelto", label: "Resuelto", description: "Se ha propuesto una resolución", timestamp: new Timestamp(Timestamp.now().seconds - 3600 * 2, 0), state: "current" },
      { key: "Finalizado", label: "Finalizado", description: "Has aceptado la resolución", timestamp: null, state: "pending" },
    ],
    notes: [
      { message: "Comprobando registros de llamadas internacionales.", timestamp: new Timestamp(Timestamp.now().seconds - 86400 * 4, 0) },
      { message: "Se confirma error administrativo. Procedemos con la resolución.", timestamp: new Timestamp(Timestamp.now().seconds - 3600 * 2, 0) }
    ],
    attachments: []
  }
];
