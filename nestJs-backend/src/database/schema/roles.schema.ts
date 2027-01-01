import {
  pgTable,
  varchar,
  text,
  bigint,
  boolean,
  timestamp,
} from 'drizzle-orm/pg-core';

import { tsidPrimaryKey } from './tsid.js';

export const roles = pgTable('roles', {
  id: tsidPrimaryKey(),

  name: varchar('name', { length: 100 }).notNull(),

  description: text('description'),

  permissionMask: bigint('permission_mask', {
    mode: 'bigint',
  }).notNull(),

  isSystem: boolean('is_system').notNull().default(false),

  createdAt: timestamp('created_at', {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
});
