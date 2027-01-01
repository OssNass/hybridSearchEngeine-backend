 
 import {
  pgTable,
  varchar,
  bigint,
  timestamp,
  boolean,
  type AnyPgColumn,
  pgEnum,
} from 'drizzle-orm/pg-core';

 
import { tsidPrimaryKey } from './tsid.js';
import { roles } from './roles.schema.js';
import { departments } from './departments.schema.js';

export const userStatusEnum = pgEnum('status', [
  'pending',
  'active',
  'suspended',
]);

export const users = pgTable('users', {
  id: tsidPrimaryKey(),

  email: varchar('email', { length: 255 }).notNull().unique(),

  username: varchar('username', { length: 100 }).notNull().unique(),

  fullname: varchar('fullname', { length: 255 }).notNull(),

  passwordHash: varchar('password_hash', { length: 255 }).notNull(),

  roleId: bigint('role_id', { mode: 'bigint' })
    .notNull()
    .references(() => roles.id,{onDelete: 'set null'}),

  departmentId: bigint('department_id', { mode: 'bigint' }).references(
    () => departments.id, {onDelete: 'set null'}
  ),

  createdById: bigint('created_by_id', { mode: 'bigint' }).references(
    (): AnyPgColumn => users.id,
    { onDelete: 'set null' },
  ),

  status: userStatusEnum('status').notNull().default('pending'),

  profileImage: varchar('profile_image', { length: 500 }),

  lastLoginAt: timestamp('last_login_at', {
    withTimezone: true,
  }),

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
