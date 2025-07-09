import { AlojamientoRepository } from "../models/repositories/alojamientoRepository.js";
import {
	AlojamientoFilter,
	Pagination
} from "../controllers/alojamientoController.js";
import { Alojamiento, Caracteristica } from "../models/entities/Alojamiento.js";
import { Reserva } from "../models/entities/Reserva.js";
import { RangoFechas } from "../models/entities/RangoFechas.js";
import { InvalidPageOffsetError } from "../errors/InvalidPageOffsetError.js";
import { NotFoundError } from "../errors/PrimitiveErrors.js";

export class AlojamientoService {
	alojamientoRepository: AlojamientoRepository;

	constructor(alojamientoRepository: AlojamientoRepository) {
		this.alojamientoRepository = alojamientoRepository;
	}

	async create(alojamiento: Alojamiento) {
		const { nombre } = alojamiento;
		if (!nombre || nombre.trim() === "") {
			throw new Error("El nombre del alojamiento es obligatorio.");
		}

		const alojamientoGuardado =
			await this.alojamientoRepository.save(alojamiento);
		if (!alojamientoGuardado) {
			throw new Error("Error al guardar el alojamiento.");
		}
		return this.toDTO(alojamientoGuardado);
	}

	async findAll(filter: AlojamientoFilter = {}, pagination: Pagination) {
		const page = pagination.page;
		const limit = pagination.limit;
		const _offset = (page - 1) * limit; // indice por donde empieza a tomar datos

		const listaAlojamientos =
			await this.alojamientoRepository.findAll(filter);
		const listaAlojamientosDTO = listaAlojamientos.map((alojamiento) =>
			this.toDTO(alojamiento)
		);

		const total = listaAlojamientosDTO.length;
		const total_pages = Math.ceil(total / limit);

		// si el indice offset se sale de la lista...
		if (_offset > total) {
			throw new InvalidPageOffsetError(
				"Offset is out of range. Total items: " + total
			);
		}

		// traer desde el indice indicado por offset y desde ahi tomamos los datos hasta el punto que el limite maximo define
		const paginaDeListaAlojamientosDTO = listaAlojamientosDTO.slice(
			_offset,
			_offset + limit
		);

		return {
			page: page,
			per_page: limit,
			total: total,
			total_pages: total_pages,
			data: paginaDeListaAlojamientosDTO
		};
	}

	async findByName(nombre: string) {
		const alojamiento = await this.alojamientoRepository.findByName(nombre);
		if (!alojamiento) {
			throw new NotFoundError(
				`Alojamiento with name ${nombre} not found.`
			);
		}
		return this.toDTO(alojamiento);
	}

	async findById(id: string) {
		const alojamiento = await this.alojamientoRepository.findById(id);
		if (!alojamiento) {
			throw new NotFoundError(`Alojamiento with id ${id} not found.`);
		}
		return alojamiento;
	}

	async buscarDisponibilidad(id: string, rangoFechas: RangoFechas) {
		const alojamiento = await this.findById(id);
		if (!alojamiento) {
			throw new NotFoundError(`Alojamiento with id ${id} not found.`);
		}
		const disponible = alojamiento.estasDisponibleEn(rangoFechas);

		return disponible; // al devolver boolean, no queremos throwear un error, no tendria sentido el boolean sino.
	}
	//todo esto esta mal tenes que hacer post o put nose bien que al repo

	async agregarReservas(nuevaReserva: Reserva) {
		nuevaReserva.alojamiento.agregarReserva(nuevaReserva);
		return await this.alojamientoRepository.save(nuevaReserva.alojamiento);
	}

	async borrarReservas(unaReserva: any) {
		const alojamiento = await this.alojamientoRepository.findById(
			unaReserva.alojamiento.id
		);
		if (!alojamiento) {
			throw new NotFoundError(
				`Alojamiento con id ${unaReserva.alojamiento.id} no encontrado.`
			);
		}
		alojamiento.borrarReserva(unaReserva.id);
		const save = await this.alojamientoRepository.save(alojamiento);
		if (!save) {
			throw new NotFoundError(
				`No se pudo borrar la reserva con id ${unaReserva.id} del alojamiento ${alojamiento.nombre}.`
			);
		}
		return save;
	}

	async modificarReservas(reservaModificada: Reserva) {
		const id = reservaModificada.id;
		const alojamiento: Alojamiento = reservaModificada.alojamiento;
		alojamiento.borrarReserva(id);
		alojamiento.agregarReserva(reservaModificada);
		const save = await this.alojamientoRepository.save(alojamiento);
		if (!save) {
			throw new NotFoundError(
				`No se pudo modificar la reserva con id ${id} del alojamiento ${alojamiento.nombre}.`
			);
		}
		return save;
	}

	toDTO(alojamiento: Alojamiento) {
		return {
			id: alojamiento.id,
			anfitrion: alojamiento.anfitrion?.nombre,
			nombre: alojamiento.nombre,
			descripcion: alojamiento.descripcion,
			precioPorNoche: alojamiento.precioPorNoche,
			moneda: alojamiento.moneda,
			horarioCheckIn: alojamiento.horarioCheckIn,
			horarioCheckOut: alojamiento.horarioCheckOut,
			direccion: alojamiento.direccion,
			cantHuespedesMax: alojamiento.cantHuespedesMax,
			caracteristicas: alojamiento.caracteristicas,
			fotos: alojamiento.fotos
		};
	}
}
