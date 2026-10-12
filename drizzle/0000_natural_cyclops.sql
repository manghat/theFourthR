CREATE TABLE "signups" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"location" text,
	"public_opt_in" boolean DEFAULT false NOT NULL,
	"consent" boolean NOT NULL,
	"referrer" text,
	"utm" jsonb,
	CONSTRAINT "signups_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "takes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"signup_id" uuid,
	"email" text NOT NULL,
	"handle" text,
	"problems" text[] NOT NULL,
	"account" text NOT NULL,
	"link" text,
	"hours" text NOT NULL,
	"hand_written" boolean DEFAULT false NOT NULL,
	"show_on_list" boolean DEFAULT false NOT NULL,
	"consent" boolean NOT NULL,
	"read_at" timestamp with time zone,
	"referrer" text,
	"utm" jsonb
);
--> statement-breakpoint
ALTER TABLE "takes" ADD CONSTRAINT "takes_signup_id_signups_id_fk" FOREIGN KEY ("signup_id") REFERENCES "public"."signups"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "signups_created_at_idx" ON "signups" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "signups_public_opt_in_idx" ON "signups" USING btree ("public_opt_in");--> statement-breakpoint
CREATE INDEX "takes_created_at_idx" ON "takes" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "takes_signup_id_idx" ON "takes" USING btree ("signup_id");