import { integer, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

// Après chaque modification de ce fichier : npx drizzle-kit push

export const usersTable = pgTable('users', {
  id: uuid().defaultRandom().primaryKey(),
  login: text().notNull().unique(),
  password: text().notNull(), // hash bcrypt (sel compris), jamais le mot de passe en clair
})

export const postsTable = pgTable('posts', {
  // Identifiant numérique pour garder des URL du type /blog/3
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: text().notNull(),
  content: text().notNull(),
  createdAt: timestamp().defaultNow().notNull(),
})

export const projectsTable = pgTable('projects', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: text().notNull(),
  description: text().notNull(),
  url: text(), // lien facultatif (GitHub, démo...)
  createdAt: timestamp().defaultNow().notNull(),
})

export const cvEntriesTable = pgTable('cv_entries', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  section: text().notNull(), // 'formation' ou 'experience'
  title: text().notNull(),
  employer: text().notNull(),
  date: text().notNull(),
  description: text().default('').notNull(),
  position: integer().default(0).notNull(), // ordre d'affichage
})
