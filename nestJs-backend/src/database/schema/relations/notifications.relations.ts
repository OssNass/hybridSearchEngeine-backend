import { relations } from 'drizzle-orm';

import { notifications } from '../notifications.schema.js';
import { users } from '../users.schema.js';

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(users, {
    fields: [notifications.userId],
    references: [users.id],
  }),
}));
