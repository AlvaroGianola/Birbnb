import { MongoDBClient } from "config/database";
import { Alojamiento, Moneda } from "models/entities/Alojamiento";
import { Ciudad } from "models/entities/Ciudad";
import { Direccion } from "models/entities/Direccion";
import { Pais } from "models/entities/Pais";
import { TipoUsuario, Usuario } from "models/entities/Usuario";
import { AlojamientoRepository } from "models/repositories/alojamientoRepository";

async function seed() {
	await MongoDBClient.connectDB();

	// const anfitrion = new Usuario(
	// 	"pepito",
	// 	"pepito@gmail.com",
	// 	TipoUsuario.ANFITRION
	// );

	// const alojs = [];

	// alojs[0] = new Alojamiento(
	// 	anfitrion,
	// 	"Hotel dosvagos",
	// 	"buen hotel",
	// 	100,
	// 	Moneda.DOLAR_USA,
	// 	"13:00",
	// 	"22:00",
	// 	new Direccion(
	// 		"pepe",
	// 		3423,
	// 		new Ciudad("Buenos Aires", new Pais("Argentina")),
	// 		41.903889,
	// 		12.453056
	// 	),
	// 	100
	// );

	// const alojRepo = new AlojamientoRepository();

	// alojs.forEach((aloj) => {
	// 	alojRepo.save(aloj);
	// });
}

seed();
