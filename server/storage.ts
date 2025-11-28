import { type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";
import * as fs from "fs";
import * as path from "path";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getViewCount(): Promise<number>;
  incrementViewCount(): Promise<number>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private viewCount: number;
  private viewCountFile: string;

  constructor() {
    this.users = new Map();
    this.viewCountFile = path.join(process.cwd(), '.viewcount');
    this.viewCount = this.loadViewCount();
  }

  private loadViewCount(): number {
    try {
      if (fs.existsSync(this.viewCountFile)) {
        const data = fs.readFileSync(this.viewCountFile, 'utf-8');
        const count = parseInt(data, 10);
        return isNaN(count) ? 0 : count;
      }
    } catch (error) {
      console.warn('Failed to load view count from file:', error);
    }
    return 0;
  }

  private saveViewCount(count: number): void {
    try {
      fs.writeFileSync(this.viewCountFile, count.toString(), 'utf-8');
    } catch (error) {
      console.warn('Failed to save view count to file:', error);
    }
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getViewCount(): Promise<number> {
    return this.viewCount;
  }

  async incrementViewCount(): Promise<number> {
    this.viewCount += 1;
    this.saveViewCount(this.viewCount);
    return this.viewCount;
  }
}

export const storage = new MemStorage();
