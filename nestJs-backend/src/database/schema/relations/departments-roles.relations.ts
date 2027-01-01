import { relations } from 'drizzle-orm';

import { departments } from '../departments.schema.js';
import { departmentsRoles } from '../departments_roles.schema.js';
import { roles } from '../roles.schema.js';

export const departmentsRolesRelations = relations(
  departmentsRoles,
  ({ one }) => ({
    department: one(departments, {
      fields: [departmentsRoles.departmentId],
      references: [departments.id],
    }),
    role: one(roles, {
      fields: [departmentsRoles.roleId],
      references: [roles.id],
    }),
  }),
);
