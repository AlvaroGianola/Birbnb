// src/routes/swaggerRoutes.ts
import swaggerUi from "swagger-ui-express";
import { readFile } from "fs/promises";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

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
