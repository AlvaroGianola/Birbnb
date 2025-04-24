const { test, describe, expect } = require("jest");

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
} = require("../domain");
const { EstadoReserva } = require("../domain/Reserva");



describe('sum function', () => {
    test.each([[1, 2, 3], [2, 3, 5], [3, 4, 7]])(
        'should add %i and %i to equal %i',
        (a, b, expected) => {
            expect(sum(a, b)).toBe(expected);
        }
    );
});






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
    

    const gaspi= new Usuario("Gaspar", "gaspi845", EstadoReserva.ANFITRION)
    const homero = new Usuario("Homero", "mail", EstadoReserva.ANFITRION)
    const huesped1 = new Usuario("Huesped 1", "mailhuesped", EstadoReserva.HUESPED)
    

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

    const reserva1 = new Reserva(new Date(), huesped1, 2, aloj1, rangoFechas1, EstadoReserva.PENDIENTE, 200)
    
    console.log("Reserva 1",reserva1.toJson())

    reserva1.alojamiento.agregarReserva(reserva1) //aca la cague me tira error el append de reservas

    console.log("Reservas del aloj1",reserva1.alojamiento.reservas.map(reserva=>reserva.toJson()))
    const cambioACOnfirmada1= new CambioEstadoReserva(new Date(), EstadoReserva.CONFIRMADA, reserva1, "Motivo", huesped1)
    console.log(reserva1.alojamiento.reservas)
}