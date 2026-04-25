import { describe, expect, it } from "vitest";
import { buildApp } from "../src/server";

describe("addon server", () => {
  it("serves the manifest", async () => {
    const app = buildApp({ baseUrl: "http://localhost:8787" });
    const response = await app.inject({ method: "GET", url: "/manifest.json" });
    const manifest = response.json();

    expect(response.statusCode).toBe(200);
    expect(manifest.name).toBe("Thoth Example Books");
    await app.close();
  });

  it("searches mock books", async () => {
    const app = buildApp({ baseUrl: "http://localhost:8787" });
    const response = await app.inject({ method: "GET", url: "/search?q=handbook&limit=2" });
    const payload = response.json();

    expect(response.statusCode).toBe(200);
    expect(payload.results).toHaveLength(1);
    expect(payload.results[0].remote_book_id).toBe("book-002");
    await app.close();
  });

  it("returns access actions for a book", async () => {
    const app = buildApp({ baseUrl: "http://localhost:8787" });
    const response = await app.inject({ method: "GET", url: "/access/book-001" });
    const payload = response.json();

    expect(response.statusCode).toBe(200);
    expect(payload.accessLevel).toBe("readable");
    expect(payload.actions[0].type).toBe("read_in_thoth");
    await app.close();
  });
});
