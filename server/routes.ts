import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { registerChatRoutes } from "./replit_integrations/chat";
import { registerImageRoutes } from "./replit_integrations/image";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Register AI integration routes
  registerChatRoutes(app);
  registerImageRoutes(app);

  app.get(api.practiceSets.list.path, async (req, res) => {
    const sets = await storage.getPracticeSets();
    res.json(sets);
  });

  app.get(api.practiceSets.get.path, async (req, res) => {
    const set = await storage.getPracticeSet(Number(req.params.id));
    if (!set) return res.status(404).json({ message: "Not found" });
    res.json(set);
  });

  app.post(api.practiceSets.create.path, async (req, res) => {
    try {
      const input = api.practiceSets.create.input.parse(req.body);
      const set = await storage.createPracticeSet(input);
      res.status(201).json(set);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Internal Server Error" });
    }
  });

  app.get(api.questions.listBySet.path, async (req, res) => {
    const qList = await storage.getQuestionsBySet(Number(req.params.setId));
    res.json(qList);
  });

  app.post(api.questions.create.path, async (req, res) => {
    try {
      const input = api.questions.create.input.parse(req.body);
      const q = await storage.createQuestion(input);
      res.status(201).json(q);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Internal Server Error" });
    }
  });

  // PDF processing is now handled via background ingestion/RAG
  app.post(api.processPdf.upload.path, async (req, res) => {
    res.status(501).json({ message: "PDF ingestion is now handled via backend administrative pipelines." });
  });

  // Seed data
  async function seed() {
    const sets = await storage.getPracticeSets();
    if (sets.length === 0) {
      // UPSC
      const set1 = await storage.createPracticeSet({ 
        title: "UPSC Prelims 2023 - Polity", 
        examType: "UPSC", 
        subject: "Indian Polity",
        description: "Comprehensive question bank for Indian Polity and Governance.",
        isPremium: false
      });
      await storage.createQuestion({
        practiceSetId: set1.id,
        text: "Which of the following statements best describes the term 'Social Cost of Carbon'?",
        options: [
          "It is a measure, in monetary value, of the long-term damage done by a tonne of CO2 emissions in a given year.",
          "It is the requirement of fossil fuels for a country to provide goods and services to its citizens.",
          "It is the efforts put in by a climate refugee to adapt to live in a new place.",
          "It is the contribution of an individual person to the carbon footprint on the planet Earth."
        ],
        correctOptionIndex: 0,
        solution: "The social cost of carbon (SCC) is an estimate, in dollars, of the economic damages that would result from emitting one additional ton of greenhouse gases into the atmosphere.",
        topic: "Environment",
        chapter: "Climate Change",
        difficulty: "hard"
      });

      // JEE
      const set2 = await storage.createPracticeSet({ 
        title: "JEE Main - Physics: Mechanics", 
        examType: "JEE", 
        subject: "Physics",
        description: "High-yield questions on Newton's Laws and Kinematics.",
        isPremium: false
      });
      await storage.createQuestion({
        practiceSetId: set2.id,
        text: "A ball is thrown vertically upwards with a velocity of 20 m/s. How high will it go? (g = 10 m/s²)",
        options: ["10m", "20m", "30m", "40m"],
        correctOptionIndex: 1,
        solution: "Using v² = u² + 2as. At max height v=0, 0 = 20² + 2(-10)s => 20s = 400 => s = 20m.",
        topic: "Physics",
        chapter: "Kinematics",
        difficulty: "medium"
      });

      // NEET
      const set3 = await storage.createPracticeSet({ 
        title: "NEET - Biology: Genetics", 
        examType: "NEET", 
        subject: "Biology",
        description: "Practice questions for Principles of Inheritance and Variation.",
        isPremium: true
      });
      await storage.createQuestion({
        practiceSetId: set3.id,
        text: "The 'law of segregation' is also called:",
        options: ["Law of purity of gametes", "Law of dominance", "Law of independent assortment", "Law of unit characters"],
        correctOptionIndex: 0,
        solution: "The law of segregation states that allele pairs separate during gamete formation, ensuring each gamete receives only one allele. It's often called the law of purity of gametes.",
        topic: "Biology",
        chapter: "Genetics",
        difficulty: "easy"
      });
    }
  }

  await seed();

  return httpServer;
}
