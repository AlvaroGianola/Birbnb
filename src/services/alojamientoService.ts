import { AlojamientoRepository } from "models/repositories/alojamientoRepository";
import { Service } from "./service";
import { AlojamientoFilter } from "controllers/alojamientoController";
import { Alojamiento } from "models/entities/Alojamiento";

export class AlojamientoService implements Service {
	associatedRepository: AlojamientoRepository;

	constructor(associatedRepository: AlojamientoRepository) {
		this.associatedRepository = associatedRepository;
	}

	findByFilter(filter: AlojamientoFilter, pagination) {
		const page = pagination.page;
		const limit = pagination.limit;
		const _offset = (page - 1) * limit; // indice por donde empieza a tomar datos

		const listaAlojamientos: Alojamiento[] = this.associatedRepository
			.findBy(filter)
			.map((alojamiento) => alojamiento.toDTO());

		const total = listaAlojamientos.length;
		const total_pages = Math.ceil(total / limit);

		if (_offset > total) {
			console.log(
				"el offset tiene que ser menor que el total de elementos"
			);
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
