
const TipoUsuario = {
  ANFITRION: "ANFITRION"
};

const Moneda = {
  DOLAR_USA: "USD",
  PESO_ARG: "ARS",
  REALES: "BRL"
};

function ObjectIdMock(hexString) {
  return hexString || Math.random().toString(16).slice(2).padEnd(24, "0");
}

const conWifi = {
  nombre: "Wifi",
  descripcion: "Alojamiento con conexión a internet"
};

const conPileta = {
  nombre: "Pileta",
  descripcion: "Alojamiento con piscina"
};

const alojs = [];

alojs[0] = {
  id: ObjectIdMock("0000000000000000000000"),
  anfitrion: {
    nombre: "pepito",
    email: "pepito@gmail.com",
    tipo: TipoUsuario.ANFITRION
  },
  titulo: "Hotel dosvagos",
  descripcion: "buen hotel",
  precio: 100,
  moneda: Moneda.DOLAR_USA,
  checkIn: "13:00",
  checkOut: "22:00",
  direccion: {
    calle: "pepe",
    numero: 3423,
    ciudad: { nombre: "Buenos Aires", pais: { nombre: "Argentina" } },
    latitud: 41.903889,
    longitud: 12.453056
  },
  capacidad: 4,
  caracteristicas: [conWifi, conPileta],
  imagenes: [process.env.PUBLIC_URL + "/fotos/hotel1.jpg", process.env.PUBLIC_URL + "/fotos/hotel2.jpg"],
  comentarios: []
};


alojs[1] = {
  id: ObjectIdMock("0000000000000000000001"),
  anfitrion: {
    nombre: "maria",
    email: "maria@gmail.com",
    tipo: TipoUsuario.ANFITRION
  },
  titulo: "Casa del Lago",
  descripcion: "Casa tranquila frente al lago",
  precio: 200,
  moneda: Moneda.PESO_ARG,
  checkIn: "15:00",
  checkOut: "21:00",
  direccion: {
    calle: "Lago Azul",
    numero: 101,
    ciudad: { nombre: "Bariloche", pais: { nombre: "Argentina" } },
    latitud: -41.133472,
    longitud: -71.310278
  },
  capacidad: 8,
  caracteristicas: [conWifi],
  imagenes: [process.env.PUBLIC_URL + "/fotos/cabana1.jpg", process.env.PUBLIC_URL + "/fotos/cabana2.jpg"],
  comentarios: []
};

alojs[2] = {
  id: ObjectIdMock(),
  anfitrion: {
    nombre: "joao",
    email: "joao@gmail.com",
    tipo: TipoUsuario.ANFITRION
  },
  titulo: "Depto Copacabana",
  descripcion: "Departamento con vista al mar",
  precio: 300,
  moneda: Moneda.REALES,
  checkIn: "14:00",
  checkOut: "20:00",
  direccion: {
    calle: "Avenida Atlântica",
    numero: 5000,
    ciudad: { nombre: "Rio de Janeiro", pais: { nombre: "Brasil" } },
    latitud: -22.971177,
    longitud: -43.182543
  },
  capacidad: 5,
  caracteristicas: [],
  imagenes: [],
  comentarios: []
};

alojs[3] = {
  id: ObjectIdMock(),
  anfitrion: {
    nombre: "sofia",
    email: "sofia@gmail.com",
    tipo: TipoUsuario.ANFITRION
  },
  titulo: "Cabaña en el Bosque",
  descripcion: "Cabaña rústica rodeada de árboles",
  precio: 150,
  moneda: Moneda.PESO_ARG,
  checkIn: "16:00",
  checkOut: "22:00",
  direccion: {
    calle: "Camino del Bosque",
    numero: 77,
    ciudad: { nombre: "El Bolsón", pais: { nombre: "Argentina" } },
    latitud: -41.9645,
    longitud: -71.5333
  },
  capacidad: 6,
  caracteristicas: [conWifi,conPileta,conPileta,conPileta,conPileta,conPileta,conPileta,conWifi,conWifi,conPileta,conWifi,conPileta,conPileta,conPileta,conPileta,conPileta,conPileta,conWifi,conWifi,conPileta,conWifi,conPileta,conPileta,conPileta,conPileta,conPileta,conPileta,conWifi,conWifi,conPileta,conWifi,conPileta,conPileta,conPileta,conPileta,conPileta,conPileta,conWifi,conWifi,conPileta,conWifi,conPileta,conPileta,conPileta,conPileta,conPileta,conPileta,conWifi,conWifi,conPileta],
  imagenes: [process.env.PUBLIC_URL + "/fotos/cabana1.jpg", process.env.PUBLIC_URL + "/fotos/cabana2.jpg"],
  comentarios: []
};

