import Fastify from "fastify";
import fastifyStatic from "@fastify/static";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { findBookById } from "./data/catalog.js";
import { registerAccessRoute } from "./routes/access.js";
import { registerManifestRoute } from "./routes/manifest.js";
import { registerMetaRoute } from "./routes/meta.js";
import { registerSearchRoute } from "./routes/search.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const publicDir = resolve(__dirname, "../public");

export interface BuildAppOptions {
  baseUrl: string;
}

export function buildApp(options: BuildAppOptions) {
  const app = Fastify({
    logger: false,
  });

  app.register(fastifyStatic, {
    root: publicDir,
    prefix: "/",
  });

  registerManifestRoute(app, options.baseUrl);
  registerSearchRoute(app, options.baseUrl);
  registerMetaRoute(app);
  registerAccessRoute(app, options.baseUrl);

  app.get<{ Params: { remote_book_id: string } }>("/read/:remote_book_id", async (request, reply) => {
    const book = findBookById(request.params.remote_book_id);

    if (!book) {
      return reply.code(404).type("text/plain; charset=utf-8").send("Book not found");
    }

    return reply
      .type("text/plain; charset=utf-8")
      .send(book.readingText);
  });

  app.get<{ Params: { remote_book_id: string } }>("/download/:remote_book_id", async (request, reply) => {
    const book = findBookById(request.params.remote_book_id);

    if (!book) {
      return reply.code(404).type("text/plain; charset=utf-8").send("Book not found");
    }

    return reply
      .header("Content-Disposition", `attachment; filename="${book.id}.txt"`)
      .type("text/plain; charset=utf-8")
      .send(book.readingText);
  });

  app.get<{ Params: { remote_book_id: string } }>("/book/:remote_book_id", async (request, reply) => {
    const book = findBookById(request.params.remote_book_id);

    if (!book) {
      return reply.code(404).type("text/html; charset=utf-8").send("<h1>Book not found</h1>");
    }

    const html = `
      <!doctype html>
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width,initial-scale=1" />
          <title>${book.title}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 40px; background: #0f1220; color: #f3f5ff; }
            main { max-width: 720px; }
            .meta { color: #b9bfdc; }
            pre { white-space: pre-wrap; background: #171b31; padding: 20px; border-radius: 16px; }
            a { color: #7a7eff; }
          </style>
        </head>
        <body>
          <main>
            <p class="meta">Thoth Example Books</p>
            <h1>${book.title}</h1>
            <p class="meta">${book.authors.join(", ")} · ${book.language}</p>
            <p>${book.description}</p>
            <pre>${book.readingText}</pre>
          </main>
        </body>
      </html>
    `;

    return reply.type("text/html; charset=utf-8").send(html);
  });

  return app;
}

function getRuntimeBaseUrl() {
  const port = Number.parseInt(process.env.PORT ?? "8787", 10);
  return process.env.BASE_URL ?? `http://localhost:${port}`;
}

async function main() {
  const port = Number.parseInt(process.env.PORT ?? "8787", 10);
  const baseUrl = getRuntimeBaseUrl();
  const app = buildApp({ baseUrl });

  await app.listen({ port, host: "0.0.0.0" });

  app.log.info(`Thoth addon example running at ${baseUrl}`);
  app.log.info(`Manifest: ${baseUrl}/manifest.json`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  void main();
}
