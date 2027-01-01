import {
  pgTable,
  bigint,
  integer,
  jsonb,
  timestamp,
  pgEnum,
 } from 'drizzle-orm/pg-core';


 
import { tsidPrimaryKey } from './tsid.js';
import { documents } from './documents.schema.js';

export const jobStageEnum = pgEnum('job_stage', [
  'extract',
  'ocr',
  'chunk',
  'embed',
  'index',
]);

export const jobStatusEnum = pgEnum('job_status', [
  'queued',                                                               
  'running',
  'succeeded',
  'failed',
]);

export const processingJobs = pgTable(
  'processing_jobs',
  {
    id: tsidPrimaryKey(),

    documentId: bigint('document_id', { mode: 'bigint' })
      .notNull()
      .references(() => documents.id, { onDelete: 'cascade' }),

    stage: jobStageEnum('stage').notNull(),

    status: jobStatusEnum('status').notNull().default('queued'),

    attempts: integer('attempts').notNull().default(3),

    error: jsonb('error'),

    createdAt: timestamp('created_at', {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),

    startedAt: timestamp('started_at', {
      withTimezone: true,
    }),

    completedAt: timestamp('completed_at', {
      withTimezone: true,
    }),
  }
);
