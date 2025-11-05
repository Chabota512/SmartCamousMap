import { db } from "./db";
import { rooms, businesses, events, locations } from "@shared/schema";

async function seed() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  console.log("Clearing existing data...");
  await db.delete(rooms);
  await db.delete(businesses);
  await db.delete(events);
  await db.delete(locations);

  // Seed rooms
  console.log("Seeding rooms...");
  await db.insert(rooms).values([
    {
      roomNumber: "A101",
      building: "School of Engineering",
      status: "free",
      distance: "120m away",
      quietness: 8,
      groupFriendly: 6,
      lighting: 9
    },
    {
      roomNumber: "A102",
      building: "School of Engineering",
      status: "occupied",
      distance: "125m away",
      quietness: 7,
      groupFriendly: 8,
      lighting: 8
    },
    {
      roomNumber: "B201",
      building: "Main Library",
      status: "free",
      distance: "80m away",
      quietness: 9,
      groupFriendly: 4,
      lighting: 9
    },
    {
      roomNumber: "B202",
      building: "Main Library",
      status: "free",
      distance: "85m away",
      quietness: 9,
      groupFriendly: 5,
      lighting: 8
    },
    {
      roomNumber: "C301",
      building: "School of Business",
      status: "unknown",
      distance: "200m away",
      quietness: 6,
      groupFriendly: 9,
      lighting: 7
    },
    {
      roomNumber: "C302",
      building: "School of Business",
      status: "free",
      distance: "205m away",
      quietness: 7,
      groupFriendly: 8,
      lighting: 8
    },
    {
      roomNumber: "D101",
      building: "Student Center",
      status: "occupied",
      distance: "150m away",
      quietness: 5,
      groupFriendly: 9,
      lighting: 8
    },
    {
      roomNumber: "D102",
      building: "Student Center",
      status: "free",
      distance: "155m away",
      quietness: 6,
      groupFriendly: 9,
      lighting: 7
    },
    {
      roomNumber: "LIB-301",
      building: "Main Library",
      status: "free",
      distance: "90m away",
      quietness: 10,
      groupFriendly: 3,
      lighting: 9
    },
    {
      roomNumber: "LIB-302",
      building: "Main Library",
      status: "free",
      distance: "95m away",
      quietness: 9,
      groupFriendly: 4,
      lighting: 9
    },
    {
      roomNumber: "ENG-205",
      building: "School of Engineering",
      status: "free",
      distance: "130m away",
      quietness: 7,
      groupFriendly: 7,
      lighting: 8
    },
    {
      roomNumber: "BUS-401",
      building: "School of Business",
      status: "occupied",
      distance: "210m away",
      quietness: 6,
      groupFriendly: 8,
      lighting: 7
    }
  ]);

  // Seed businesses
  console.log("Seeding businesses...");
  await db.insert(businesses).values([
    {
      name: "Campus Cafe",
      category: "Food & Drinks",
      hours: "7:00 AM - 7:00 PM",
      distance: "150m away",
      description: "Fresh coffee, nshima, snacks and light meals. Student discounts!"
    },
    {
      name: "CBU Bookshop",
      category: "Books & Stationery",
      hours: "8:00 AM - 5:00 PM",
      distance: "180m away",
      description: "Textbooks, printing services, and school supplies"
    },
    {
      name: "Student Cafeteria",
      category: "Food & Drinks",
      hours: "6:00 AM - 8:00 PM",
      distance: "220m away",
      description: "Affordable meals and snacks for CBU students"
    },
    {
      name: "Jambo Cafe",
      category: "Food & Drinks",
      hours: "8:00 AM - 6:00 PM",
      distance: "190m away",
      description: "Fast food, drinks, and study-friendly atmosphere"
    },
    {
      name: "CBU Print & Copy",
      category: "Services",
      hours: "8:00 AM - 6:00 PM",
      distance: "140m away",
      description: "Quick printing, photocopying, and binding services"
    },
    {
      name: "Campus Shop",
      category: "Retail",
      hours: "8:00 AM - 6:00 PM",
      distance: "200m away",
      description: "Groceries, toiletries, and daily essentials"
    },
    {
      name: "Tech Support Center",
      category: "Services",
      hours: "9:00 AM - 5:00 PM",
      distance: "160m away",
      description: "IT support, laptop repairs, and software help"
    },
    {
      name: "Fitness Center",
      category: "Health & Wellness",
      hours: "6:00 AM - 9:00 PM",
      distance: "250m away",
      description: "Gym equipment, fitness classes, and wellness programs"
    }
  ]);

  // Seed events
  console.log("Seeding events...");
  await db.insert(events).values([
    {
      title: "Engineering Expo 2025",
      organizer: "School of Engineering",
      date: "2025-12-20",
      time: "2:00 PM",
      location: "SOE Main Hall",
      attendees: 245,
      category: "Workshop"
    },
    {
      title: "CBU Cultural Festival",
      organizer: "Student Union",
      date: "2025-12-25",
      time: "10:00 AM",
      location: "Main Grounds",
      attendees: 850,
      category: "Festival"
    },
    {
      title: "Mining Industry Career Fair",
      organizer: "Career Services",
      date: "2025-12-15",
      time: "9:00 AM",
      location: "Student Center",
      attendees: 420,
      category: "Career"
    },
    {
      title: "Innovation & Entrepreneurship Summit",
      organizer: "Business Incubator",
      date: "2025-12-28",
      time: "1:00 PM",
      location: "School of Business",
      attendees: 156,
      category: "Competition"
    },
    {
      title: "Environmental Sustainability Week",
      organizer: "CBU Green Society",
      date: "2025-12-01",
      time: "8:00 AM",
      location: "Campus-wide",
      attendees: 380,
      category: "Campaign"
    },
    {
      title: "Science & Technology Symposium",
      organizer: "School of Science",
      date: "2025-12-05",
      time: "10:00 AM",
      location: "SOS Auditorium",
      attendees: 198,
      category: "Academic"
    },
    {
      title: "Student Orientation 2026",
      organizer: "Student Affairs",
      date: "2026-01-10",
      time: "8:00 AM",
      location: "Main Auditorium",
      attendees: 1200,
      category: "Orientation"
    },
    {
      title: "Coding Bootcamp",
      organizer: "Computer Science Club",
      date: "2025-12-18",
      time: "2:00 PM",
      location: "SOE Computer Lab",
      attendees: 75,
      category: "Workshop"
    }
  ]);

  // Seed locations
  console.log("Seeding locations...");
  await db.insert(locations).values([
    {
      name: "School of Engineering (SOE)",
      type: "building",
      latitude: "-12.8406",
      longitude: "28.2293",
      description: "Engineering complex with labs and lecture halls"
    },
    {
      name: "Main Library",
      type: "building",
      latitude: "-12.8386",
      longitude: "28.2293",
      description: "CBU Main Library with study areas"
    },
    {
      name: "School of Business (SOB)",
      type: "building",
      latitude: "-12.8399",
      longitude: "28.2305",
      description: "Business studies and MBA programs"
    },
    {
      name: "Student Center",
      type: "building",
      latitude: "-12.8403",
      longitude: "28.2288",
      description: "Student activities and services hub"
    },
    {
      name: "Campus Cafe",
      type: "business",
      latitude: "-12.8396",
      longitude: "28.2293",
      description: "Coffee, snacks & light meals",
      details: "Student discounts available"
    },
    {
      name: "CBU Bookshop",
      type: "business",
      latitude: "-12.8409",
      longitude: "28.2290",
      description: "Textbooks & stationery",
      details: "Open 8 AM - 5 PM"
    },
    {
      name: "Student Cafeteria",
      type: "business",
      latitude: "-12.8401",
      longitude: "28.2285",
      description: "Affordable meals and snacks",
      details: "Student meal plans accepted"
    },
    {
      name: "Jambo Cafe",
      type: "business",
      latitude: "-12.8398",
      longitude: "28.2300",
      description: "Fast food and drinks",
      details: "Free WiFi available"
    },
    {
      name: "Room A101",
      type: "room",
      latitude: "-12.8408",
      longitude: "28.2295",
      status: "free",
      description: "Engineering study room",
      details: "Whiteboard, 12 seats"
    },
    {
      name: "Room B201",
      type: "room",
      latitude: "-12.8387",
      longitude: "28.2294",
      status: "free",
      description: "Library quiet study room",
      details: "Individual desks, silent zone"
    },
    {
      name: "Room C301",
      type: "room",
      latitude: "-12.8400",
      longitude: "28.2306",
      status: "unknown",
      description: "Business classroom",
      details: "Projector, group tables"
    },
    {
      name: "Room LIB-301",
      type: "room",
      latitude: "-12.8385",
      longitude: "28.2292",
      status: "free",
      description: "Silent study zone",
      details: "Maximum capacity: 20"
    }
  ]);

  console.log("✅ Database seeded successfully!");
  console.log(`   - 12 rooms`);
  console.log(`   - 8 businesses`);
  console.log(`   - 8 events`);
  console.log(`   - 12 locations`);
  
  process.exit(0);
}

seed().catch((error) => {
  console.error("❌ Error seeding database:", error);
  process.exit(1);
});