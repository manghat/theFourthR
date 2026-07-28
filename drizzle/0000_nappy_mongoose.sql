CREATE TABLE "signups" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"pieces" text[] NOT NULL,
	"sub_pieces" text[] DEFAULT '{}' NOT NULL,
	"else_text" text,
	"bring_text" text,
	"work_links" text,
	"location" text,
	"fund_interest" boolean DEFAULT false NOT NULL,
	"public_opt_in" boolean DEFAULT false NOT NULL,
	"consent" boolean NOT NULL,
	"referrer" text,
	"utm" jsonb,
	CONSTRAINT "signups_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE INDEX "signups_created_at_idx" ON "signups" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "signups_public_opt_in_idx" ON "signups" USING btree ("public_opt_in");