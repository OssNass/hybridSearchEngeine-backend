import {
  pgTable,
  bigint,
  varchar,
  timestamp,
  pgEnum,
} from 'drizzle-orm/pg-core';

import { tsidPrimaryKey } from './tsid.js';
import { users } from './users.schema.js';

export const auditLogStatusEnum = pgEnum('audit_log_status', [
  'success',
  'failure',
  'denied',
  'pending',
]);

export const auditLogs = pgTable('audit_logs', {
  id: tsidPrimaryKey(),

  actorId: bigint('actor_id', { mode: 'bigint' }).references(() => users.id, { onDelete: 'set null' }),

  actorName: varchar('actor_name', { length: 255 }),

  action: varchar('action', { length: 100 }).notNull(),

  targetResource: varchar('target_resource', { length: 255 }),

  status: auditLogStatusEnum('status').notNull(),

  createdAt: timestamp('created_at', {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
});
