import type { BookRecord, MetaEnvelope, SearchResult } from "../types.js";

export const BOOKS: BookRecord[] = [
  {
    id: "book-001",
    title: "The Blue Fox",
    authors: ["Ana Vale"],
    description: "A short mock book used to validate the Thoth addon flow.",
    language: "en",
    formats: ["txt", "epub"],
    readingText: "The Blue Fox\n\nThis is a mock reading file for the Thoth addon example.",
  },
  {
    id: "book-002",
    title: "Thoth Addon Handbook",
    authors: ["Carlos Rocha"],
    description: "A practical example of a searchable catalog item.",
    language: "pt-BR",
    formats: ["txt"],
    readingText: "Thoth Addon Handbook\n\nSearch, meta, and access all work from this mock addon.",
  },
  {
    id: "book-003",
    title: "Paper Atlas",
    authors: ["Mara Silva"],
    description: "A second mock title to make search results less trivial.",
    language: "en",
    formats: ["epub", "txt"],
    readingText: "Paper Atlas\n\nAnother readable sample for the addon example.",
  },
];

function normalize(text: string) {
  return text.trim().toLowerCase();
}

export function findBookById(bookId: string): BookRecord | undefined {
  return BOOKS.find((book) => book.id === bookId);
}

export function searchCatalog(query: string, limit = 10): BookRecord[] {
  const term = normalize(query);

  const matches = !term
    ? BOOKS
    : BOOKS.filter((book) => {
        const haystack = [
          book.id,
          book.title,
          book.description,
          book.language,
          ...book.authors,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(term);
      });

  return matches.slice(0, Math.max(1, limit));
}

export function toSearchResult(book: BookRecord, baseUrl: string): SearchResult {
  return {
    remote_book_id: book.id,
    title: book.title,
    authors: book.authors,
    description: book.description,
    language: book.language,
    formats: book.formats,
    coverUrl: `${baseUrl}/cover.svg`,
    accessLevel: "readable",
  };
}

export function toMetaEnvelope(book: BookRecord): MetaEnvelope {
  return {
    remote_book_id: book.id,
    title: book.title,
    authors: book.authors,
    description: book.description,
    language: book.language,
    formats: book.formats,
  };
}
