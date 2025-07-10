import dotenv from "dotenv";
dotenv.config();

import { auth } from "express-oauth2-jwt-bearer";

// Middleware para verificar el JWT
console.log(
	"JWT Check Middleware initialized with Audience:",
	process.env.AUDIENCE,
	"and Issuer Base URL:",
	process.env.ISSUER_BASE_URL
);
export const jwtCheck = auth({
	audience: process.env.AUDIENCE,
	issuerBaseURL: process.env.ISSUER_BASE_URL,
	tokenSigningAlg: "RS256"
});
