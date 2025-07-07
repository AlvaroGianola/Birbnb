import { Application } from "express";
import { UsuarioController } from "../controllers/usuarioController.js";
import { errorHandler } from "../middlewares/ErrorHandler.js";

export function registerUsuarioRoutes(app: Application, getController) {
    app.post("/login", async (req, res, next) => {
        try {
            await getController(UsuarioController).login(
                req,
                res
            );
        } catch (error) {
            next(error);
        }
    });

    app.get("/usuarios", async (req, res, next) => {
        try {
            await getController(UsuarioController).findAll(
                req,
                res
            );
        } catch (error) {
            next(error);
        }
    });

    app.post("/usuarios", async (req, res, next) => {
        try {
            await getController(UsuarioController).crearUsuario(
                req,
                res
            );
        } catch (error) {
            next(error);
        }
    });

    app.use("/usuarios", errorHandler);
}