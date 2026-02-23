import { db } from "./db";
import { practiceSets, questions, type PracticeSet, type InsertPracticeSet, type Question, type InsertQuestion } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getPracticeSets(): Promise<PracticeSet[]>;
  getPracticeSet(id: number): Promise<PracticeSet | undefined>;
  createPracticeSet(data: InsertPracticeSet): Promise<PracticeSet>;
  getQuestionsBySet(setId: number): Promise<Question[]>;
  createQuestion(data: InsertQuestion): Promise<Question>;
}

export class DatabaseStorage implements IStorage {
  async getPracticeSets(): Promise<PracticeSet[]> {
    return await db.select().from(practiceSets);
  }

  async getPracticeSet(id: number): Promise<PracticeSet | undefined> {
    const [set] = await db.select().from(practiceSets).where(eq(practiceSets.id, id));
    return set;
  }

  async createPracticeSet(data: InsertPracticeSet): Promise<PracticeSet> {
    const [set] = await db.insert(practiceSets).values(data).returning();
    return set;
  }

  async getQuestionsBySet(setId: number): Promise<Question[]> {
    return await db.select().from(questions).where(eq(questions.practiceSetId, setId));
  }

  async createQuestion(data: InsertQuestion): Promise<Question> {
    const [q] = await db.insert(questions).values(data).returning();
    return q;
  }
}

export const storage = new DatabaseStorage();
