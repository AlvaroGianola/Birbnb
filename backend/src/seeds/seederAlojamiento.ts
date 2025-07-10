import { Foto } from "../models/entities/Foto";
import {
	Alojamiento,
	Moneda,
	Caracteristica
} from "../models/entities/Alojamiento";
import { Ciudad } from "../models/entities/Ciudad";
import { Direccion } from "../models/entities/Direccion";
import { Pais } from "../models/entities/Pais";
import { TipoUsuario, Usuario } from "../models/entities/Usuario";
import { AlojamientoRepository } from "../models/repositories/alojamientoRepository";
import { UsuarioRepository } from "../models/repositories/usuarioRepository";

export async function plantarAlojamientoSeeds() {
	const anfitrion = new Usuario(
		"pepito",
		"pepito@gmail.com",
		TipoUsuario.ANFITRION
	);
	const usuarioRepo = new UsuarioRepository()
	usuarioRepo.save(anfitrion);

	const alojs = [];

	alojs[0] = new Alojamiento(
		anfitrion,
		"Hotel dosvagos",
		"buen hotel",
		100,
		Moneda.DOLAR_USA,
		"15:00",
		"12:00",
		new Direccion(
			"pepe",
			3423,
			new Ciudad("Buenos Aires", new Pais("Argentina")),
			41.903889,
			12.453056
		),
		100
		/*[
        "/images/alojamiento1.jpg",
        "/images/alojamiento2.jpg"    
      ]*/
	);
	alojs[0].fotos = [
		new Foto(
			"Un porche cerrado de estilo rústico y moderno con una pared de ladrillo visto, techo de madera, un sofá gris, sillas de mimbre y varias plantas verdes.",
			"/images/alojamiento1.jpg"
		),
		new Foto(
			"Un dormitorio luminoso con paredes de color crema, una cama con cabecero capitoné claro y un armario blanco.",
			"/images/alojamiento2.jpg"
		),
		new Foto(
			"Un sofá futón gris en una habitación con paredes blancas, techo de madera, plantas en macetas y una estantería con libros.",
			"/images/alojamiento3.jpg"
		)
	];
	// Asegúrate de importar o definir la característica WIFI

	alojs[0].caracteristicas = [
		Caracteristica.WIFI,
		Caracteristica.PISCINA,
		Caracteristica.MASCOTAS_PERMITIDAS,
		Caracteristica.ESTACIONAMIENTO
	];

	const anfitrion2 = new Usuario(
		"maria",
		"maria@gmail.com",
		TipoUsuario.ANFITRION
	);

	alojs[1] = new Alojamiento(
		anfitrion2,
		"Casa del Lago",
		"Casa tranquila frente al lago",
		200,
		Moneda.PESO_ARG,
		"14:00",
		"10:00",
		new Direccion(
			"Lago Azul",
			101,
			new Ciudad("Bariloche", new Pais("Argentina")),
			-41.133472,
			-71.310278
		),
		8
		/*[
        "/images/alojamiento1.jpg"
   	 ]*/
	);

	alojs[1].caracteristicas = [
		Caracteristica.WIFI,
		Caracteristica.PISCINA,
		Caracteristica.MASCOTAS_PERMITIDAS,
		Caracteristica.ESTACIONAMIENTO
	];

	const anfitrion3 = new Usuario(
		"joao",
		"joao@gmail.com",
		TipoUsuario.ANFITRION
	);

	alojs[2] = new Alojamiento(
		anfitrion3,
		"Depto Copacabana",
		"Departamento con vista al mar",
		300,
		Moneda.REALES,
		"16:00",
		"12:00",
		new Direccion(
			"Avenida Atlântica",
			5000,
			new Ciudad("Rio de Janeiro", new Pais("Brasil")),
			-22.971177,
			-43.182543
		),
		5
		/*[
        "/images/alojamiento1.jpg",
        "/images/alojamiento2.jpg",
        "/images/alojamiento3.jpg"
    	]*/
	);

	alojs[2].caracteristicas = [Caracteristica.WIFI];

	alojs[3] = new Alojamiento(
		new Usuario("sofia", "sofia@gmail.com", TipoUsuario.ANFITRION),
		"Cabaña en el Bosque",
		"Cabaña rústica rodeada de árboles",
		150,
		Moneda.PESO_ARG,
		"15:00",
		"10:00",
		new Direccion(
			"Camino del Bosque",
			77,
			new Ciudad("El Bolsón", new Pais("Argentina")),
			-41.9645,
			-71.5333
		),
		6
		/*[
        "/images/alojamiento1.jpg"
   		 ]*/
	);

	alojs[3].caracteristicas = [
		Caracteristica.MASCOTAS_PERMITIDAS,
		Caracteristica.ESTACIONAMIENTO
	];

	alojs[4] = new Alojamiento(
		new Usuario("lucas", "lucas@gmail.com", TipoUsuario.ANFITRION),
		"Loft Palermo",
		"Moderno loft en el corazón de Palermo",
		250,
		Moneda.DOLAR_USA,
		"13:00",
		"11:00",
		new Direccion(
			"Gorriti",
			6000,
			new Ciudad("Buenos Aires", new Pais("Argentina")),
			-34.5895,
			-58.4302
		),
		2
		/*[
        "/images/alojamiento1.jpg",
        "/images/alojamiento2.jpg",
        "/images/alojamiento3.jpg"
    ]*/
	);

	alojs[5] = new Alojamiento(
		new Usuario("ana", "ana@gmail.com", TipoUsuario.ANFITRION),
		"Hostel Centro",
		"Hostel económico en el centro de la ciudad",
		50,
		Moneda.PESO_ARG,
		"17:00",
		"09:00",
		new Direccion(
			"San Martín",
			1234,
			new Ciudad("Córdoba", new Pais("Argentina")),
			-31.4167,
			-64.1833
		),
		30
		/*[
        "/images/alojamiento1.jpg",
        "/images/alojamiento2.jpg"    
      ]*/
	);

	alojs[6] = new Alojamiento(
		new Usuario("marco", "marco@gmail.com", TipoUsuario.ANFITRION),
		"Apartamento Madrid",
		"Apartamento céntrico y luminoso",
		120,
		Moneda.DOLAR_USA,
		"14:30",
		"14:00",
		new Direccion(
			"Gran Vía",
			45,
			new Ciudad("Madrid", new Pais("España")),
			40.42,
			-3.705
		),
		3
	);

	alojs[7] = new Alojamiento(
		new Usuario("emily", "emily@gmail.com", TipoUsuario.ANFITRION),
		"Tiny House",
		"Pequeña casa moderna ideal para parejas",
		80,
		Moneda.DOLAR_USA,
		"12:00",
		"10:00",
		new Direccion(
			"Ruta 40",
			500,
			new Ciudad("San Martín de los Andes", new Pais("Argentina")),
			-40.1579,
			-71.3534
		),
		2
	);

	const alojRepo = new AlojamientoRepository();

	await Promise.all(alojs.map((aloj) => alojRepo.save(aloj)));
}
