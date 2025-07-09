import { NotFoundError } from "../errors/PrimitiveErrors";
import { TipoUsuario, Usuario } from "../models/entities/Usuario";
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

    async findByIdKeycloak(idKeycloak: string): Promise<Usuario> {
        const usuario: Usuario = await this.usuarioRepository.findByIdKeycloak(idKeycloak)
        if (!usuario) {
            throw new NotFoundError("Usuario no encontrado");
        }

        return usuario;
    }

    async findOrCreateByKeycloakAuth(keyCloakAuth: any): Promise<Usuario> {
        let usuario: Usuario = await this.usuarioRepository.findByIdKeycloak(keyCloakAuth.sub);
        if (!usuario) {
            usuario = new Usuario(
                keyCloakAuth.name,
                keyCloakAuth.email,
                keyCloakAuth.tipo || TipoUsuario.HUESPED
            );
            usuario.idKeycloak = keyCloakAuth.sub;
            usuario = await this.usuarioRepository.save(usuario)
        }

        return usuario;
    }

    async findAll() {
        const usuarios = await this.usuarioRepository.findAll()
        return usuarios.map((u) => this.toDTO(u))
    }

    async crearUsuario(body) {
        const usuario = new Usuario(body.nombre, body.email, body.tipo)

        const nuevoUsuario = await this.usuarioRepository.save(usuario)

        return this.toDTO(nuevoUsuario)
    }

    async findById(id: any): Promise<Usuario> {
        const usuario: Usuario = await this.usuarioRepository.findById(id);

        if (!usuario) {
            throw new NotFoundError("Usuario no encontrado");
        }

        return usuario;
    }

    toDTO(usuario: Usuario) {
        return {
            id: usuario.id,
            nombre: usuario.nombre,
            email: usuario.email,
            tipo: usuario.tipo
        }
    }

}
