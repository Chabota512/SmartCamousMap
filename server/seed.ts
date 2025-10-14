import { storage } from "./storage";

async function seed() {
  console.log("Starting database seed...");

  try {
    // Seed rooms
    const rooms = [
      {
        roomNumber: 'SOE-G12',
        building: 'School of Engineering',
        status: 'free' as const,
        distance: '250m',
        quietness: 9,
        groupFriendly: 7,
        lighting: 8,
      },
      {
        roomNumber: 'SOS-201',
        building: 'School of Science',
        status: 'occupied' as const,
        distance: '180m',
        quietness: 6,
        groupFriendly: 9,
        lighting: 7,
      },
      {
        roomNumber: 'LIB-201',
        building: 'Main Library',
        status: 'free' as const,
        distance: '120m',
        quietness: 10,
        groupFriendly: 5,
        lighting: 9,
      },
      {
        roomNumber: 'SOB-305',
        building: 'School of Business',
        status: 'unknown' as const,
        distance: '310m',
        quietness: 7,
        groupFriendly: 8,
        lighting: 6,
      },
      {
        roomNumber: 'LIB-G05',
        building: 'Main Library',
        status: 'free' as const,
        distance: '100m',
        quietness: 10,
        groupFriendly: 4,
        lighting: 9,
      },
      {
        roomNumber: 'SOE-202',
        building: 'School of Engineering',
        status: 'free' as const,
        distance: '260m',
        quietness: 8,
        groupFriendly: 8,
        lighting: 7,
      },
    ];

    for (const room of rooms) {
      await storage.createRoom(room);
    }
    console.log(`✓ Seeded ${rooms.length} rooms`);

    // Seed businesses
    const businesses = [
      {
        name: 'Campus Cafe',
        category: 'Food & Drinks',
        hours: '7:00 AM - 7:00 PM',
        description: 'Fresh coffee, nshima, snacks and light meals. Student discounts!',
        distance: '150m',
      },
      {
        name: 'CBU Bookshop',
        category: 'Books & Stationery',
        hours: '8:00 AM - 5:00 PM',
        description: 'Textbooks, printing services, and school supplies',
        distance: '200m',
      },
      {
        name: 'Student Cafeteria',
        category: 'Food & Drinks',
        hours: '6:00 AM - 8:00 PM',
        description: 'Affordable meals and snacks for CBU students',
        distance: '80m',
      },
      {
        name: 'Jambo Cafe',
        category: 'Food & Drinks',
        hours: '8:00 AM - 6:00 PM',
        description: 'Fast food, drinks, and study-friendly atmosphere',
        distance: '220m',
      },
      {
        name: 'CBU Print & Copy',
        category: 'Services',
        hours: '8:00 AM - 6:00 PM',
        description: 'Quick printing, photocopying, and binding services',
        distance: '110m',
      },
      {
        name: 'Campus Shop',
        category: 'Retail',
        hours: '8:00 AM - 6:00 PM',
        description: 'Groceries, toiletries, and daily essentials',
        distance: '95m',
      },
    ];

    for (const business of businesses) {
      await storage.createBusiness(business);
    }
    console.log(`✓ Seeded ${businesses.length} businesses`);

    // Seed events
    const events = [
      {
        title: 'Engineering Expo 2025',
        organizer: 'School of Engineering',
        date: 'Oct 20, 2025',
        time: '2:00 PM',
        location: 'SOE Main Hall',
        attendees: 245,
        category: 'Workshop',
      },
      {
        title: 'CBU Cultural Festival',
        organizer: 'Student Union',
        date: 'Oct 25, 2025',
        time: '10:00 AM',
        location: 'Main Grounds',
        attendees: 850,
        category: 'Festival',
      },
      {
        title: 'Mining Industry Career Fair',
        organizer: 'Career Services',
        date: 'Oct 22, 2025',
        time: '9:00 AM',
        location: 'Student Center',
        attendees: 420,
        category: 'Career',
      },
      {
        title: 'Innovation & Entrepreneurship Summit',
        organizer: 'Business Incubator',
        date: 'Oct 28, 2025',
        time: '1:00 PM',
        location: 'School of Business',
        attendees: 156,
        category: 'Competition',
      },
      {
        title: 'Environmental Sustainability Week',
        organizer: 'CBU Green Society',
        date: 'Nov 1, 2025',
        time: '8:00 AM',
        location: 'Campus-wide',
        attendees: 380,
        category: 'Campaign',
      },
      {
        title: 'Science & Technology Symposium',
        organizer: 'School of Science',
        date: 'Nov 5, 2025',
        time: '10:00 AM',
        location: 'SOS Auditorium',
        attendees: 198,
        category: 'Academic',
      },
    ];

    for (const event of events) {
      await storage.createEvent(event);
    }
    console.log(`✓ Seeded ${events.length} events`);

    // Seed locations
    const locations = [
      {
        name: 'School of Engineering (SOE)',
        type: 'building' as const,
        latitude: '-12.8406',
        longitude: '28.2293',
        description: 'Engineering complex with labs and lecture halls',
      },
      {
        name: 'SOE-G12',
        type: 'room' as const,
        latitude: '-12.8416',
        longitude: '28.2303',
        status: 'free' as const,
        description: 'Computer Lab',
        details: '40 workstations, projector, AC',
      },
      {
        name: 'SOS-201',
        type: 'room' as const,
        latitude: '-12.8396',
        longitude: '28.2283',
        status: 'occupied' as const,
        description: 'Lecture Hall',
        details: '100 seating capacity',
      },
      {
        name: 'Campus Cafe',
        type: 'business' as const,
        latitude: '-12.8396',
        longitude: '28.2293',
        description: 'Coffee, snacks & light meals',
        details: 'Student discounts available',
      },
      {
        name: 'Main Library',
        type: 'building' as const,
        latitude: '-12.8386',
        longitude: '28.2293',
        description: 'CBU Main Library with study areas',
      },
      {
        name: 'LIB-201',
        type: 'room' as const,
        latitude: '-12.8389',
        longitude: '28.2296',
        status: 'free' as const,
        description: 'Group study room',
        details: 'Whiteboard, 10-person table',
      },
      {
        name: 'CBU Bookshop',
        type: 'business' as const,
        latitude: '-12.8409',
        longitude: '28.2290',
        description: 'Textbooks & stationery',
        details: 'Open 8 AM - 5 PM',
      },
      {
        name: 'School of Business (SOB)',
        type: 'building' as const,
        latitude: '-12.8399',
        longitude: '28.2305',
        description: 'Business studies and MBA programs',
      },
      {
        name: 'Student Center',
        type: 'building' as const,
        latitude: '-12.8403',
        longitude: '28.2288',
        description: 'Student activities and services hub',
      },
    ];

    for (const location of locations) {
      await storage.createLocation(location);
    }
    console.log(`✓ Seeded ${locations.length} locations`);

    console.log("✅ Database seed completed successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }

  process.exit(0);
}

seed();
