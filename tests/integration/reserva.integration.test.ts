// tests/integration/reserva.integration.test.ts


import request from "supertest";
import { Server } from "../../src/server.js"; // Asegúrate de que la ruta sea correcta
import { ReservaService } from "../../src/services/reservaService.js";
import { ReservaRepository } from "../../src/models/repositories/reservaRepository.js";
import { buildTestApp } from "./utils/server.js";
import { NotificacionService } from "../../src/services/notificacionService.js";
import { AlojamientoService } from "../../src/services/alojamientoService.js";
import{jest} from "@jest/globals";
import {ObjectId} from "mongodb";
import { EstadoReserva } from "../../src/models/entities/Reserva.js";
import { Direccion } from "../../src/models/entities/Direccion.js";
import { Ciudad } from "../../src/models/entities/Ciudad.js";
import { Pais } from "../../src/models/entities/Pais.js";
import { Usuario, TipoUsuario } from "../../src/models/entities/Usuario.js";
import { Alojamiento, Moneda } from "../../src/models/entities/Alojamiento.js";
import { RangoFechas } from "../../src/models/entities/RangoFechas.js";
import { Reserva } from "../../src/models/entities/Reserva.js";
import { FactoryNotificacion } from "models/entities/Notificacion.js";




// MOCKEOS


jest.mock("../../src/services/notificacionService");
jest.mock("../../src/services/alojamientoService");


const app = buildTestApp();




const direc1 = new Direccion(
   "Calle Falsa",
   123,
   new Ciudad("Buenos Aires", new Pais("Argentina")),
   -34,
   -58.3816
);
const gaspi = new Usuario(
   new ObjectId(),
   "Gaspar",
   "gaspi845",
   TipoUsuario.ANFITRION
);
const huesped1 = new Usuario(
   new ObjectId(),
   "Huesped 1",
   "mailhuesped",
   TipoUsuario.HUESPED
);
const aloj1 = new Alojamiento(
   new ObjectId(),
   gaspi,
   "Casa de Gaspi",
   "Casa de Gaspar",
   200,
   Moneda.DOLAR_USA,
   "14:00",
   "12:00",
   direc1,
   4
);
const rangoFechas1 = new RangoFechas(
   new Date("2025-10-01"),
   new Date("2025-10-05")
);
const reserva1 = new Reserva(
   new ObjectId("000000000000000000000000"),
   huesped1,
   2,
   aloj1,
   rangoFechas1,
   EstadoReserva.PENDIENTE,
   200
);
const notificacion= FactoryNotificacion.crearSegunReserva(reserva1,"Mensaje de prueba");


const reservaRepository = {
   findById: jest.fn().mockResolvedValue([{
   _id: "000000000000000000000000",
   fechaAlta: new Date(),
   huespedReservador: huesped1,
   cantHuespedes: 2,
   alojamiento: aloj1,
   rangoFechas: rangoFechas1,
   estado: EstadoReserva.PENDIENTE,
   precioPorNoche: 200
   }]),
   create: jest.fn().mockResolvedValue({
	   _id: "000000000000000000000001",
	   ...reserva1
   }),
   delete: jest.fn().mockResolvedValue({
	   _id: "000000000000000000000001",
	   ...reserva1
   }),
   update: jest.fn().mockResolvedValue({
	   _id: "000000000000000000000001",
	   ...reserva1,
	   estado: EstadoReserva.CANCELADA
	      }),
   findByUsuario: jest.fn().mockResolvedValue([{
	   _id: "000000000000000000000001",
	   fechaAlta: new Date(),
	   huespedReservador: huesped1,
	   cantHuespedes: 2,
	   alojamiento: aloj1,
	   rangoFechas: rangoFechas1,
	   estado: EstadoReserva.PENDIENTE,
	   precioPorNoche: 200
   }])
}


describe("Test integración de /reservas", () => {
   beforeEach(() => {
       jest.clearAllMocks();
   });


   test("POST /reservas", async () => {
       const response = await request(app)
           .post("/reservas")
           .send({reserva1});
       expect(response.status).toBe(200);
       expect(response.body._id).toBeDefined();
       expect(ReservaRepository.prototype.create).toHaveBeenCalled();
   });
   test("GET /reservas/:id", async () => {
       const response = await request(app).get("/reservas/000000000000000000000000");
       expect(response.status).toBe(200);
       expect(response.body._id).toBe("000000000000000000000000");
       expect(ReservaRepository.prototype.findById).toHaveBeenCalledWith("000000000000000000000000");
   });
});




describe("Test integración de /reservas", () => {
   beforeAll(() => {
       const notificacionService = new NotificacionService(notificacionRepository);
       const alojamientoService = new AlojamientoService(alojamientoRepository);
       const reservaService = new ReservaService(reservaRepository, alojamientoService, notificacionService);
       const server = new Server(app, 3000);
       server.setController(ReservaService, reservaService);
       server.setController(NotificacionService, notificacionService);
       server.setController(AlojamientoService, alojamientoService);
       server.configureRoutes();
       server.launch();
  
   });
});


   test("POST /reservas crea una reserva", async () => {
       const response = await request(app)
           .post("/reservas")
           .send({ ...reserva1 });
       expect(response.status).toBe(200);
       expect(response.body._id).toBe("123");
       expect(ReservaRepository.prototype.create).toHaveBeenCalled();
   });


   test("GET /reservas/:id devuelve una reserva por ID", async () => {
       const response = await request(app).get("/reservas/123");
       expect(response.status).toBe(200);
       expect(response.body._id).toBe("123");
   });


   test("DELETE /reservas/:id elimina una reserva", async () => {
       const response = await request(app).delete("/reservas/123");
       expect(response.status).toBe(200);
       expect(response.body._id).toBe("123");
   });


   test("GET /reservas/usuario/:id devuelve reservas de un usuario", async () => {
       const response = await request(app).get("/reservas/usuario/456");
       expect(response.status).toBe(200);
       expect(response.body.length).toBe(1);
   });


   test("PUT /reservas/:id cancela una reserva", async () => {
       const response = await request(app)
           .put("/reservas/123")
           .send({ ...reserva1, estado: "CANCELADA" });
       expect(response.status).toBe(200);
       expect(response.body._id).toBe("123");
       expect(ReservaRepository.prototype.update).toHaveBeenCalled();
   });






