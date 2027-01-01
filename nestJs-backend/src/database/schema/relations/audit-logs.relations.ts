import { relations } from 'drizzle-orm';

import { auditLogs } from '../audit_logs.schema.js';
import { users } from '../users.schema.js';

export const auditLogsRelations = relations(auditLogs, ({ one }) => ({
  actor: one(users, {
    fields: [auditLogs.actorId],
    references: [users.id],
  }),
}));
