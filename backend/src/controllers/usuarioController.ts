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

    async findAll(req, res) {
        const usuarios = await this.usuarioService.findAll()
        res.json(usuarios)
    }

    async crearUsuario(req, res) {
        const usuario = await this.usuarioService.crearUsuario(req.body)
        res.json(usuario)
    }

}
