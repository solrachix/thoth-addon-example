import { describe, expect, it } from "vitest";
import { findBookById, searchCatalog } from "../src/data/catalog";

describe("catalog", () => {
  it("finds a book by id", () => {
    const book = findBookById("book-001");

    expect(book?.title).toBe("The Blue Fox");
  });

  it("searches by title and author", () => {
    const results = searchCatalog("thoth");

    expect(results.length).toBeGreaterThan(0);
    expect(results.some((book) => book.id === "book-002")).toBe(true);
  });
});
