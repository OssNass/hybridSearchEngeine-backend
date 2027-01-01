import { pgTable, bigint, timestamp, primaryKey } from 'drizzle-orm/pg-core';

import { departments } from './departments.schema.js';
import { roles } from './roles.schema.js';

export const departmentsRoles = pgTable(
  'departments_roles',
  {
    departmentId: bigint('department_id', { mode: 'bigint' })
      .notNull()
      .references(() => departments.id, { onDelete: 'cascade' }),

    roleId: bigint('role_id', { mode: 'bigint' })
      .notNull()
      .references(() => roles.id, { onDelete: 'cascade' }),

    assignedAt: timestamp('assigned_at', {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    primaryKey({
      columns: [table.departmentId, table.roleId],
    }),
  ],
);
