import type { AddonManifest } from "./types.js";

export function buildManifest(baseUrl: string): AddonManifest {
  return {
    schemaVersion: "1.0",
    id: "community.thoth.example-books",
    name: "Thoth Example Books",
    version: "1.0.0",
    description: "A public example addon for the Thoth ecosystem.",
    logo: `${baseUrl}/logo.svg`,
    baseUrl,
    capabilities: ["search", "meta", "access"],
    permissions: ["read_in_thoth", "download", "open_external"],
    configurationRequired: false,
    resources: {
      search: "/search",
      meta: "/meta/{remote_book_id}",
      access: "/access/{remote_book_id}",
    },
    formats: ["txt", "epub"],
    types: ["book"],
  };
}
