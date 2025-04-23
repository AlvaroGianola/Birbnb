require('dotenv').config()
const express = require('express')

const {
	Alojamiento,
	CambioEstadoReserva,
	Ciudad,
	Direccion,
	Foto,
	Notificacion,
	Pais,
	RangoFechas,
	Reserva,
	Usuario
  } = require("./domain");
const { ANFITRION, HUESPED, PENDIENTE, CONFIRMADA } = require("./domain/Reserva")
const { EstadoReserva } = require("./domain/Reserva")

  

function main() {

	let arg = new Pais("Argentina")
	let bsas = new Ciudad("Buenos Aires", arg)
	let direccion = new Direccion()

	console.log(bsas.nombre)
	console.log(bsas.pais.nombre)

	const usa = new Pais("Estados Unidos")
	const springfield = new Ciudad( "Springfield", usa)

	const direc1 = new Direccion("Calle Falsa", 123, bsas, -34, -58.3816)
	const direc2 = new Direccion("Avenida Siempre Viva", 742, springfield, -35, -59)
	

	const gaspi= new Usuario("Gaspar", "gaspi845", ANFITRION)
	const homero = new Usuario("Homero", "mail", ANFITRION)
	const huesped1 = new Usuario("Huesped 1", "mailhuesped", HUESPED)
	

	const foto1 = {
		descripcion: "Foto de la casa",
		path: "https://www.google.com.ar",
	}


	//alojamientos tienen anfitrion, nombre, descripcion, precioPorNoche, moneda, horarioCheckIn, horarioCheckOut, direccion, cantHuespedesMax, fotos
	const aloj1=new Alojamiento(gaspi,	"Casa de Gaspi", "Casa de Gaspar", 200, "USD", "14:00", "12:00", direc1, 4, [])
	aloj1.agregarCaracteristica("Pileta")
	aloj1.agregarCaracteristica("Wifi")
	const aloj2= new Alojamiento(homero, "Casa de Homero", "Casa de Homero Simpson", 100, "USD", "14:00", "12:00", direc2, 4, [foto1])
	aloj2.agregarCaracteristica("Wifi")
	
	const rangoFechas1=new RangoFechas(new Date("2025-10-01"),new Date("2025-10-05"),)

	const reserva1 = new Reserva(new Date(), huesped1, 2, aloj1, rangoFechas1, PENDIENTE, 200)
	
	console.log("Reserva 1",reserva1.toJson())

	reserva1.alojamiento.agregarReserva(reserva1) //aca la cague me tira error el append de reservas

	console.log("Reservas del aloj1",reserva1.alojamiento.reservas.map(reserva=>reserva.toJson()))
	const cambioACOnfirmada1= new CambioEstadoReserva(new Date(), CONFIRMADA, reserva1, "Motivo", huesped1)
	console.log(reserva1.alojamiento.reservas)



}

main()

const app = express()
const port = process.env.SERVER_PORT || 3000


app.get('/healthcheck', (req, res) => {
	// res.send("Hello world !")
	res.json({
		"status": "ok"
	})
})


app.listen(port, () => {
	console.log(`Server running on port ${port}`)
})







