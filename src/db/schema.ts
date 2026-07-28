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
 * The one table (ticket 08). This record IS the product — a wrong roster
 * defeats the objective — so everything the join panel can express has a
 * column, and nothing is inferred after the fact.
 */
export const signups = pgTable(
  "signups",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),

    name: text("name").notNull(),
    /** Stored lowercased + trimmed; unique so a second signup updates. */
    email: text("email").notNull().unique(),

    /** One or more of: teach · build · tell · fund · else */
    pieces: text("pieces").array().notNull(),
    /** Problem ids from the second tier, e.g. `tracing`, `map-design`. */
    subPieces: text("sub_pieces").array().notNull().default([]),
    /** Required free text when `else` is among the pieces. */
    elseText: text("else_text"),

    bringText: text("bring_text"),
    workLinks: text("work_links"),
    location: text("location"),

    fundInterest: boolean("fund_interest").notNull().default(false),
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

export type Signup = typeof signups.$inferSelect;
export type NewSignup = typeof signups.$inferInsert;
