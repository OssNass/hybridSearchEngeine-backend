import { relations } from 'drizzle-orm';

import { departments } from '../departments.schema.js';
import { departmentsRoles } from '../departments_roles.schema.js';
import { documentDepartments } from '../document_departments.schema.js';
import { users } from '../users.schema.js';

export const departmentsRelations = relations(departments, ({ one, many }) => ({
  parent: one(departments, {
    fields: [departments.parentId],
    references: [departments.id],
    relationName: 'departmentHierarchy',
  }),
  children: many(departments, { relationName: 'departmentHierarchy' }),
  head: one(users, {
    fields: [departments.headId],
    references: [users.id],
    relationName: 'departmentHead',
  }),
  members: many(users),
  roleAssignments: many(departmentsRoles),
  documentAssignments: many(documentDepartments),
}));
