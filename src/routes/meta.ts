import type { FastifyInstance } from "fastify";
import { findBookById, toMetaEnvelope } from "../data/catalog.js";

export function registerMetaRoute(app: FastifyInstance) {
  app.get<{ Params: { remote_book_id: string } }>("/meta/:remote_book_id", async (request, reply) => {
    const book = findBookById(request.params.remote_book_id);

    if (!book) {
      return reply.code(404).send({ error: "book_not_found" });
    }

    return toMetaEnvelope(book);
  });
}
