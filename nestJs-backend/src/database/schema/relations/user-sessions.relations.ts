import { relations } from 'drizzle-orm';

import { userSessions } from '../user_sessions.schema.js';
import { users } from '../users.schema.js';

export const userSessionsRelations = relations(userSessions, ({ one }) => ({
  user: one(users, {
    fields: [userSessions.userId],
    references: [users.id],
  }),
}));
