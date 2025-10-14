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
import { db } from "./db";
import { users, rooms, businesses, events, locations, roomRatings } from "@shared/schema";
import { eq, sql } from "drizzle-orm";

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

export class DbStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  // Room methods
  async getAllRooms(): Promise<Room[]> {
    return await db.select().from(rooms);
  }

  async getRoomById(id: string): Promise<Room | undefined> {
    const result = await db.select().from(rooms).where(eq(rooms.id, id)).limit(1);
    return result[0];
  }

  async createRoom(room: InsertRoom): Promise<Room> {
    const result = await db.insert(rooms).values(room).returning();
    return result[0];
  }

  async updateRoomStatus(id: string, status: "free" | "occupied" | "unknown"): Promise<Room | undefined> {
    const result = await db
      .update(rooms)
      .set({ status })
      .where(eq(rooms.id, id))
      .returning();
    return result[0];
  }

  async addRoomRating(rating: InsertRoomRating): Promise<RoomRating> {
    const result = await db.insert(roomRatings).values(rating).returning();
    
    // Update room's average ratings
    const ratings = await this.getRoomRatings(rating.roomId);
    const avgQuietness = Math.round(ratings.reduce((sum, r) => sum + r.quietness, 0) / ratings.length);
    const avgGroupFriendly = Math.round(ratings.reduce((sum, r) => sum + r.groupFriendly, 0) / ratings.length);
    const avgLighting = Math.round(ratings.reduce((sum, r) => sum + r.lighting, 0) / ratings.length);
    
    await db
      .update(rooms)
      .set({
        quietness: avgQuietness,
        groupFriendly: avgGroupFriendly,
        lighting: avgLighting,
      })
      .where(eq(rooms.id, rating.roomId));
    
    return result[0];
  }

  async getRoomRatings(roomId: string): Promise<RoomRating[]> {
    return await db.select().from(roomRatings).where(eq(roomRatings.roomId, roomId));
  }

  // Business methods
  async getAllBusinesses(): Promise<Business[]> {
    return await db.select().from(businesses);
  }

  async getBusinessById(id: string): Promise<Business | undefined> {
    const result = await db.select().from(businesses).where(eq(businesses.id, id)).limit(1);
    return result[0];
  }

  async createBusiness(business: InsertBusiness): Promise<Business> {
    const result = await db.insert(businesses).values(business).returning();
    return result[0];
  }

  async updateBusiness(id: string, business: Partial<InsertBusiness>): Promise<Business | undefined> {
    const result = await db
      .update(businesses)
      .set(business)
      .where(eq(businesses.id, id))
      .returning();
    return result[0];
  }

  async deleteBusiness(id: string): Promise<boolean> {
    const result = await db.delete(businesses).where(eq(businesses.id, id)).returning();
    return result.length > 0;
  }

  // Event methods
  async getAllEvents(): Promise<Event[]> {
    return await db.select().from(events);
  }

  async getEventById(id: string): Promise<Event | undefined> {
    const result = await db.select().from(events).where(eq(events.id, id)).limit(1);
    return result[0];
  }

  async createEvent(event: InsertEvent): Promise<Event> {
    const result = await db.insert(events).values(event).returning();
    return result[0];
  }

  async updateEvent(id: string, event: Partial<InsertEvent>): Promise<Event | undefined> {
    const result = await db
      .update(events)
      .set(event)
      .where(eq(events.id, id))
      .returning();
    return result[0];
  }

  async deleteEvent(id: string): Promise<boolean> {
    const result = await db.delete(events).where(eq(events.id, id)).returning();
    return result.length > 0;
  }

  // Location methods
  async getAllLocations(): Promise<Location[]> {
    return await db.select().from(locations);
  }

  async getLocationById(id: string): Promise<Location | undefined> {
    const result = await db.select().from(locations).where(eq(locations.id, id)).limit(1);
    return result[0];
  }

  async createLocation(location: InsertLocation): Promise<Location> {
    const result = await db.insert(locations).values(location).returning();
    return result[0];
  }

  async updateLocation(id: string, location: Partial<InsertLocation>): Promise<Location | undefined> {
    const result = await db
      .update(locations)
      .set(location)
      .where(eq(locations.id, id))
      .returning();
    return result[0];
  }

  async deleteLocation(id: string): Promise<boolean> {
    const result = await db.delete(locations).where(eq(locations.id, id)).returning();
    return result.length > 0;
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
    
    const availableRoomsResult = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(rooms)
      .where(eq(rooms.status, "free"));
    
    const businessesResult = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(businesses);
    
    const eventsTodayResult = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(events)
      .where(eq(events.date, today));
    
    return {
      availableRooms: availableRoomsResult[0]?.count || 0,
      businesses: businessesResult[0]?.count || 0,
      eventsToday: eventsTodayResult[0]?.count || 0,
    };
  }
}

export const storage = new DbStorage();
