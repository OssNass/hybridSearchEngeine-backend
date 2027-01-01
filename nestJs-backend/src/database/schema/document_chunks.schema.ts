import {
  pgTable,
  bigint,
  integer,
  text,
  jsonb,
  index,
  unique,
  customType,
  vector,
} from 'drizzle-orm/pg-core';


 
import { tsidPrimaryKey } from './tsid.js';
import { documents } from './documents.schema.js';

const tsvector = customType<{ data: string }>({
  dataType() {
    return 'tsvector';
  },
});

export const documentChunks = pgTable(
  'document_chunks',
  {
    id: tsidPrimaryKey(),

    documentId: bigint('document_id', { mode: 'bigint' })
      .notNull()
      .references(() => documents.id, { onDelete: 'cascade' }),

    chunkIndex: integer('chunk_index').notNull(),

    pageNumber: integer('page_number'),

    charStart: integer('char_start').notNull(),

    charEnd: integer('char_end').notNull(),

    content: text('content').notNull(),

    searchVector: tsvector('search_vector'),

    embedding: vector('embedding', {
      dimensions: 1536,
    }),

    tokenCount: integer('token_count'),

    metadata: jsonb('metadata'),
  },
  (table) => [
    unique('document_chunks_document_chunk_unique').on(
      table.documentId,
      table.chunkIndex,
    ),

    index('document_chunks_search_vector_idx').using('gin', table.searchVector),

    index('document_chunks_embedding_idx').using('hnsw',table.embedding.op('vector_cosine_ops'),
    )
  ],
);

