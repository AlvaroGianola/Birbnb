// tests/integration/reserva.integration.test.ts
import request from "supertest";
import { Server } from '../../src/server'; // Asegúrate de que la ruta sea correcta
import { ReservaService } from '../../src/services/reservaService';
import { ReservaRepository } from '../../src/models/repositories/reservaRepository';
import { buildTestApp } from "./utils/server.js";

// MOCKEOS

jest.mock('../../src/services/notificacionService');
jest.mock('../../src/services/alojamientoService');

const app = buildTestApp();


const direccionMock = {
        calle: 'Calle Test',
        numero: 123,
        ciudad: 'Ciudad Test',
        provincia: 'Provincia Test',
        pais: 'Pais Test',
        codigoPostal: '12345'
      }
const alojamientoMock = {
      anfitrion: '789',
      nombre: 'Alojamiento Test',
      descripcion: 'Descripción Test',
      precioPorNoche: 100,
      moneda: 'USD',
      horarioCheckIn: '14:00',
      horarioCheckOut: '11:00',
      direccion: direccionMock,
      cantHuespedesMax: 4,
      caracteristicas: [],
      reservas: [],
      fotos: []
    }
const reservaMock = {
    _id: '123',
    usuario: '456',
    fechaInicio: new Date(Date.now() + 86400000),
    fechaFin: new Date(Date.now() + 172800000),
    estado: 'PENDIENTE',
    alojamiento: alojamientoMock,
  };
const notificacionMock = {
	_id: 'notificacion123',
	mensaje: 'mensajito mockeado',
	usuario: reservaMock.usuario,
	reserva: reservaMock._id,
	estado: 'PENDIENTE'
};


jest.mock("../../src/models/repositories/reservaRepository.js");
jest.mock('../../src/services/notificacionService.js');
jest.mock('../../src/services/alojamientoService.js');


describe('Test integración de /reservas', () => {
  
  beforeEach(() => {
    jest.clearAllMocks();
    // Configurá tus mocks acá como ya hacías
  });

  test('POST /reservas', async () => {
    const response = await request(app).post('/reservas').send(reservaMock);
    expect(response.status).toBe(200);
  });
  test('GET /reservas/:id', async () => {
	const response = await request(app).get('/reservas/123');
	expect(response.status).toBe(200);
	expect(response.body._id).toBe('123');
  });
});


import { NotificacionService } from '../../src/services/notificacionService.js';
import { AlojamientoService } from '../../src/services/alojamientoService.js';

describe('Test integración de /reservas', () => {
  

  beforeEach(() => {
    jest.clearAllMocks();

    (ReservaRepository.prototype.crear as jest.Mock).mockResolvedValue({
      ...reservaMock,
      toDTO: () => reservaMock
    });

    (ReservaRepository.prototype.findById as jest.Mock).mockResolvedValue(reservaMock);
    (ReservaRepository.prototype.borrar as jest.Mock).mockResolvedValue(reservaMock);
    (ReservaRepository.prototype.findByUsuario as jest.Mock).mockResolvedValue([reservaMock]);
    (ReservaRepository.prototype.update as jest.Mock).mockResolvedValue(reservaMock);
	(ReservaRepository.prototype.crear as jest.Mock).mockResolvedValue(reservaMock);
	(NotificacionService.prototype.crear as jest.Mock).mockResolvedValue({
	  _id: 'notificacion123',
	  mensaje: 'Reserva creada con éxito',
	  usuario: reservaMock.usuario,
	  reserva: reservaMock._id,
	  estado: 'PENDIENTE'
	});

  });

  test('POST /reservas crea una reserva', async () => {
    const response = await request(app).post('/reservas').send({ ...reservaMock });
    expect(response.status).toBe(200);
    expect(response.body._id).toBe('123');
    expect(ReservaRepository.prototype.crear).toHaveBeenCalled();
  });

  test('GET /reservas/:id devuelve una reserva por ID', async () => {
    const response = await request(app).get('/reservas/123');
    expect(response.status).toBe(200);
    expect(response.body._id).toBe('123');
  });

  test('DELETE /reservas/:id elimina una reserva', async () => {
    const response = await request(app).delete('/reservas/123');
    expect(response.status).toBe(200);
    expect(response.body._id).toBe('123');
  });

  test('GET /reservas/usuario/:id devuelve reservas de un usuario', async () => {
    const response = await request(app).get('/reservas/usuario/456');
    expect(response.status).toBe(200);
    expect(response.body.length).toBe(1);
  });

  test('PUT /reservas/:id cancela una reserva', async () => {
    const response = await request(app).put('/reservas/123').send({ ...reservaMock, estado: 'CANCELADA' });
    expect(response.status).toBe(200);
    expect(response.body._id).toBe('123');
    expect(ReservaRepository.prototype.update).toHaveBeenCalled();
  });
});
