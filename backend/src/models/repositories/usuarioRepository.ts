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
		return await this.model.findById(id).populate("reservasIDs");
	}

	async findByName(nombre: string): Promise<Usuario> {
		return await this.model.findOne({nombre});
	}

	async save(usuario: Partial<Usuario>): Promise<Usuario> {
		const nuevoUsuario = new this.model(usuario);
		await nuevoUsuario.save();
		return nuevoUsuario.toObject();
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
		return await this.model.find().populate("reservasIDs");
	}
}
