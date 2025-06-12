import request from "supertest"
import { buildTestServer } from "./utils/server.js"
import { describe, expect, jest, test } from "@jest/globals"
import { Usuario, TipoUsuario } from "../../src/models/entities/Usuario.js"
import { Alojamiento, Moneda } from "../../src/models/entities/Alojamiento.js"
import { Pais } from "../../src/models/entities/Pais.js"
import { Ciudad } from "../../src/models/entities/Ciudad.js"
import { Direccion } from "../../src/models/entities/Direccion.js"
import { FactoryNotificacion, Notificacion } from "../../src/models/entities/Notificacion.js"
import { EstadoReserva, Reserva } from "../../src/models/entities/Reserva.js"
import { RangoFechas } from "../../src/models/entities/RangoFechas.js"
import { NotificacionService } from "../../src/services/notificacionService.js"
import { NotificacionRepository } from "../../src/models/repositories/notificacionRepository.js"
import { NotificacionController } from "../../src/controllers/notificacionController.js"
import { ObjectId } from "mongodb"

import { registerNotificacionRoutes } from "../../src/routes/notificacionRoutes"



const server = buildTestServer()

registerNotificacionRoutes(server.app, server.getController.bind(server));

const usuarioJuan = new Usuario(new ObjectId("000000000000000000000002"),"Juan", "juan@gmail.com", TipoUsuario.HUESPED)


const pais = new Pais("Argentina");
const ciudad = new Ciudad("Buenos Aires", pais);
const direccion = new Direccion("Calle Falsa", 123, ciudad, -34, -58.3816);
const anfitrion = new Usuario(new ObjectId() ,"Gaspar", "gaspi845", TipoUsuario.ANFITRION);
const alojamiento = new Alojamiento(
    new ObjectId(),
    anfitrion,
    "Casa de Gaspi",
    "Casa de Gaspar",
    200,
    Moneda.DOLAR_USA,
    "14:00",
    "12:00",
    direccion,
    4
);

const rangoFechas1 = new RangoFechas(
    new Date("2025-10-01"),
    new Date("2025-10-05")
);

const reserva = new Reserva(new ObjectId(),usuarioJuan, 2, alojamiento, rangoFechas1, EstadoReserva.CONFIRMADA, 200);

const notificacionDeJuan = FactoryNotificacion.crearSegunReserva(reserva, "");
notificacionDeJuan.id = new ObjectId("000000000000000000000001");

const notificacionLeidaDeJuan = FactoryNotificacion.crearSegunReserva(reserva, "");
notificacionLeidaDeJuan.leida = true;

// Mockeo del repository de notificacion
const notificacionRepository: jest.Mocked<NotificacionRepository> = {
    findById: jest.fn<(id: any) => Promise<Notificacion>>((id) => {
        return Promise.resolve(notificacionDeJuan);
    }),
    findAll: jest.fn<(filters: any) => Promise<Notificacion[]>>((filter) => {
        let notificaciones: Notificacion[] = []; // Default a lista vacía
        
        if (filter.leida === null || filter.leida === undefined) {
            notificaciones = [notificacionDeJuan, notificacionLeidaDeJuan];
        }

        const leidaStr = String(filter.leida).toLowerCase();

        if (filter.leida === true || leidaStr === "true") {
            notificaciones = [notificacionLeidaDeJuan];
        }

        if (filter.leida === false || leidaStr === "false") {
            notificaciones = [notificacionDeJuan];
        }

        return Promise.resolve(notificaciones);
    }),
    save: jest.fn<(id: any) => Promise<Notificacion>>((id) => {
        return Promise.resolve(notificacionDeJuan);
    }),
    model: {},
}

const notificacionService = new NotificacionService(notificacionRepository);
const notificationController = new NotificacionController(notificacionService);


server.setController(NotificacionController, notificationController);


registerNotificacionRoutes(server.app, server.getController.bind(server));

describe("GET y PATCH /notificaciones/", () => {
    beforeEach(() => {
        // Manualmente seteo esto porque en los test los modifico
        notificacionDeJuan.leida = false
        notificacionLeidaDeJuan.leida = true;
    });
    test("Obtener una notificación con una id espefícica", async () => {
        const response = await request(server.app)
            .get("/notificaciones/000000000000000000000001");

        expect(response.status).toBe(200);
        expect(response.body.id).toBe("000000000000000000000001");


    });
    test("La notificacion no está leida", async () => {
        const response = await request(server.app)
            .get("/notificaciones/000000000000000000000001");

        expect(response.status).toBe(200);
        expect(response.body.leida).toBeFalsy();


    });
    test("Leer una notificación", async () => {
        const response = await request(server.app)
            .patch("/notificaciones/000000000000000000000001")
            .send({
                leida: true
            })

        expect(response.status).toBe(200);
        expect(response.body.leida).toBeTruthy();

    })
})


describe("GET /usuarios/2/notificaciones", () => {
    beforeEach(() => {
        // Manualmente seteo esto porque en los test los modifico
        notificacionDeJuan.leida = false
        notificacionLeidaDeJuan.leida = true;
    });
    test("Obtener todas las notificaciones de Juan", async () => {
        const response = await request(server.app)
            .get("/usuarios/000000000000000000000002/notificaciones");

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(2);
    });

    test("Obtener notificaciones leidas de Juan", async () => {
        const response = await request(server.app)
            .get("/usuarios/000000000000000000000002/notificaciones?leida=true");

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(1);
        expect(response.body[0].leida).toBeTruthy();
    });

    test("Obtener notificaciones NO leidas de Juan", async () => {
        const response = await request(server.app)
            .get("/usuarios/000000000000000000000002/notificaciones?leida=false");

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(1);
        expect(response.body[0].leida).toBeFalsy();
    })
})