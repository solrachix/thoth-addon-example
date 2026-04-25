import type { FastifyInstance } from "fastify";
import { findBookById } from "../data/catalog.js";

export function registerAccessRoute(app: FastifyInstance, baseUrl: string) {
  app.get<{ Params: { remote_book_id: string } }>("/access/:remote_book_id", async (request, reply) => {
    const book = findBookById(request.params.remote_book_id);

    if (!book) {
      return reply.code(404).send({ error: "book_not_found" });
    }

    return {
      accessLevel: "readable",
      formats: book.formats,
      actions: [
        { type: "read_in_thoth", url: `${baseUrl}/read/${book.id}` },
        { type: "download", url: `${baseUrl}/download/${book.id}` },
        { type: "open_external", url: `${baseUrl}/book/${book.id}` },
      ],
    };
  });
}
