import { db } from "./db";
import { 
  users, rooms, businesses, events, locations, roomRatings,
  type InsertUser, type User,
  type InsertRoom, type Room,
  type InsertBusiness, type Business,
  type InsertEvent, type Event,
  type InsertLocation, type Location,
  type InsertRoomRating, type RoomRating
} from "@shared/schema";
import { eq, and, sql, like, or, desc, asc } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | null>;
  getUserByUsername(username: string): Promise<User | null>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, data: Partial<InsertUser>): Promise<User | null>;

  // Rooms
  getAllRooms(): Promise<Room[]>;
  getRoomById(id: string): Promise<Room | null>;
  createRoom(room: InsertRoom): Promise<Room>;
  updateRoom(id: string, data: Partial<InsertRoom>): Promise<Room | null>;
  deleteRoom(id: string): Promise<boolean>;
  updateRoomStatus(id: string, status: "free" | "occupied" | "unknown"): Promise<Room | null>;
  getRoomsByBuilding(building: string): Promise<Room[]>;
  searchRooms(query: string): Promise<Room[]>;

  // Businesses
  getAllBusinesses(): Promise<Business[]>;
  getBusinessById(id: string): Promise<Business | null>;
  createBusiness(business: InsertBusiness): Promise<Business>;
  updateBusiness(id: string, data: Partial<InsertBusiness>): Promise<Business | null>;
  deleteBusiness(id: string): Promise<boolean>;
  searchBusinesses(query: string): Promise<Business[]>;
  getBusinessesByCategory(category: string): Promise<Business[]>;

  // Events
  getAllEvents(): Promise<Event[]>;
  getEventById(id: string): Promise<Event | null>;
  createEvent(event: InsertEvent): Promise<Event>;
  updateEvent(id: string, data: Partial<InsertEvent>): Promise<Event | null>;
  deleteEvent(id: string): Promise<boolean>;
  searchEvents(query: string): Promise<Event[]>;

  // Locations
  getAllLocations(): Promise<Location[]>;
  getLocationById(id: string): Promise<Location | null>;
  createLocation(location: InsertLocation): Promise<Location>;
  updateLocation(id: string, data: Partial<InsertLocation>): Promise<Location | null>;
  deleteLocation(id: string): Promise<boolean>;
  getLocationsByType(type: "building" | "room" | "business"): Promise<Location[]>;

  // Room Ratings
  getRoomRatings(roomId: string): Promise<RoomRating[]>;
  addRoomRating(rating: InsertRoomRating): Promise<RoomRating>;
  updateRoomAverages(roomId: string): Promise<void>;

  // Dashboard
  getDashboardStats(): Promise<{
    availableRooms: number;
    totalBusinesses: number;
    upcomingEvents: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | null> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0] || null;
  }

  async getUserByUsername(username: string): Promise<User | null> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0] || null;
  }

  async createUser(user: InsertUser): Promise<User> {
    const result = await db.insert(users).values(user).returning();
    return result[0];
  }

  async updateUser(id: string, data: Partial<InsertUser>): Promise<User | null> {
    const result = await db.update(users).set(data).where(eq(users.id, id)).returning();
    return result[0] || null;
  }

  // Rooms
  async getAllRooms(): Promise<Room[]> {
    return await db.select().from(rooms).orderBy(asc(rooms.building), asc(rooms.roomNumber));
  }

  async getRoomById(id: string): Promise<Room | null> {
    const result = await db.select().from(rooms).where(eq(rooms.id, id)).limit(1);
    return result[0] || null;
  }

  async createRoom(room: InsertRoom): Promise<Room> {
    const result = await db.insert(rooms).values(room).returning();
    return result[0];
  }

  async updateRoom(id: string, data: Partial<InsertRoom>): Promise<Room | null> {
    const result = await db.update(rooms).set(data).where(eq(rooms.id, id)).returning();
    return result[0] || null;
  }

  async deleteRoom(id: string): Promise<boolean> {
    const result = await db.delete(rooms).where(eq(rooms.id, id)).returning();
    return result.length > 0;
  }

  async updateRoomStatus(id: string, status: "free" | "occupied" | "unknown"): Promise<Room | null> {
    const result = await db.update(rooms).set({ status }).where(eq(rooms.id, id)).returning();
    return result[0] || null;
  }

  async getRoomsByBuilding(building: string): Promise<Room[]> {
    return await db.select().from(rooms).where(eq(rooms.building, building));
  }

  async searchRooms(query: string): Promise<Room[]> {
    const searchPattern = `%${query}%`;
    return await db.select().from(rooms).where(
      or(
        like(rooms.roomNumber, searchPattern),
        like(rooms.building, searchPattern)
      )
    );
  }

  // Businesses
  async getAllBusinesses(): Promise<Business[]> {
    return await db.select().from(businesses).orderBy(asc(businesses.name));
  }

  async getBusinessById(id: string): Promise<Business | null> {
    const result = await db.select().from(businesses).where(eq(businesses.id, id)).limit(1);
    return result[0] || null;
  }

  async createBusiness(business: InsertBusiness): Promise<Business> {
    const result = await db.insert(businesses).values(business).returning();
    return result[0];
  }

  async updateBusiness(id: string, data: Partial<InsertBusiness>): Promise<Business | null> {
    const result = await db.update(businesses).set(data).where(eq(businesses.id, id)).returning();
    return result[0] || null;
  }

  async deleteBusiness(id: string): Promise<boolean> {
    const result = await db.delete(businesses).where(eq(businesses.id, id)).returning();
    return result.length > 0;
  }

  async searchBusinesses(query: string): Promise<Business[]> {
    const searchPattern = `%${query}%`;
    return await db.select().from(businesses).where(
      or(
        like(businesses.name, searchPattern),
        like(businesses.category, searchPattern),
        like(businesses.description, searchPattern)
      )
    );
  }

  async getBusinessesByCategory(category: string): Promise<Business[]> {
    return await db.select().from(businesses).where(eq(businesses.category, category));
  }

  // Events
  async getAllEvents(): Promise<Event[]> {
    return await db.select().from(events).orderBy(desc(events.date));
  }

  async getEventById(id: string): Promise<Event | null> {
    const result = await db.select().from(events).where(eq(events.id, id)).limit(1);
    return result[0] || null;
  }

  async createEvent(event: InsertEvent): Promise<Event> {
    const result = await db.insert(events).values(event).returning();
    return result[0];
  }

  async updateEvent(id: string, data: Partial<InsertEvent>): Promise<Event | null> {
    const result = await db.update(events).set(data).where(eq(events.id, id)).returning();
    return result[0] || null;
  }

  async deleteEvent(id: string): Promise<boolean> {
    const result = await db.delete(events).where(eq(events.id, id)).returning();
    return result.length > 0;
  }

  async searchEvents(query: string): Promise<Event[]> {
    const searchPattern = `%${query}%`;
    return await db.select().from(events).where(
      or(
        like(events.title, searchPattern),
        like(events.organizer, searchPattern),
        like(events.category, searchPattern)
      )
    );
  }

  // Locations
  async getAllLocations(): Promise<Location[]> {
    return await db.select().from(locations).orderBy(asc(locations.name));
  }

  async getLocationById(id: string): Promise<Location | null> {
    const result = await db.select().from(locations).where(eq(locations.id, id)).limit(1);
    return result[0] || null;
  }

  async createLocation(location: InsertLocation): Promise<Location> {
    const result = await db.insert(locations).values(location).returning();
    return result[0];
  }

  async updateLocation(id: string, data: Partial<InsertLocation>): Promise<Location | null> {
    const result = await db.update(locations).set(data).where(eq(locations.id, id)).returning();
    return result[0] || null;
  }

  async deleteLocation(id: string): Promise<boolean> {
    const result = await db.delete(locations).where(eq(locations.id, id)).returning();
    return result.length > 0;
  }

  async getLocationsByType(type: "building" | "room" | "business"): Promise<Location[]> {
    return await db.select().from(locations).where(eq(locations.type, type));
  }

  // Room Ratings
  async getRoomRatings(roomId: string): Promise<RoomRating[]> {
    return await db.select().from(roomRatings).where(eq(roomRatings.roomId, roomId));
  }

  async addRoomRating(rating: InsertRoomRating): Promise<RoomRating> {
    const result = await db.insert(roomRatings).values(rating).returning();
    await this.updateRoomAverages(rating.roomId);
    return result[0];
  }

  async updateRoomAverages(roomId: string): Promise<void> {
    const ratings = await this.getRoomRatings(roomId);
    if (ratings.length === 0) return;

    const avgQuietness = Math.round(
      ratings.reduce((sum, r) => sum + r.quietness, 0) / ratings.length
    );
    const avgGroupFriendly = Math.round(
      ratings.reduce((sum, r) => sum + r.groupFriendly, 0) / ratings.length
    );
    const avgLighting = Math.round(
      ratings.reduce((sum, r) => sum + r.lighting, 0) / ratings.length
    );

    await db.update(rooms).set({
      quietness: avgQuietness,
      groupFriendly: avgGroupFriendly,
      lighting: avgLighting
    }).where(eq(rooms.id, roomId));
  }

  // Dashboard
  async getDashboardStats(): Promise<{
    availableRooms: number;
    totalBusinesses: number;
    upcomingEvents: number;
  }> {
    const [availableRoomsResult] = await db
      .select({ count: sql<number>`count(*)` })
      .from(rooms)
      .where(eq(rooms.status, 'free'));

    const [totalBusinessesResult] = await db
      .select({ count: sql<number>`count(*)` })
      .from(businesses);

    const [upcomingEventsResult] = await db
      .select({ count: sql<number>`count(*)` })
      .from(events);

    return {
      availableRooms: Number(availableRoomsResult?.count || 0),
      totalBusinesses: Number(totalBusinessesResult?.count || 0),
      upcomingEvents: Number(upcomingEventsResult?.count || 0)
    };
  }
}

export const storage = new DatabaseStorage();