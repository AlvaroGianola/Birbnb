import { z } from "zod";
import {
	// alojamiento.schemas.test.ts
	idTransform,
	ubicacionSchema,
	rangoPreciosSchema,
	alojamientoFilterSchema
} from "./alojamiento.schemas";
import { Caracteristica } from "models/entities/Alojamiento";

describe("idTransform", () => {
	test("should transform valid string number to number", () => {
		const result = idTransform.safeParse("123");
		expect(result.success).toBe(true);
		expect(result.data).toBe(123);
	});

	test("should fail for non-numeric string", () => {
		const result = idTransform.safeParse("abc");
		expect(result.success).toBe(false);
		expect(result.error.issues[0].message).toBe("id must be a number");
	});
});

describe("ubicacionSchema", () => {
	const valid = {
		ciudad: "Buenos Aires",
		pais: "Argentina",
		coordenadas: { lat: -34.6, long: -58.4 }
	};

	test("should pass with valid data", () => {
		expect(ubicacionSchema.safeParse(valid).success).toBe(true);
	});

	test("should fail if ciudad is missing", () => {
		const { ciudad, ...rest } = valid;
		expect(ubicacionSchema.safeParse(rest).success).toBe(false);
	});

	test("should fail if coordenadas.lat is not a number", () => {
		const invalid = { ...valid, coordenadas: { lat: "bad", long: -58.4 } };
		expect(ubicacionSchema.safeParse(invalid).success).toBe(false);
	});
});

describe("rangoPreciosSchema", () => {
	test("should pass when min <= max", () => {
		expect(rangoPreciosSchema.safeParse({ min: 10, max: 20 }).success).toBe(
			true
		);
	});

	test("should fail when min > max", () => {
		const result = rangoPreciosSchema.safeParse({ min: 30, max: 20 });
		expect(result.success).toBe(false);
		expect(result.error.issues[0].message).toBe(
			"min must be less than or equal to max"
		);
	});
});

describe("alojamientoFilterSchema", () => {
	const validUbicacion = {
		ciudad: "Córdoba",
		pais: "Argentina",
		coordenadas: { lat: -31.4, long: -64.2 }
	};
	const validRango = { min: 100, max: 200 };

	test("should fail if all fields are missing", () => {
		const result = alojamientoFilterSchema.safeParse({});
		expect(result.success).toBe(false);
		expect(result.error.issues[0].message).toBe(
			"At least one field must be provided"
		);
	});

	test("should pass if only ubicacion is present", () => {
		expect(
			alojamientoFilterSchema.safeParse({ ubicacion: validUbicacion })
				.success
		).toBe(true);
	});

	test("should pass if only rangoPrecios is present", () => {
		expect(
			alojamientoFilterSchema.safeParse({ rangoPrecios: validRango })
				.success
		).toBe(true);
	});

	test("should pass if only cantHuespedesPermitidos is present", () => {
		expect(
			alojamientoFilterSchema.safeParse({ cantHuespedesPermitidos: 4 })
				.success
		).toBe(true);
	});

	test("should pass if only caracteristicas is present", () => {
		expect(
			alojamientoFilterSchema.safeParse({
				caracteristicas: Caracteristica.WIFI
			}).success
		).toBe(true);
	});

	test("should fail if nested ubicacion is invalid", () => {
		const badUbicacion = {
			...validUbicacion,
			coordenadas: { lat: "bad", long: -64.2 }
		};
		expect(
			alojamientoFilterSchema.safeParse({ ubicacion: badUbicacion })
				.success
		).toBe(false);
	});
});
