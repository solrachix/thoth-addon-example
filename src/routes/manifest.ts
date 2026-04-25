import type { FastifyInstance } from "fastify";
import { buildManifest } from "../manifest.js";

export function registerManifestRoute(app: FastifyInstance, baseUrl: string) {
  app.get("/manifest.json", async () => buildManifest(baseUrl));
}
