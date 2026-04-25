export interface BookRecord {
  id: string;
  title: string;
  authors: string[];
  description: string;
  language: string;
  formats: string[];
  readingText: string;
}

export interface AddonAction {
  type: "read_in_thoth" | "download" | "open_external";
  url?: string;
  expiresAt?: string;
}

export interface AddonManifest {
  schemaVersion: string;
  id: string;
  name: string;
  version: string;
  description?: string;
  logo?: string;
  baseUrl?: string;
  capabilities: Array<"search" | "meta" | "access">;
  permissions: Array<"read_in_thoth" | "download" | "open_external" | "private">;
  configurationRequired: boolean;
  resources: {
    search?: string;
    meta?: string;
    access?: string;
  };
  formats?: string[];
  types?: string[];
}

export interface SearchResult {
  remote_book_id: string;
  title: string;
  authors: string[];
  description: string;
  language: string;
  formats: string[];
  coverUrl: string;
  accessLevel: "readable" | "catalog-only";
}

export interface MetaEnvelope {
  remote_book_id: string;
  title: string;
  authors: string[];
  description: string;
  language: string;
  formats: string[];
}

export interface AccessEnvelope {
  accessLevel: "readable";
  formats: string[];
  actions: AddonAction[];
}
