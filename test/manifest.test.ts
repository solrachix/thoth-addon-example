import { describe, expect, it } from "vitest";
import { buildManifest } from "../src/manifest";

describe("buildManifest", () => {
  it("builds a public manifest without user configuration", () => {
    const manifest = buildManifest("http://localhost:8787");

    expect(manifest.schemaVersion).toBe("1.0");
    expect(manifest.id).toBe("community.thoth.example-books");
    expect(manifest.configurationRequired).toBe(false);
    expect(manifest.capabilities).toEqual(["search", "meta", "access"]);
    expect(manifest.resources.search).toBe("/search");
    expect(manifest.resources.meta).toBe("/meta/{remote_book_id}");
    expect(manifest.resources.access).toBe("/access/{remote_book_id}");
  });
});
