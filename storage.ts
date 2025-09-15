import { type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

// Interface for portfolio-related storage operations
export interface IStorage {
  // User management
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Portfolio-specific methods (for future expansion)
  // saveContactMessage(message: ContactMessage): Promise<void>;
  // getPortfolioSettings(): Promise<PortfolioSettings>;
  // updatePortfolioSettings(settings: PortfolioSettings): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contactMessages: Array<any> = [];
  private portfolioSettings: any = {
    linkedinUrl: "",
    instagramUrl: "",
    heroTitle: "Hi, I'm David",
    logoPath: "image.png"
  };

  constructor() {
    this.users = new Map();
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

  // Portfolio-specific methods
  async saveContactMessage(message: any): Promise<void> {
    this.contactMessages.push({
      ...message,
      id: randomUUID(),
      timestamp: new Date().toISOString()
    });
  }

  async getContactMessages(): Promise<any[]> {
    return this.contactMessages;
  }

  async getPortfolioSettings(): Promise<any> {
    return this.portfolioSettings;
  }

  async updatePortfolioSettings(settings: any): Promise<void> {
    this.portfolioSettings = { ...this.portfolioSettings, ...settings };
  }
}

export const storage = new MemStorage();