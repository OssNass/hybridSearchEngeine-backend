import { relations } from 'drizzle-orm';

import { departments } from '../departments.schema.js';
import { documentDepartments } from '../document_departments.schema.js';
import { documents } from '../documents.schema.js';

export const documentDepartmentsRelations = relations(
  documentDepartments,
  ({ one }) => ({
    document: one(documents, {
      fields: [documentDepartments.documentId],
      references: [documents.id],
    }),
    department: one(departments, {
      fields: [documentDepartments.departmentId],
      references: [departments.id],
    }),
  }),
);
