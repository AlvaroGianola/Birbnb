import { AlojamientoRepository } from "models/repositories/alojamientoRepository";
import {
	AlojamientoFilter,
	Pagination
} from "controllers/alojamientoController";
import { Alojamiento } from "models/entities/Alojamiento";

export class AlojamientoService {
	alojamientoRepository: AlojamientoRepository;

	constructor(alojamientoRepository: AlojamientoRepository) {
		this.alojamientoRepository = alojamientoRepository;
	}

	findByFilter(filter: AlojamientoFilter, pagination: Pagination) {
		const page = pagination.page;
		const limit = pagination.limit;
		const _offset = (page - 1) * limit; // indice por donde empieza a tomar datos

		const listaAlojamientos = this.alojamientoRepository
			.findAllBy(filter)
			.map((alojamiento) => alojamiento.toDTO());

		const total = listaAlojamientos.length;
		const total_pages = Math.ceil(total / limit);

		// si el indice offset se sale de la lista...
		if (_offset > total) {
			throw new Error("There is only one page");
		}

		// traer desde el indice indicado por offset y desde ahi tomamos los datos hasta el punto que el limite maximo define
		const paginaDeListaAlojamientos = listaAlojamientos.slice(
			_offset,
			_offset + limit
		);

		return {
			page: page,
			per_page: limit,
			total: total,
			total_pages: total_pages,
			data: paginaDeListaAlojamientos
		};
	}
}
