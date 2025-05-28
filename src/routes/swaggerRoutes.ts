// src/routes/swaggerRoutes.ts
import swaggerUi from "swagger-ui-express";
import { readFile } from "fs/promises";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export async function registerSwaggerRoutes(app) {
	if (process.env.NODE_ENV !== 'test') {
		const filePath = join(__dirname, "../../docs/api-docs.json");
		const swaggerDocument = JSON.parse(await readFile(filePath, "utf8"));

		app.use("/api-docs", swaggerUi.serve);
		app.get("/api-docs", swaggerUi.setup(swaggerDocument));
	}
}
