import { pgTable, uuid, varchar, timestamp, decimal, boolean, text, integer, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enums
export const accountTypeEnum = pgEnum('account_type', ['checking', 'savings', 'investment']);
export const cardTypeEnum = pgEnum('card_type', ['physical', 'virtual']);
export const cardStatusEnum = pgEnum('card_status', ['active', 'frozen', 'cancelled']);
export const transactionTypeEnum = pgEnum('transaction_type', ['debit', 'credit', 'transfer']);
export const transactionCategoryEnum = pgEnum('transaction_category', [
  'electronics', 'food', 'software', 'income', 'transfer', 'entertainment', 'shopping', 'other'
]);

// Users Table
export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
  emailVerified: timestamp('email_verified'),
  image: text('image'),
  mfaEnabled: boolean('mfa_enabled').default(false),
  mfaSecret: text('mfa_secret'), // Encrypted TOTP secret
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Accounts Table (Bank Accounts)
export const accounts = pgTable('accounts', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  accountType: accountTypeEnum('account_type').notNull(),
  balance: decimal('balance', { precision: 12, scale: 2 }).notNull().default('0.00'),
  currency: varchar('currency', { length: 3 }).notNull().default('USD'),
  accountNumber: varchar('account_number', { length: 20 }).notNull().unique(),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Cards Table
export const cards = pgTable('cards', {
  id: uuid('id').defaultRandom().primaryKey(),
  accountId: uuid('account_id').references(() => accounts.id, { onDelete: 'cascade' }).notNull(),
  cardType: cardTypeEnum('card_type').notNull(),
  cardStatus: cardStatusEnum('card_status').notNull().default('active'),
  cardNumber: varchar('card_number', { length: 19 }).notNull().unique(), // Encrypted
  cardholderName: varchar('cardholder_name', { length: 255 }).notNull(),
  expiryMonth: integer('expiry_month').notNull(),
  expiryYear: integer('expiry_year').notNull(),
  cvv: varchar('cvv', { length: 4 }).notNull(), // Encrypted
  monthlyLimit: decimal('monthly_limit', { precision: 10, scale: 2 }).default('10000.00'),
  currentMonthSpending: decimal('current_month_spending', { precision: 10, scale: 2 }).default('0.00'),
  onlinePaymentsEnabled: boolean('online_payments_enabled').default(true),
  contactlessEnabled: boolean('contactless_enabled').default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Transactions Table
export const transactions = pgTable('transactions', {
  id: uuid('id').defaultRandom().primaryKey(),
  accountId: uuid('account_id').references(() => accounts.id, { onDelete: 'cascade' }).notNull(),
  cardId: uuid('card_id').references(() => cards.id, { onDelete: 'set null' }),
  type: transactionTypeEnum('type').notNull(),
  category: transactionCategoryEnum('category').notNull(),
  amount: decimal('amount', { precision: 12, scale: 2 }).notNull(),
  currency: varchar('currency', { length: 3 }).notNull().default('USD'),
  merchantName: varchar('merchant_name', { length: 255 }).notNull(),
  merchantIcon: varchar('merchant_icon', { length: 50 }), // Lucide icon name
  description: text('description'),
  transactionDate: timestamp('transaction_date').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Sessions Table (for NextAuth)
export const sessions = pgTable('sessions', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  sessionToken: text('session_token').notNull().unique(),
  expires: timestamp('expires').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Verification Tokens (Magic Links)
export const verificationTokens = pgTable('verification_tokens', {
  identifier: varchar('identifier', { length: 255 }).notNull(),
  token: text('token').notNull().unique(),
  expires: timestamp('expires').notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  accounts: many(accounts),
  sessions: many(sessions),
}));

export const accountsRelations = relations(accounts, ({ one, many }) => ({
  user: one(users, {
    fields: [accounts.userId],
    references: [users.id],
  }),
  cards: many(cards),
  transactions: many(transactions),
}));

export const cardsRelations = relations(cards, ({ one, many }) => ({
  account: one(accounts, {
    fields: [cards.accountId],
    references: [accounts.id],
  }),
  transactions: many(transactions),
}));

export const transactionsRelations = relations(transactions, ({ one }) => ({
  account: one(accounts, {
    fields: [transactions.accountId],
    references: [accounts.id],
  }),
  card: one(cards, {
    fields: [transactions.cardId],
    references: [cards.id],
  }),
}));

// Type exports
export type User = typeof users.$inferSelect;
export type Account = typeof accounts.$inferSelect;
export type Card = typeof cards.$inferSelect;
export type Transaction = typeof transactions.$inferSelect;
export type Session = typeof sessions.$inferSelect;

