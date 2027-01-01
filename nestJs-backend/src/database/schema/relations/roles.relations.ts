import { relations } from 'drizzle-orm';

import { departmentsRoles } from '../departments_roles.schema.js';
import { roles } from '../roles.schema.js';
import { users } from '../users.schema.js';

export const rolesRelations = relations(roles, ({ many }) => ({
  users: many(users),
  departmentAssignments: many(departmentsRoles),
}));
