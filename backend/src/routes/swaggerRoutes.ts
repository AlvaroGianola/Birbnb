// src/routes/swaggerRoutes.ts
import swaggerUi from "swagger-ui-express";
import { readFile } from "fs/promises";

export async function registerSwaggerRoutes(app) {
	const swaggerDocument = JSON.parse(
		(
			await readFile(
				new URL("../../../docs/api-docs.json", import.meta.url)
			)
		).toString()
	);

	app.use("/api-docs", swaggerUi.serve);
	app.get("/api-docs", swaggerUi.setup(swaggerDocument));
}
