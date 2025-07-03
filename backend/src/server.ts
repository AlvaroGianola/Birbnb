import express, { Application } from "express";

import { registerReservaRoutes } from "./routes/reservaRoutes";
import { registerAlojamientoRoutes } from "./routes/alojamientoRoutes";
import { registerNotificacionRoutes } from "./routes/notificacionRoutes";
import { registerSwaggerRoutes } from "./routes/swaggerRoutes";
import { registerUsuarioRoutes } from "./routes/usuarioRoutes";

import cors from "cors";

export class Server {
	#controllers = {};
	#app: Application;
	port: number;

	constructor(app: Application, port = 3000) {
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
		registerReservaRoutes(this.app, this.getController.bind(this));
		registerAlojamientoRoutes(this.app, this.getController.bind(this));
		registerNotificacionRoutes(this.app, this.getController.bind(this));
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

		this.app.listen(this.port, "0.0.0.0", () => {
			console.log("Server running on port " + this.port);
		});
	}
}
