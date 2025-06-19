import { NotFoundError } from "../errors/PrimitiveErrors";
import { Usuario } from "../models/entities/Usuario";
import { UsuarioRepository } from "../models/repositories/usuarioRepository";

export class UsuarioService {
    usuarioRepository: UsuarioRepository;

    constructor(usuarioRepository: UsuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    async findByName(name: any): Promise<any> {
        const usuario: Usuario =
            await this.usuarioRepository.findByName(name);

        if (!usuario) {
            throw new NotFoundError("Usuario no encontrado");
        }

        return usuario;
    }


}
