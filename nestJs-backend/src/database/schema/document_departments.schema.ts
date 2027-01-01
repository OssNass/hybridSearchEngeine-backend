import { pgTable, bigint, timestamp, primaryKey } from 'drizzle-orm/pg-core';

import { documents } from './documents.schema.js';
import { departments } from './departments.schema.js';

export const documentDepartments = pgTable(
  'document_departments',
  {
    documentId: bigint('document_id', { mode: 'bigint' })
      .notNull()
      .references(() => documents.id, { onDelete: 'cascade' }),

    departmentId: bigint('department_id', { mode: 'bigint' })
      .notNull()
      .references(() => departments.id, { onDelete: 'cascade' }),

    assignedAt: timestamp('assigned_at', {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    primaryKey({
      columns: [table.documentId, table.departmentId],
    }),
  ],
);
