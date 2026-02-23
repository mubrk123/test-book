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

  // Mock PDF Upload endpoint
  app.post(api.processPdf.upload.path, async (req, res) => {
    // In a real app, parse multipart/form-data and send the PDF to OpenAI to extract text and generate JSON questions.
    // For MVP, we mock the AI extraction process and create a dummy practice set with questions.
    
    try {
      const set = await storage.createPracticeSet({
        title: "Extracted Mock PYQ",
        examType: "UPSC",
        description: "Extracted automatically from uploaded PDF",
      });

      // Mock questions
      await storage.createQuestion({
        practiceSetId: set.id,
        text: "What is the capital of India?",
        options: ["Mumbai", "New Delhi", "Chennai", "Kolkata"],
        correctOptionIndex: 1,
        solution: "New Delhi is the capital of India. It was inaugurated in 1931.",
        topic: "Geography",
        chapter: "Indian States and Capitals"
      });

      await storage.createQuestion({
        practiceSetId: set.id,
        text: "Which article of the Indian Constitution deals with the Right to Equality?",
        options: ["Article 14-18", "Article 19-22", "Article 23-24", "Article 25-28"],
        correctOptionIndex: 0,
        solution: "Articles 14 to 18 of the Indian Constitution guarantee the right to equality to every citizen.",
        topic: "Polity",
        chapter: "Fundamental Rights"
      });

      res.json({ message: "PDF processed successfully", practiceSetId: set.id });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Failed to process PDF" });
    }
  });

  // Seed data
  async function seed() {
    const sets = await storage.getPracticeSets();
    if (sets.length === 0) {
      const set1 = await storage.createPracticeSet({ title: "UPSC Prelims 2023 Mock", examType: "UPSC", description: "General Studies Paper 1 Mock Questions" });
      await storage.createQuestion({
        practiceSetId: set1.id,
        text: "Consider the following statements regarding the 'Reserve Bank of India (RBI)':\\n1. It is a statutory body.\\n2. It manages the public debt of the Central Government only.",
        options: ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"],
        correctOptionIndex: 0,
        solution: "RBI is a statutory body established under RBI Act 1934. It manages public debt for both Central and State governments.",
        topic: "Economy",
        chapter: "Banking and Finance"
      });
      await storage.createQuestion({
        practiceSetId: set1.id,
        text: "The term 'Goldilocks Zone' is often seen in the news in the context of:",
        options: ["Limits of habitable zone above the earth's surface", "Regions inside the earth where shale gas is available", "Search for the Earth-like planets in outer space", "Search for meteorites containing precious metals"],
        correctOptionIndex: 2,
        solution: "The Goldilocks zone refers to the habitable zone around a star where the temperature is just right - not too hot and not too cold - for liquid water to exist on a planet.",
        topic: "Science & Technology",
        chapter: "Space"
      });
    }
  }

  await seed();

  return httpServer;
}
