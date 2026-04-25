import type { FastifyInstance } from "fastify";
import { searchCatalog, toSearchResult } from "../data/catalog.js";

export function registerSearchRoute(app: FastifyInstance, baseUrl: string) {
  app.get<{ Querystring: { q?: string; limit?: string } }>("/search", async (request) => {
    const query = typeof request.query.q === "string" ? request.query.q : "";
    const limitValue = typeof request.query.limit === "string" ? Number.parseInt(request.query.limit, 10) : 10;
    const limit = Number.isFinite(limitValue) ? limitValue : 10;

    const results = searchCatalog(query, limit).map((book) => toSearchResult(book, baseUrl));
    return { results };
  });
}
