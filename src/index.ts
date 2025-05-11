import { ReservaController } from "controllers/reservaController";
import { ReservaRepository } from "models/repositories/reservaRepository";

import { Server } from "server";

import dotenv from "dotenv";
import express from "express";
import { ReservaService } from "services/reservaService";

dotenv.config();

const app = express();
const port: number = parseInt(process.env.SERVER_PORT || "3000");
const server = new Server(app, port);

// Configuración de dependencias
const reservaRepo = new ReservaRepository();
const reservaService = new ReservaService(reservaRepo);
const reservaController = new ReservaController(reservaService);

// Registro del controlador en el servidor
server.setController(ReservaController, reservaController);

// Configuración de rutas y lanzamiento
server.configureRoutes();
server.launch();
