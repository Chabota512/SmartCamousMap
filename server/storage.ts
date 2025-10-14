import { 
  type User, 
  type InsertUser,
  type Room,
  type InsertRoom,
  type Business,
  type InsertBusiness,
  type Event,
  type InsertEvent,
  type Location,
  type InsertLocation,
  type RoomRating,
  type InsertRoomRating
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Room methods
  getAllRooms(): Promise<Room[]>;
  getRoomById(id: string): Promise<Room | undefined>;
  createRoom(room: InsertRoom): Promise<Room>;
  updateRoomStatus(id: string, status: "free" | "occupied" | "unknown"): Promise<Room | undefined>;
  addRoomRating(rating: InsertRoomRating): Promise<RoomRating>;
  getRoomRatings(roomId: string): Promise<RoomRating[]>;

  // Business methods
  getAllBusinesses(): Promise<Business[]>;
  getBusinessById(id: string): Promise<Business | undefined>;
  createBusiness(business: InsertBusiness): Promise<Business>;
  updateBusiness(id: string, business: Partial<InsertBusiness>): Promise<Business | undefined>;
  deleteBusiness(id: string): Promise<boolean>;

  // Event methods
  getAllEvents(): Promise<Event[]>;
  getEventById(id: string): Promise<Event | undefined>;
  createEvent(event: InsertEvent): Promise<Event>;
  updateEvent(id: string, event: Partial<InsertEvent>): Promise<Event | undefined>;
  deleteEvent(id: string): Promise<boolean>;

  // Location methods
  getAllLocations(): Promise<Location[]>;
  getLocationById(id: string): Promise<Location | undefined>;
  createLocation(location: InsertLocation): Promise<Location>;
  updateLocation(id: string, location: Partial<InsertLocation>): Promise<Location | undefined>;
  deleteLocation(id: string): Promise<boolean>;

  // Dashboard stats
  getDashboardStats(): Promise<{
    availableRooms: number;
    businesses: number;
    eventsToday: number;
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private rooms: Map<string, Room> = new Map();
  private businesses: Map<string, Business> = new Map();
  private events: Map<string, Event> = new Map();
  private locations: Map<string, Location> = new Map();
  private roomRatings: Map<string, RoomRating> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Seed Rooms
    const roomsData: Omit<Room, 'id' | 'createdAt'>[] = [
      { roomNumber: "101", building: "Main Library", status: "free", distance: "200m", quietness: 9, groupFriendly: 3, lighting: 8 },
      { roomNumber: "102", building: "Main Library", status: "occupied", distance: "200m", quietness: 8, groupFriendly: 4, lighting: 7 },
      { roomNumber: "103", building: "Main Library", status: "free", distance: "200m", quietness: 7, groupFriendly: 6, lighting: 9 },
      { roomNumber: "201", building: "Science Block", status: "free", distance: "350m", quietness: 6, groupFriendly: 8, lighting: 7 },
      { roomNumber: "202", building: "Science Block", status: "unknown", distance: "350m", quietness: 5, groupFriendly: 5, lighting: 6 },
      { roomNumber: "Lab A", building: "Engineering Wing", status: "occupied", distance: "500m", quietness: 4, groupFriendly: 9, lighting: 8 },
      { roomNumber: "Lab B", building: "Engineering Wing", status: "free", distance: "500m", quietness: 5, groupFriendly: 8, lighting: 7 },
      { roomNumber: "301", building: "Student Center", status: "free", distance: "150m", quietness: 6, groupFriendly: 7, lighting: 8 },
    ];

    roomsData.forEach(room => {
      const id = randomUUID();
      this.rooms.set(id, {
        id,
        ...room,
        createdAt: new Date(),
      });
    });

    // Seed Businesses
    const businessesData: Omit<Business, 'id' | 'createdAt'>[] = [
      { name: "Campus Café", category: "Food & Drinks", hours: "7:00 AM - 6:00 PM", description: "Fresh coffee and pastries", distance: "100m", logo: null },
      { name: "Bookstore", category: "Shopping", hours: "8:00 AM - 5:00 PM", description: "Textbooks and supplies", distance: "150m", logo: null },
      { name: "Print Shop", category: "Services", hours: "9:00 AM - 4:00 PM", description: "Printing and copying services", distance: "200m", logo: null },
      { name: "Student Lounge", category: "Recreation", hours: "24/7", description: "Relaxation and gaming area", distance: "180m", logo: null },
      { name: "Pizza Corner", category: "Food & Drinks", hours: "11:00 AM - 9:00 PM", description: "Quick pizza slices and drinks", distance: "250m", logo: null },
      { name: "Tech Hub", category: "Services", hours: "8:00 AM - 6:00 PM", description: "IT support and gadgets", distance: "300m", logo: null },
    ];

    businessesData.forEach(business => {
      const id = randomUUID();
      this.businesses.set(id, {
        id,
        ...business,
        createdAt: new Date(),
      });
    });

    // Seed Events
    const eventsData: Omit<Event, 'id' | 'createdAt'>[] = [
      { title: "Tech Talk: AI in Education", organizer: "CS Department", date: "Jan 15, 2025", time: "2:00 PM", location: "Auditorium A", attendees: 45, category: "Academic", image: null },
      { title: "Campus Orientation", organizer: "Student Affairs", date: "Jan 10, 2025", time: "9:00 AM", location: "Main Hall", attendees: 120, category: "General", image: null },
      { title: "Football Match", organizer: "Sports Club", date: "Jan 12, 2025", time: "4:00 PM", location: "Sports Ground", attendees: 80, category: "Sports", image: null },
      { title: "Music Concert", organizer: "Arts Society", date: "Jan 18, 2025", time: "7:00 PM", location: "Theater", attendees: 150, category: "Entertainment", image: null },
      { title: "Career Fair", organizer: "Career Services", date: "Jan 20, 2025", time: "10:00 AM", location: "Exhibition Hall", attendees: 200, category: "Career", image: null },
      { title: "Hackathon 2025", organizer: "Tech Club", date: "Jan 25, 2025", time: "8:00 AM", location: "Computer Lab", attendees: 60, category: "Academic", image: null },
    ];

    eventsData.forEach(event => {
      const id = randomUUID();
      this.events.set(id, {
        id,
        ...event,
        createdAt: new Date(),
      });
    });

    // Seed Locations (for map markers)
    const locationsData: Omit<Location, 'id' | 'createdAt'>[] = [
      { name: "Main Library", type: "building", latitude: "-12.8345", longitude: "28.2487", status: null, description: "Central library with study rooms", details: "5 floors, 8 study rooms" },
      { name: "Science Block", type: "building", latitude: "-12.8355", longitude: "28.2495", status: null, description: "Science and lab facilities", details: "3 floors, multiple labs" },
      { name: "Engineering Wing", type: "building", latitude: "-12.8338", longitude: "28.2502", status: null, description: "Engineering labs and classrooms", details: "4 floors, specialized equipment" },
      { name: "Student Center", type: "building", latitude: "-12.8352", longitude: "28.2478", status: null, description: "Student activities and services", details: "Recreation, cafeteria, offices" },
      { name: "Room 101", type: "room", latitude: "-12.8346", longitude: "28.2488", status: "free", description: "Quiet study room", details: "Capacity: 4 people" },
      { name: "Room 201", type: "room", latitude: "-12.8356", longitude: "28.2496", status: "free", description: "Group study room", details: "Capacity: 8 people" },
      { name: "Campus Café", type: "business", latitude: "-12.8349", longitude: "28.2482", status: null, description: "Coffee and snacks", details: "Open 7 AM - 6 PM" },
      { name: "Bookstore", type: "business", latitude: "-12.8351", longitude: "28.2485", status: null, description: "Books and supplies", details: "Open 8 AM - 5 PM" },
    ];

    locationsData.forEach(location => {
      const id = randomUUID();
      this.locations.set(id, {
        id,
        ...location,
        createdAt: new Date(),
      });
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(u => u.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const user: User = {
      id: randomUUID(),
      ...insertUser,
    };
    this.users.set(user.id, user);
    return user;
  }

  // Room methods
  async getAllRooms(): Promise<Room[]> {
    return Array.from(this.rooms.values());
  }

  async getRoomById(id: string): Promise<Room | undefined> {
    return this.rooms.get(id);
  }

  async createRoom(insertRoom: InsertRoom): Promise<Room> {
    const room: Room = {
      id: randomUUID(),
      roomNumber: insertRoom.roomNumber,
      building: insertRoom.building,
      status: insertRoom.status ?? "unknown",
      distance: insertRoom.distance ?? null,
      quietness: insertRoom.quietness ?? 5,
      groupFriendly: insertRoom.groupFriendly ?? 5,
      lighting: insertRoom.lighting ?? 5,
      createdAt: new Date(),
    };
    this.rooms.set(room.id, room);
    return room;
  }

  async updateRoomStatus(id: string, status: "free" | "occupied" | "unknown"): Promise<Room | undefined> {
    const room = this.rooms.get(id);
    if (!room) return undefined;
    
    const updatedRoom = { ...room, status };
    this.rooms.set(id, updatedRoom);
    return updatedRoom;
  }

  async addRoomRating(rating: InsertRoomRating): Promise<RoomRating> {
    const roomRating: RoomRating = {
      id: randomUUID(),
      roomId: rating.roomId,
      userId: rating.userId ?? null,
      quietness: rating.quietness,
      groupFriendly: rating.groupFriendly,
      lighting: rating.lighting,
      createdAt: new Date(),
    };
    this.roomRatings.set(roomRating.id, roomRating);

    // Update room's average ratings
    const ratings = await this.getRoomRatings(rating.roomId);
    const room = this.rooms.get(rating.roomId);
    if (room) {
      const avgQuietness = Math.round(ratings.reduce((sum, r) => sum + r.quietness, 0) / ratings.length);
      const avgGroupFriendly = Math.round(ratings.reduce((sum, r) => sum + r.groupFriendly, 0) / ratings.length);
      const avgLighting = Math.round(ratings.reduce((sum, r) => sum + r.lighting, 0) / ratings.length);
      
      this.rooms.set(rating.roomId, {
        ...room,
        quietness: avgQuietness,
        groupFriendly: avgGroupFriendly,
        lighting: avgLighting,
      });
    }

    return roomRating;
  }

  async getRoomRatings(roomId: string): Promise<RoomRating[]> {
    return Array.from(this.roomRatings.values()).filter(r => r.roomId === roomId);
  }

  // Business methods
  async getAllBusinesses(): Promise<Business[]> {
    return Array.from(this.businesses.values());
  }

  async getBusinessById(id: string): Promise<Business | undefined> {
    return this.businesses.get(id);
  }

  async createBusiness(insertBusiness: InsertBusiness): Promise<Business> {
    const business: Business = {
      id: randomUUID(),
      name: insertBusiness.name,
      category: insertBusiness.category,
      hours: insertBusiness.hours,
      description: insertBusiness.description ?? null,
      distance: insertBusiness.distance ?? null,
      logo: insertBusiness.logo ?? null,
      createdAt: new Date(),
    };
    this.businesses.set(business.id, business);
    return business;
  }

  async updateBusiness(id: string, updates: Partial<InsertBusiness>): Promise<Business | undefined> {
    const business = this.businesses.get(id);
    if (!business) return undefined;

    const updatedBusiness = { ...business, ...updates };
    this.businesses.set(id, updatedBusiness);
    return updatedBusiness;
  }

  async deleteBusiness(id: string): Promise<boolean> {
    return this.businesses.delete(id);
  }

  // Event methods
  async getAllEvents(): Promise<Event[]> {
    return Array.from(this.events.values());
  }

  async getEventById(id: string): Promise<Event | undefined> {
    return this.events.get(id);
  }

  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    const event: Event = {
      id: randomUUID(),
      title: insertEvent.title,
      organizer: insertEvent.organizer,
      date: insertEvent.date,
      time: insertEvent.time,
      location: insertEvent.location,
      attendees: insertEvent.attendees ?? 0,
      category: insertEvent.category,
      image: insertEvent.image ?? null,
      createdAt: new Date(),
    };
    this.events.set(event.id, event);
    return event;
  }

  async updateEvent(id: string, updates: Partial<InsertEvent>): Promise<Event | undefined> {
    const event = this.events.get(id);
    if (!event) return undefined;

    const updatedEvent = { ...event, ...updates };
    this.events.set(id, updatedEvent);
    return updatedEvent;
  }

  async deleteEvent(id: string): Promise<boolean> {
    return this.events.delete(id);
  }

  // Location methods
  async getAllLocations(): Promise<Location[]> {
    return Array.from(this.locations.values());
  }

  async getLocationById(id: string): Promise<Location | undefined> {
    return this.locations.get(id);
  }

  async createLocation(insertLocation: InsertLocation): Promise<Location> {
    const location: Location = {
      id: randomUUID(),
      name: insertLocation.name,
      type: insertLocation.type,
      latitude: insertLocation.latitude,
      longitude: insertLocation.longitude,
      status: insertLocation.status ?? null,
      description: insertLocation.description ?? null,
      details: insertLocation.details ?? null,
      createdAt: new Date(),
    };
    this.locations.set(location.id, location);
    return location;
  }

  async updateLocation(id: string, updates: Partial<InsertLocation>): Promise<Location | undefined> {
    const location = this.locations.get(id);
    if (!location) return undefined;

    const updatedLocation = { ...location, ...updates };
    this.locations.set(id, updatedLocation);
    return updatedLocation;
  }

  async deleteLocation(id: string): Promise<boolean> {
    return this.locations.delete(id);
  }

  // Dashboard stats
  async getDashboardStats(): Promise<{
    availableRooms: number;
    businesses: number;
    eventsToday: number;
  }> {
    const now = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const today = `${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;

    const availableRooms = Array.from(this.rooms.values()).filter(r => r.status === "free").length;
    const businessesCount = this.businesses.size;
    const eventsToday = Array.from(this.events.values()).filter(e => e.date === today).length;

    return {
      availableRooms,
      businesses: businessesCount,
      eventsToday,
    };
  }
}

export const storage = new MemStorage();
