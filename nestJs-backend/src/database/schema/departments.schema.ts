import {
  pgTable,
  varchar,
  text,
  bigint,
  timestamp,
  pgEnum,
  check,
  type AnyPgColumn,
} from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

import { tsidPrimaryKey } from './tsid.js';
import { users } from './users.schema.js';

export const departmentStatusEnum = pgEnum('department_status', [
  'active',
  'inactive',
  'archived',
]);

export const departments = pgTable(
  'departments',
  {
    id: tsidPrimaryKey(),

    name: varchar('name', { length: 255 }).notNull().unique(),

    code: varchar('code', { length: 100 }).notNull().unique(),

    description: text('description'),

    parentId: bigint('parent_id', { mode: 'bigint' }).references(
      (): AnyPgColumn => departments.id,
      { onDelete: 'set null' },
    ),

    headId: bigint('head_id', { mode: 'bigint' })
      .notNull()
      .references((): AnyPgColumn => users.id, { onDelete: 'restrict' }),

    icon: varchar('icon', { length: 100 }),

    status: departmentStatusEnum('status').notNull().default('active'),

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
  },
  (table) => [
    check(
      'departments_parent_not_self_check',
      sql`
      ${table.parentId} IS NULL 
      OR
      ${table.parentId} <> ${table.id}
      `,
    ),
  ],
);
