import express, { Application } from "express";

import { registerReservaRoutes } from "./routes/reservaRoutes.js";
import { registerAlojamientoRoutes } from "./routes/alojamientoRoutes.js";
import { registerNotificacionRoutes } from "./routes/notificacionRoutes.js";
import { registerSwaggerRoutes } from "./routes/swaggerRoutes.js";
import { registerUsuarioRoutes } from "./routes/usuarioRoutes.js";

import cors from "cors";
import { plantarAlojamientoSeeds } from "./seeds/seederAlojamiento.js";

export class Server {
	#controllers = {};
	#app: Application;
	port: number;
	adapterJwtCheck;

	constructor(app: Application, port = 3000, adapterJwtCheck) {
		this.#app = app;
		this.port = port;
		this.#app.use(express.json());
		this.app.use(
			cors({
				origin: "*",
				methods: "*",
				allowedHeaders: "*"
			})
		);
		this.adapterJwtCheck = adapterJwtCheck;
	}

	get app() {
		return this.#app;
	}

	setController(controllerClass, controller) {
		this.#controllers[controllerClass.name] = controller;
	}

	getController(controllerClass) {
		const controller = this.#controllers[controllerClass.name];
		if (!controller) {
			throw new Error("Controller missing for the given route.");
		}
		return controller;
	}

	configureRoutes() {
		registerReservaRoutes(
			this.app,
			this.getController.bind(this),
			this.adapterJwtCheck
		);
		registerAlojamientoRoutes(this.app, this.getController.bind(this));
		registerNotificacionRoutes(
			this.app,
			this.getController.bind(this),
			this.adapterJwtCheck
		);
		registerUsuarioRoutes(this.#app, this.getController.bind(this));
		registerSwaggerRoutes(this.app);
	}

	launch() {
		this.app.get("/healthcheck", (req, res) => {
			// res.send("Hello world !")
			res.json({
				status: "ok",
				timestamp: new Date().toISOString()
			});
		});

		this.app.post("/seed-it", async (req, res) => {
			await plantarAlojamientoSeeds();
			res.send(
				"La base de datos fue sembrada con alojamientos de prueba !"
			);
		});

		this.app.listen(this.port, "0.0.0.0", () => {
			console.log("Server running on port " + this.port);
		});
	}
}
