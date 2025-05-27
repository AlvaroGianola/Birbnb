import { Alojamiento, Moneda } from "models/entities/Alojamiento";
import { Ciudad } from "models/entities/Ciudad";
import { Direccion } from "models/entities/Direccion";
import { Pais } from "models/entities/Pais";
import { TipoUsuario, Usuario } from "models/entities/Usuario";
import { AlojamientoRepository } from "models/repositories/alojamientoRepository";
import {ObjectId} from "mongodb";

export async function plantarAlojamientoSeeds() {
	const anfitrion = new Usuario(
		new ObjectId("anfitrion1"),
		"pepito",
		"pepito@gmail.com",
		TipoUsuario.ANFITRION
	);

	const alojs = [];

	alojs[0] = new Alojamiento(
		new ObjectId("alojamiento1"),
		anfitrion,
		"Hotel dosvagos",
		"buen hotel",
		100,
		Moneda.DOLAR_USA,
		"13:00",
		"22:00",
		new Direccion(
			"pepe",
			3423,
			new Ciudad("Buenos Aires", new Pais("Argentina")),
			41.903889,
			12.453056
		),
		100
	);

	const anfitrion2 = new Usuario(
		new ObjectId("anfitrion2"),
		"maria",
		"maria@gmail.com",
		TipoUsuario.ANFITRION
	);

	alojs[1] = new Alojamiento(
		new ObjectId("alojamiento2"),
		anfitrion2,
		"Casa del Lago",
		"Casa tranquila frente al lago",
		200,
		Moneda.PESO_ARG,
		"15:00",
		"21:00",
		new Direccion(
			"Lago Azul",
			101,
			new Ciudad("Bariloche", new Pais("Argentina")),
			-41.133472,
			-71.310278
		),
		8
	);

	const anfitrion3 = new Usuario(
		new ObjectId("anfitrion3"),
		"joao",
		"joao@gmail.com",
		TipoUsuario.ANFITRION
	);

	alojs[2] = new Alojamiento(
		new ObjectId("alojamiento3"),
		anfitrion3,
		"Depto Copacabana",
		"Departamento con vista al mar",
		300,
		Moneda.REALES,
		"14:00",
		"20:00",
		new Direccion(
			"Avenida Atlântica",
			5000,
			new Ciudad("Rio de Janeiro", new Pais("Brasil")),
			-22.971177,
			-43.182543
		),
		5
	);

	const alojRepo = new AlojamientoRepository();

	alojs.forEach(async (aloj) => {
		const res = await alojRepo.save(aloj);
		console.log(res);
	});
}
