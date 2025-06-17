import { AlojamientoRepository } from "src/models/repositories/alojamientoRepository.js";
import {
	AlojamientoFilter,
	Pagination
} from "src/controllers/alojamientoController.js";
import { Alojamiento } from "src/models/entities/Alojamiento.js";
import { Reserva } from "src/models/entities/Reserva.js";
import { RangoFechas } from "src/models/entities/RangoFechas.js";
import { InvalidPageOffsetError } from "src/errors/InvalidPageOffsetError.js";

import { NotFoundError } from "src/errors/PrimitiveErrors";

export class AlojamientoService {
	alojamientoRepository: AlojamientoRepository;

	constructor(alojamientoRepository: AlojamientoRepository) {
		this.alojamientoRepository = alojamientoRepository;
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
			throw new InvalidPageOffsetError("There is only one page");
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

	async buscarDisponibilidad(
		alojamiento: Alojamiento,
		rangoFechas: RangoFechas
	) {
		const disponible = alojamiento.estasDisponibleEn(rangoFechas);
		if (!disponible) {
			throw new NotFoundError(
				`El alojamiento ${alojamiento.nombre} no está disponible en las fechas seleccionadas.`
			);
		}
		return disponible;
	}

	async agregarReservas(nuevaReserva: Reserva) {
		nuevaReserva.alojamiento.agregarReserva(nuevaReserva);
	}

	async borrarReservas(unaReserva: Reserva) {
		unaReserva.alojamiento.borrarReserva(unaReserva.id);
	}

	async modificarReservas(reservaModificada: Reserva) {
		const id = reservaModificada.id;
		const alojamiento: Alojamiento = reservaModificada.alojamiento;
		alojamiento.borrarReserva(id);
		alojamiento.agregarReserva(reservaModificada);
	}

	toDTO(alojamiento: Alojamiento) {
		return {
			anfitrion: alojamiento.anfitrion?.nombre,
			nombre: alojamiento.nombre,
			descripcion: alojamiento.descripcion,
			precioPorNoche: alojamiento.precioPorNoche,
			moneda: alojamiento.moneda,
			horarioCheckIn: alojamiento.horarioCheckIn,
			horarioCheckOut: alojamiento.horarioCheckOut,
			direccion: alojamiento.direccion,
			cantHuespedesMax: alojamiento.cantHuespedesMax
		};
	}
}
