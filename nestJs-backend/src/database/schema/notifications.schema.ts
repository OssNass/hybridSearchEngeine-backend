import {
  pgTable,
  bigint,
  varchar,
  text,
  boolean,
  timestamp,
} from 'drizzle-orm/pg-core';

import { tsidPrimaryKey } from './tsid.js';
import { users } from './users.schema.js';

export const notifications = pgTable('notifications', {
  id: tsidPrimaryKey(),

  userId: bigint('user_id', { mode: 'bigint' })
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),

  title: varchar('title', { length: 255 }).notNull(),

  message: text('message').notNull(),

  isRead: boolean('is_read').notNull().default(false),

  createdAt: timestamp('created_at', {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
});
