import { ValidationError } from "../errors/PrimitiveErrors";
import { UsuarioService } from "../services/usuarioService";

export class UsuarioController {
    usuarioService: UsuarioService;

    constructor(usuarioService: UsuarioService) {
        this.usuarioService = usuarioService;
    }

    async login(req, res) {

        if (!req.body.nombre) {
            throw new ValidationError("Nombre de usuario incorrecto")
        }

        const usuario = await this.usuarioService.findByName(req.body.nombre);
        res.json({ id: usuario.id });
    }

}
