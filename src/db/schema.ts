import {
  boolean,
  index,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

/**
 * Two tables, because there are two acts (DECISIONS.md #24):
 *   - `signups` — the public stance. Created by `/api/sign`, insert-only.
 *   - `takes`   — the private commitment to a problem. `/api/take`.
 * The record is the product — a wrong roster defeats the objective — so
 * everything the forms can express has a column, and nothing is inferred.
 */
export const signups = pgTable(
  "signups",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),

    name: text("name").notNull(),
    /** Stored lowercased + trimmed. Unique: a second signature is ignored, never merged. */
    email: text("email").notNull().unique(),

    location: text("location"),

    publicOptIn: boolean("public_opt_in").notNull().default(false),
    /** Required at submit time; never trusted from the client. */
    consent: boolean("consent").notNull(),

    /**
     * Disclosed on /privacy — collecting these silently on a site whose second
     * pillar is consent-governed data would be the most quotable hypocrisy
     * available to a critic.
     */
    referrer: text("referrer"),
    utm: jsonb("utm").$type<Record<string, string>>(),
  },
  (table) => [
    index("signups_created_at_idx").on(table.createdAt),
    index("signups_public_opt_in_idx").on(table.publicOptIn),
  ],
);

/**
 * Someone taking a problem. Private: never read by any public query except
 * `listRoster`, which shows only the problem name, only for a linked signature
 * that is itself public, and only when `showOnList` was ticked.
 * Append-only — taking another problem later is a new row.
 */
export const takes = pgTable(
  "takes",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),

    /** Set when taken straight after signing (proved by the sign token). */
    signupId: uuid("signup_id").references(() => signups.id, {
      onDelete: "cascade",
    }),
    /** Stored lowercased + trimmed. Copied from the signature when linked. */
    email: text("email").notNull(),
    /** Optional name or handle — standalone takes don't require a real name. */
    handle: text("handle"),

    /** What they do: role ids from content/take.ts ROLES. Added for DECISIONS.md #35. */
    roles: text("roles").array().notNull().default([]),
    /** With the `other` role: what else they do, in their words. DECISIONS.md #45. */
    roleOther: text("role_other"),
    /** Zero to two problem ids from content/problems.ts, or `other`. */
    problems: text("problems").array().notNull(),
    /** With `other`: the problem we're missing, in their words. DECISIONS.md #43. */
    proposal: text("proposal"),
    /** What they've done that's closest, and what they'd try first. */
    account: text("account").notNull(),
    link: text("link"),
    /** `lt2` · `2to5` · `5plus` (content/take.ts HOURS). */
    hours: text("hours").notNull(),

    /**
     * The writer asked for a person, not an AI. Rows with this set must never
     * be sent to any AI model — a person reads them in full.
     */
    handWritten: boolean("hand_written").notNull().default(false),
    showOnList: boolean("show_on_list").notNull().default(false),
    consent: boolean("consent").notNull(),

    /** When someone (or the triage) has read it. Null = unread. */
    readAt: timestamp("read_at", { withTimezone: true }),

    referrer: text("referrer"),
    utm: jsonb("utm").$type<Record<string, string>>(),
  },
  (table) => [
    index("takes_created_at_idx").on(table.createdAt),
    index("takes_signup_id_idx").on(table.signupId),
  ],
);

export type Signup = typeof signups.$inferSelect;
export type NewSignup = typeof signups.$inferInsert;
export type Take = typeof takes.$inferSelect;
