import { relations } from 'drizzle-orm';

import { documentChunks } from '../document_chunks.schema.js';
import { documents } from '../documents.schema.js';

export const documentChunksRelations = relations(documentChunks, ({ one }) => ({
  document: one(documents, {
    fields: [documentChunks.documentId],
    references: [documents.id],
  }),
}));
