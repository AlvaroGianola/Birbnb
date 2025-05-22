import swaggerUiExpress from "swagger-ui-express";
import { readFile } from 'fs/promises';

export async function registerSwaggerRoutes(app) {
    const swaggerDocument = JSON.parse(
        (await readFile(new URL('../../../docs/api-docs.json', import.meta.url))).toString()
      );

    app.use('/api-docs', swaggerUiExpress.serve)
    app.get('/api-docs', swaggerUiExpress.setup(swaggerDocument))
}