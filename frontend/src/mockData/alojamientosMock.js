export const alojamientos = [
  {
    id: "1",
    nombre: "Departamento en centro de Palermo",
    descripcion:
      "Amplio y luminoso departamento ubicado en el corazón de Palermo Soho. Ideal para parejas o viajeros que buscan comodidad, estilo y cercanía a bares, restaurantes y transporte público.",
    precioPorNoche: 22000,
    moneda: 0, //DOLAR_USA
    cantHuespedesMax: 3,
    horarioCheckIn: "10:00",
    horarioCheckOut: "12:00",
    fotos: [
        "/images/alojamiento1.jpg",
        "/images/alojamiento2.jpg",
        "/images/alojamiento3.jpg"
    ],
    caracteristicas: [0, 3] //WIFI, ESTACIONAMIENTO
  },
  {
    id: "2",
    nombre: "Studio moderno en Recoleta",
    descripcion:
      "Moderno monoambiente totalmente equipado, perfecto para estadías cortas o largas. A pocas cuadras del Cementerio de Recoleta y del centro comercial Patio Bullrich.",
    precioPorNoche: 21000,
    moneda: 1, //PESO_ARG
    cantHuespedesMax: 2,
    horarioCheckIn: "14:00",
    horarioCheckOut: "11:00",
    fotos: [
        "/images/alojamiento1.jpg",
        "/images/alojamiento2.jpg"    
      ],
    caracteristicas: [0, 1, 2] //WIFI, PISCINA, MASCOTAS
  },
  {
    id: "3",
    nombre: "Departamento con vista al río",
    descripcion:
      "Disfrutá de una vista privilegiada al río desde este departamento en el piso 10. A minutos del centro, con cochera y amenities como pileta y gimnasio.",
    precioPorNoche: 25000,
    moneda: 2, //REALES
    cantHuespedesMax: 4,
    horarioCheckIn: "10:00",
    horarioCheckOut: "10:00",
    fotos: [
        "/images/alojamiento1.jpg"
    ],
    caracteristicas: [0, 1, 2, 3] //WIFI, PISCINA, MASCOTAS, ESTACIONAMIENTO
  }
];

export const MONEDAS = {
  0: "USD",
  1: "ARS",
  2: "BRL"
};

export const CARACTERISTICAS = {
  0: "WIFI",
  1: "PISCINA",
  2: "MASCOTAS",
  3: "ESTACIONAMIENTO"
};