alojs[4] = {
  id: ObjectIdMock(),
  anfitrion: {
    nombre: "lucas",
    email: "lucas@gmail.com",
    tipo: TipoUsuario.ANFITRION
  },
  titulo: "Loft Palermo",
  descripcion: "Moderno loft en el corazón de Palermo",
  precio: 250,
  moneda: Moneda.DOLAR_USA,
  checkIn: "12:00",
  checkOut: "22:00",
  direccion: {
    calle: "Gorriti",
    numero: 6000,
    ciudad: { nombre: "Buenos Aires", pais: { nombre: "Argentina" } },
    latitud: -34.5895,
    longitud: -58.4302
  },
  capacidad: 2,
  caracteristicas: [conWifi],
  imagenes: [],
  comentarios: []
};

alojs[5] = {
  id: ObjectIdMock(),
  anfitrion: {
    nombre: "ana",
    email: "ana@gmail.com",
    tipo: TipoUsuario.ANFITRION
  },
  titulo: "Hostel Centro",
  descripcion: "Hostel económico en el centro de la ciudad",
  precio: 50,
  moneda: Moneda.PESO_ARG,
  checkIn: "10:00",
  checkOut: "24:00",
  direccion: {
    calle: "San Martín",
    numero: 1234,
    ciudad: { nombre: "Córdoba", pais: { nombre: "Argentina" } },
    latitud: -31.4167,
    longitud: -64.1833
  },
  capacidad: 30,
  caracteristicas: [conPileta],
  imagenes: [],
  comentarios: []
};

alojs[6] = {
  id: ObjectIdMock(),
  anfitrion: {
    nombre: "marco",
    email: "marco@gmail.com",
    tipo: TipoUsuario.ANFITRION
  },
  titulo: "Apartamento Madrid",
  descripcion: "Apartamento céntrico y luminoso",
  precio: 120,
  moneda: Moneda.DOLAR_USA,
  checkIn: "13:00",
  checkOut: "24:00",
  direccion: {
    calle: "Gran Vía",
    numero: 45,
    ciudad: { nombre: "Madrid", pais: { nombre: "España" } },
    latitud: 40.42,
    longitud: -3.705
  },
  capacidad: 3,
  caracteristicas: [conWifi],
  imagenes: [],
  comentarios: []
};

alojs[7] = {
  id: ObjectIdMock(),
  anfitrion: {
    nombre: "emily",
    email: "emily@gmail.com",
    tipo: TipoUsuario.ANFITRION
  },
  titulo: "Tiny House",
  descripcion: "Pequeña casa moderna ideal para parejas",
  precio: 80,
  moneda: Moneda.DOLAR_USA,
  checkIn: "15:00",
  checkOut: "24:00",
  direccion: {
    calle: "Ruta 40",
    numero: 500,
    ciudad: { nombre: "San Martín de los Andes", pais: { nombre: "Argentina" } },
    latitud: -40.1579,
    longitud: -71.3534
  },
  capacidad: 2
};


// src/mocks/mockAlojs.js

export async function getAlojamientosMock(filtros = {}, page = 1, limit = 10) {
  // Simula un retardo de red de 500ms
  await new Promise(resolve => setTimeout(resolve, 5000));

  let resultados = alojs;

  if (filtros.ubicacion) {
    resultados = resultados.filter((a) =>
      a.direccion.ciudad.nombre.toLowerCase().includes(filtros.ubicacion.toLowerCase())
    );
  }

  if (filtros.precioMin) {
    resultados = resultados.filter((a) => a.precio >= Number(filtros.precioMin));
  }

  if (filtros.precioMax) {
    resultados = resultados.filter((a) => a.precio <= Number(filtros.precioMax));
  }

  if (filtros.huespedes) {
    resultados = resultados.filter((a) => a.capacidad >= Number(filtros.huespedes));
  }

  const totalPaginas = Math.ceil(resultados.length / limit);
  const desde = (page - 1) * limit;
  const hasta = desde + limit;

  return {
    data: { // <-- simulamos un objeto "response" con propiedad data
      alojamientos: resultados.slice(desde, hasta),
      totalPaginas,
    }
  };
}
