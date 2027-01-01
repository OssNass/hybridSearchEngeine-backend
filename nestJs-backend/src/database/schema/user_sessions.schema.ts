import {
  pgTable,
  varchar,
  text,
  bigint,
  boolean,
  timestamp,
  check,
} from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

import { tsidPrimaryKey } from './tsid.js';
import { users } from './users.schema.js';

export const userSessions = pgTable(
  'user_sessions',
  {
    id: tsidPrimaryKey(),

    userId: bigint('user_id', { mode: 'bigint' })
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),

    deviceName: varchar('device_name', { length: 255 }),

    browser: varchar('browser', { length: 255 }),

    isRevoked: boolean('is_revoked').notNull().default(false),

    revokedAt: timestamp('revoked_at', {
      withTimezone: true,
    }),

    createdAt: timestamp('created_at', {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
    accessToken: text('access_token').notNull().unique(),

    accessTokenCreatedAt:timestamp('access_token_created_at', {
    withTimezone: true,
  }).defaultNow().notNull(),

    

    refreshTokenHash: text('refresh_token_hash').notNull().unique(),

    refreshTokenCreatedAt: timestamp('refresh_token_created_at', {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
 
  },
  (table) => [
    check(
      'user_sessions_revocation_state_check',
      sql`
      (${table.isRevoked} = false AND ${table.revokedAt} IS NULL) 
      OR 
      (${table.isRevoked} = true AND ${table.revokedAt} IS NOT NULL)
      `,
    ),
  ],
);
