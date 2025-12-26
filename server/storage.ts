import { db } from "./db";
import {
  projects, solutions, stats, clients, industries,
  type Project, type Solution, type Stat, type Client, type Industry,
  type InsertProject, type InsertSolution, type InsertStat, type InsertClient, type InsertIndustry
} from "@shared/schema";

export interface IStorage {
  // Getters
  getProjects(): Promise<Project[]>;
  getSolutions(): Promise<Solution[]>;
  getStats(): Promise<Stat[]>;
  getClients(): Promise<Client[]>;
  getIndustries(): Promise<Industry[]>;

  // Seed methods
  createProject(project: InsertProject): Promise<Project>;
  createSolution(solution: InsertSolution): Promise<Solution>;
  createStat(stat: InsertStat): Promise<Stat>;
  createClient(client: InsertClient): Promise<Client>;
  createIndustry(industry: InsertIndustry): Promise<Industry>;
}

export class DatabaseStorage implements IStorage {
  async getProjects(): Promise<Project[]> {
    return await db.select().from(projects);
  }
  async getSolutions(): Promise<Solution[]> {
    return await db.select().from(solutions);
  }
  async getStats(): Promise<Stat[]> {
    return await db.select().from(stats);
  }
  async getClients(): Promise<Client[]> {
    return await db.select().from(clients);
  }
  async getIndustries(): Promise<Industry[]> {
    return await db.select().from(industries);
  }

  async createProject(project: InsertProject): Promise<Project> {
    const [newItem] = await db.insert(projects).values(project).returning();
    return newItem;
  }
  async createSolution(solution: InsertSolution): Promise<Solution> {
    const [newItem] = await db.insert(solutions).values(solution).returning();
    return newItem;
  }
  async createStat(stat: InsertStat): Promise<Stat> {
    const [newItem] = await db.insert(stats).values(stat).returning();
    return newItem;
  }
  async createClient(client: InsertClient): Promise<Client> {
    const [newItem] = await db.insert(clients).values(client).returning();
    return newItem;
  }
  async createIndustry(industry: InsertIndustry): Promise<Industry> {
    const [newItem] = await db.insert(industries).values(industry).returning();
    return newItem;
  }
}

export const storage = new DatabaseStorage();
