import request from "supertest"
import {buildTestServer} from "./utils/server.js"
import { describe, expect, jest, test } from "@jest/globals"
import {Usuario, TipoUsuario } from "../../src/models/entities/Usuario.js"


const server = buildTestServer()

server.configureRoutes()

const usuarioJuan = new Usuario("Juan", "juan@gmail.com", TipoUsuario.HUESPED)

const notificacionRepository = {
    findById: jest.fn().mockImplementation((id) => {
        return true;
    }) 
}

