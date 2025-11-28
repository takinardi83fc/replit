import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  // View count endpoint
  app.post("/api/views/increment", async (req, res) => {
    try {
      const newCount = await storage.incrementViewCount();
      res.json({ viewCount: newCount });
    } catch (error) {
      res.status(500).json({ error: "Failed to increment view count" });
    }
  });

  app.get("/api/views", async (req, res) => {
    try {
      const viewCount = await storage.getViewCount();
      res.json({ viewCount });
    } catch (error) {
      res.status(500).json({ error: "Failed to get view count" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
