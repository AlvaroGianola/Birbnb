// __tests__/reservaService.test.ts

import { ReservaService } from '../../src/services/reservaService';
import { ReservaRepository } from '../../src/models/repositories/reservaRepository';
import { AlojamientoService } from '../../src/services/alojamientoService';
import { NotificacionService } from '../../src/services/notificacionService.js';

describe('ReservaService', () => {
  let reservaService: ReservaService;
  let mockReservaRepository: any;
  let mockAlojamientoService: any;
  let mockNotificacionService: any;

  beforeEach(() => {
    mockReservaRepository = {
      crear: jest.fn(),
      agregarReservas: jest.fn(),
    };

    mockAlojamientoService = {
      buscarDisponibilidad: jest.fn(),
    };

    mockNotificacionService = {
      crear: jest.fn(),
    };

    reservaService = new ReservaService(mockReservaRepository);
    
    reservaService.ReservaRepository = mockReservaRepository;
    reservaService.AlojamientoService = mockAlojamientoService;
    reservaService.NotificacionService = mockNotificacionService;
  });

  describe("findById", () => {
  it("devuelve una reserva si existe", async () => {
    const mockReserva = { _id: "res1" };
    mockReservaRepository.findById.mockResolvedValue(mockReserva);

    const result = await reservaService.findById("res1");

    expect(result).toEqual(mockReserva);
    expect(mockReservaRepository.findById).toHaveBeenCalledWith("res1");
  });

  it("devuelve null si no existe", async () => {
    mockReservaRepository.findById.mockResolvedValue(null);

    const result = await reservaService.findById("res2");

    expect(result).toBeNull();
  });
});


describe("crearSegunDisponibilidad", () => {
  it("crea la reserva si hay disponibilidad", async () => {
    const reserva = {
      alojamiento: "a1",
      fechaInicio: new Date("2025-06-01"),
      fechaFin: new Date("2025-06-10"),
      toDTO: () => "reservaDTO"
    };

    const mockCreada = { ...reserva, toDTO: () => "reservaDTO" };

    mockAlojamientoService.buscarDisponibilidad = jest.fn().mockResolvedValue(true);
    mockReservaRepository.crear.mockResolvedValue(mockCreada);
    mockReservaRepository.agregarReservas.mockResolvedValue(true);
    mockNotificacionService.crear.mockResolvedValue(true);

    const result = await reservaService.crearSegunDisponibilidad(reserva, "motivo");

    expect(mockAlojamientoService.buscarDisponibilidad).toHaveBeenCalledWith(
      reserva.alojamiento,
      reserva.fechaInicio,
      reserva.fechaFin
    );
    expect(mockReservaRepository.crear).toHaveBeenCalledWith(reserva);
    expect(mockNotificacionService.crear).toHaveBeenCalledWith(reserva, "motivo");
    expect(result).toBe("reservaDTO");
  });

  it("lanza error si no hay disponibilidad", async () => {
    const reserva = {
      alojamiento: "a1",
      fechaInicio: new Date("2025-06-01"),
      fechaFin: new Date("2025-06-10")
    };

    mockAlojamientoService.buscarDisponibilidad = jest.fn().mockResolvedValue(false);

    await expect(reservaService.crearSegunDisponibilidad(reserva, "motivo"))
      .rejects.toThrow("No hay disponibilidad para el alojamiento"); // Asegurate de lanzar esto en el service
  });
});

  describe("cancelarReserva", () => {
    it("cancela una reserva futura correctamente", async () => {
      const reserva = {
        _id: "abc",
        fechaInicio: new Date(Date.now() + 1000000), // futura
        toDTO: () => "dto"
      };

      mockReservaRepository.findById.mockResolvedValue(reserva);
      mockReservaRepository.borrar.mockResolvedValue(reserva);
      mockAlojamientoService.borrarReservas.mockResolvedValue(true);
      mockNotificacionService.crear.mockResolvedValue(true);

      const result = await reservaService.cancelarReserva(reserva, "motivo");

      expect(result).toBe("dto");
      expect(mockReservaRepository.borrar).toHaveBeenCalledWith(reserva);
    });

    it("lanza error si la reserva ya inició", async () => {
      const reserva = { fechaInicio: new Date(Date.now() - 10000) };

      await expect(reservaService.cancelarReserva(reserva, "motivo"))
        .rejects.toThrow("ErrorReservaIniciada");
    });
    it("lanza error si la reserva no existe", async () => {
      const reserva = { _id: "abc", fechaInicio: new Date(Date.now() + 1000000) };

      mockReservaRepository.findById.mockResolvedValue(null);

      await expect(reservaService.cancelarReserva(reserva, "motivo"))
        .rejects.toThrow("ErrorNoExiste");
    });
  });
   describe("consultarHistorialUsuario", () => {
    it("devuelve historial de reservas", async () => {
      const mockReservas = {
        toDTO: () => ["reserva1", "reserva2"]
      };

      mockReservaRepository.findByUsuario.mockResolvedValue(mockReservas);

      const result = await reservaService.consultarHistorialUsuario("user123");
      expect(result).toEqual(["reserva1", "reserva2"]);
    });

    it("lanza error si ocurre algún problema", async () => {
      mockReservaRepository.findByUsuario.mockRejectedValue(new Error("DB error"));

      await expect(reservaService.consultarHistorialUsuario("user123"))
        .rejects.toThrow("ErrorNoExixte");
    });
  });

  describe("modificarReserva", () => {
    it("modifica una reserva pendiente correctamente", async () => {
      const reserva = {
        _id: "r1",
        estado: "PENDIENTE",
        toDTO: () => "modificadaDTO"
      };

      mockReservaRepository.findById.mockResolvedValue(reserva);
      mockReservaRepository.update.mockResolvedValue(reserva);
      mockNotificacionService.crear.mockResolvedValue(true);

      const result = await reservaService.modificarReserva(reserva, "motivo");
      expect(result).toBe("modificadaDTO");
    });

    it("lanza error si no encuentra la reserva", async () => {
      mockReservaRepository.findById.mockResolvedValue(null);
      const reserva = { _id: "noexiste" };

      await expect(reservaService.modificarReserva(reserva, "motivo"))
        .rejects.toThrow("ErrorNoExixte");
    });

    it("lanza error si la reserva no está pendiente", async () => {
      const reserva = { _id: "r2", estado: "CONFIRMADA" };
      mockReservaRepository.findById.mockResolvedValue(reserva);

      await expect(reservaService.modificarReserva(reserva, "motivo"))
        .rejects.toThrow("ErrorReservaYaConfirmada");
    });
  });
});


