import { pgTable, text, timestamp, boolean, integer, serial } from 'drizzle-orm/pg-core'

// Better Auth tables
export const user = pgTable('user', {
  id: text().primaryKey(),
  name: text(),
  email: text().unique().notNull(),
  emailVerified: boolean().notNull().default(false),
  image: text(),
  createdAt: timestamp().notNull().defaultNow(),
  updatedAt: timestamp().notNull().defaultNow(),
  role: text().notNull().default('staff'),
})

export const session = pgTable('session', {
  id: text().primaryKey(),
  userId: text().notNull(),
  expiresAt: timestamp().notNull(),
  ipAddress: text(),
  userAgent: text(),
  createdAt: timestamp().notNull().defaultNow(),
  updatedAt: timestamp().notNull().defaultNow(),
})

export const account = pgTable('account', {
  id: text().primaryKey(),
  userId: text().notNull(),
  type: text().notNull(),
  provider: text().notNull(),
  providerAccountId: text().notNull(),
  password: text(),
  createdAt: timestamp().notNull().defaultNow(),
  updatedAt: timestamp().notNull().defaultNow(),
})

export const verification = pgTable('verification', {
  id: text().primaryKey(),
  identifier: text().notNull(),
  value: text().notNull(),
  expiresAt: timestamp().notNull(),
  createdAt: timestamp(),
  updatedAt: timestamp(),
})

// App tables
export const churches = pgTable('churches', {
  id: serial().primaryKey(),
  userId: text().notNull(),
  name: text().notNull(),
  location: text().notNull(),
  address: text(),
  phone: text(),
  email: text(),
  totalMembers: integer().default(0),
  firstTimersCount: integer().default(0),
  createdAt: timestamp().notNull().defaultNow(),
  updatedAt: timestamp().notNull().defaultNow(),
})

export const members = pgTable('members', {
  id: serial().primaryKey(),
  userId: text().notNull(),
  churchId: integer().notNull(),
  firstName: text().notNull(),
  lastName: text().notNull(),
  email: text(),
  phone: text(),
  isFirstTimer: boolean().default(false),
  status: text().notNull().default('pending'),
  joinDate: timestamp(),
  createdAt: timestamp().notNull().defaultNow(),
  updatedAt: timestamp().notNull().defaultNow(),
})

export const followUps = pgTable('follow_ups', {
  id: serial().primaryKey(),
  userId: text().notNull(),
  memberId: integer().notNull(),
  followUpDate: timestamp().notNull(),
  status: text().notNull().default('pending'),
  notes: text(),
  contactMethod: text(),
  createdAt: timestamp().notNull().defaultNow(),
  updatedAt: timestamp().notNull().defaultNow(),
})

export const activities = pgTable('activities', {
  id: serial().primaryKey(),
  userId: text().notNull(),
  memberId: integer(),
  churchId: integer(),
  type: text().notNull(),
  description: text().notNull(),
  createdAt: timestamp().notNull().defaultNow(),
})

export type User = typeof user.$inferSelect
export type Session = typeof session.$inferSelect
export type Church = typeof churches.$inferSelect
export type Member = typeof members.$inferSelect
export type FollowUp = typeof followUps.$inferSelect
export type Activity = typeof activities.$inferSelect
