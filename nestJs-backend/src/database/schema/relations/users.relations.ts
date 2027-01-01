import { relations } from 'drizzle-orm';

import { auditLogs } from '../audit_logs.schema.js';
import { departments } from '../departments.schema.js';
import { documents } from '../documents.schema.js';
import { notifications } from '../notifications.schema.js';
import { roles } from '../roles.schema.js';
import { userSessions } from '../user_sessions.schema.js';
import { users } from '../users.schema.js';

export const usersRelations = relations(users, ({ one, many }) => ({
  role: one(roles, {
    fields: [users.roleId],
    references: [roles.id],
  }),
  department: one(departments, {
    fields: [users.departmentId],
    references: [departments.id],
  }),
  createdBy: one(users, {
    fields: [users.createdById],
    references: [users.id],
    relationName: 'userCreatedBy',
  }),
  createdUsers: many(users, { relationName: 'userCreatedBy' }),
  sessions: many(userSessions),
  documents: many(documents),
  notifications: many(notifications),
  auditLogs: many(auditLogs),
  headedDepartments: many(departments, { relationName: 'departmentHead' }),
}));
