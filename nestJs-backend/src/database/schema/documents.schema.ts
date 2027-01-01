import {
  pgTable,
  varchar,
  text,
  bigint,
  timestamp,
  pgEnum,
} from 'drizzle-orm/pg-core';

import { tsidPrimaryKey } from './tsid.js';
import { users } from './users.schema.js';

export const documentVisibilityEnum = pgEnum('document_visibility', [
  'personal',
  'department',
  'global',
]);

export const documents = pgTable('documents', {
  id: tsidPrimaryKey(),

  ownerId: bigint('owner_id', { mode: 'bigint' }).references(() => users.id, {
    onDelete: 'set null',
  }),

  title: text('title').notNull(),

  mimeType: text('mime_type').notNull(),

  visibility: documentVisibilityEnum('visibility')
    .notNull()
    .default('personal'),

  s3Key: text('s3_key').notNull().unique(),

  fileHash: text('file_hash'),

  icon: varchar('icon', { length: 100 }),

  createdAt: timestamp('created_at', {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),

  updatedAt: timestamp('updated_at', {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
});
