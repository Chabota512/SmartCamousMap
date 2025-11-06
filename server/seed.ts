import { db } from "./db";
import { rooms, businesses, events, locations } from "@shared/schema";

async function seed() {
  console.log("🌱 Preparing database for admin use...");

  // Clear existing data
  console.log("Clearing existing data...");
  await db.delete(rooms);
  await db.delete(businesses);
  await db.delete(events);
  await db.delete(locations);

  console.log("✅ Database cleared successfully!");
  console.log("📍 Database is ready for admins to add real locations via map pinning");
  console.log("   - Rooms: 0 (will be added by admins)");
  console.log("   - Businesses: 0 (will be added by business owners)");
  console.log("   - Events: 0 (will be added by admins)");
  console.log("   - Locations: 0 (will be pinned on the map)");
  
  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Error seeding database:", error);
  process.exit(1);
});