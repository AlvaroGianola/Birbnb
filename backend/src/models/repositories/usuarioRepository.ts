// src/repositories/UsuarioRepository.ts

import { usuarioModel } from "../schemas/usuarioSchema.js";
import { Usuario } from "../entities/Usuario.js";
import { Model } from "mongoose";

export class UsuarioRepository {
	model: Model<any>;

	constructor() {
		this.model = usuarioModel;
	}

	async findById(id: string): Promise<Usuario> {
		return await this.model.findById(id);
	}

	async findByName(nombre: string): Promise<Usuario> {
		return await this.model.findOne({ nombre });
	}

	async save(usuario: Usuario): Promise<Usuario> {
		if (usuario.id) {
			const usuarioActualizado = await this.model.findByIdAndUpdate(
				usuario.id,
				usuario,
				{ new: true, runValidators: true }
			);

			return usuarioActualizado;
		} else {
			const nuevoUsuario = new this.model(usuario);
			const usuarioGuardado = await nuevoUsuario.save();

			return usuarioGuardado;
		}
	}

	async borrar(id: string): Promise<Usuario> {
		const eliminado = await this.model.findByIdAndDelete(id);
		return eliminado?.toObject();
	}

	async update(id: string, data: Partial<Usuario>): Promise<Usuario> {
		const actualizado = await this.model.findByIdAndUpdate(id, data, {
			new: true
		});
		return actualizado.toObject();
	}

	async findAll(): Promise<Usuario[]> {
		return await this.model.find();
	}
}
