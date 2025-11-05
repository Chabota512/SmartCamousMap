import { db } from "./db";
import { rooms, businesses, events, locations } from "@shared/schema";

async function seed() {
  console.log("🌱 Seeding database...");

  // Seed rooms
  await db.insert(rooms).values([
    {
      roomNumber: "SOS-G12",
      building: "School of Science Building",
      status: "free",
      distance: "85m away",
      quietness: 8,
      groupFriendly: 6,
      lighting: 9
    },
    {
      roomNumber: "LIB-201",
      building: "Main Library",
      status: "free",
      distance: "120m away",
      quietness: 9,
      groupFriendly: 5,
      lighting: 8
    },
    {
      roomNumber: "SOE-302",
      building: "School of Engineering",
      status: "occupied",
      distance: "150m away",
      quietness: 6,
      groupFriendly: 8,
      lighting: 7
    },
    {
      roomNumber: "SOB-105",
      building: "School of Business",
      status: "free",
      distance: "200m away",
      quietness: 7,
      groupFriendly: 7,
      lighting: 8
    },
    {
      roomNumber: "LIB-305",
      building: "Main Library",
      status: "unknown",
      distance: "125m away",
      quietness: 8,
      groupFriendly: 4,
      lighting: 7
    }
  ]);

  // Seed businesses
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
    }
  ]);

  // Seed events
  await db.insert(events).values([
    {
      title: "Engineering Expo 2025",
      organizer: "School of Engineering",
      date: "Oct 20, 2025",
      time: "2:00 PM",
      location: "SOE Main Hall",
      attendees: 245,
      category: "Workshop"
    },
    {
      title: "CBU Cultural Festival",
      organizer: "Student Union",
      date: "Oct 25, 2025",
      time: "10:00 AM",
      location: "Main Grounds",
      attendees: 850,
      category: "Festival"
    },
    {
      title: "Mining Industry Career Fair",
      organizer: "Career Services",
      date: "Oct 22, 2025",
      time: "9:00 AM",
      location: "Student Center",
      attendees: 420,
      category: "Career"
    },
    {
      title: "Innovation & Entrepreneurship Summit",
      organizer: "Business Incubator",
      date: "Oct 28, 2025",
      time: "1:00 PM",
      location: "School of Business",
      attendees: 156,
      category: "Competition"
    },
    {
      title: "Environmental Sustainability Week",
      organizer: "CBU Green Society",
      date: "Nov 1, 2025",
      time: "8:00 AM",
      location: "Campus-wide",
      attendees: 380,
      category: "Campaign"
    },
    {
      title: "Science & Technology Symposium",
      organizer: "School of Science",
      date: "Nov 5, 2025",
      time: "10:00 AM",
      location: "SOS Auditorium",
      attendees: 198,
      category: "Academic"
    }
  ]);

  // Seed locations
  await db.insert(locations).values([
    {
      name: "School of Engineering (SOE)",
      type: "building",
      latitude: "-12.8406",
      longitude: "28.2293",
      description: "Engineering complex with labs and lecture halls"
    },
    {
      name: "SOE-G12",
      type: "room",
      latitude: "-12.8416",
      longitude: "28.2303",
      status: "free",
      description: "Computer Lab",
      details: "40 workstations, projector, AC"
    },
    {
      name: "SOS-201",
      type: "room",
      latitude: "-12.8396",
      longitude: "28.2283",
      status: "occupied",
      description: "Lecture Hall",
      details: "100 seating capacity"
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
      name: "Main Library",
      type: "building",
      latitude: "-12.8386",
      longitude: "28.2293",
      description: "CBU Main Library with study areas"
    },
    {
      name: "LIB-201",
      type: "room",
      latitude: "-12.8389",
      longitude: "28.2296",
      status: "free",
      description: "Group study room",
      details: "Whiteboard, 10-person table"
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
    }
  ]);

  console.log("✅ Database seeded successfully!");
}

seed().catch(console.error);