import { relations } from 'drizzle-orm';

import { documentChunks } from '../document_chunks.schema.js';
import { documentDepartments } from '../document_departments.schema.js';
import { documents } from '../documents.schema.js';
import { processingJobs } from '../processing_jobs.schema.js';
import { users } from '../users.schema.js';

export const documentsRelations = relations(documents, ({ one, many }) => ({
  owner: one(users, {
    fields: [documents.ownerId],
    references: [users.id],
  }),
  chunks: many(documentChunks),
  processingJobs: many(processingJobs),
  departmentAssignments: many(documentDepartments),
}));
