import { relations } from 'drizzle-orm';

import { documents } from '../documents.schema.js';
import { processingJobs } from '../processing_jobs.schema.js';

export const processingJobsRelations = relations(processingJobs, ({ one }) => ({
  document: one(documents, {
    fields: [processingJobs.documentId],
    references: [documents.id],
  }),
}));
