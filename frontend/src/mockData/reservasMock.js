import { alojamientos } from "./alojamientosMock";

export const reservasMock = [
  {
    id: "1",
    fechaAlta: "2025-07-01T10:00:00.000Z",
    huespedReservador: "Juan Pérez",
    cantHuespedes: 2,
    alojamiento: "Departamento en centro de Palermo",
    alojamientoId: "1",
    rangoFechas: {
      fechaInicio: "2025-07-10",
      fechaFin: "2025-07-15"
    },
    estado: "CONFIRMADA",
    precioPorNoche: 22000
  },
  {
    id: "2",
    fechaAlta: "2025-06-20T14:30:00.000Z",
    huespedReservador: "Juan Pérez",
    cantHuespedes: 1,
    alojamiento: "Studio moderno en Recoleta",
    alojamientoId: "2", 
    rangoFechas: {
      fechaInicio: "2025-08-01",
      fechaFin: "2025-08-03"
    },
    estado: "PENDIENTE",
    precioPorNoche: 21000
  },
  {
    id: "3",
    fechaAlta: "2025-06-10T09:00:00.000Z",
    huespedReservador: "Juan Pérez",
    cantHuespedes: 4,
    alojamiento: "Departamento con vista al río",
    alojamientoId: "3",
    rangoFechas: {
      fechaInicio: "2025-09-10",
      fechaFin: "2025-09-20"
    },
    estado: "CANCELADA",
    precioPorNoche: 25000
  }
];