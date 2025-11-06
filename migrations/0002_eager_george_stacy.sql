CREATE TYPE "public"."business_status" AS ENUM('draft', 'pending', 'live', 'rejected', 'banned');--> statement-breakpoint
CREATE TYPE "public"."event_status" AS ENUM('draft', 'pending', 'live', 'rejected', 'cancelled');--> statement-breakpoint
ALTER TYPE "public"."user_role" ADD VALUE 'event_organizer' BEFORE 'user';--> statement-breakpoint
ALTER TABLE "businesses" ADD COLUMN "status" "business_status" DEFAULT 'pending' NOT NULL;--> statement-breakpoint
ALTER TABLE "events" ADD COLUMN "status" "event_status" DEFAULT 'pending' NOT NULL;