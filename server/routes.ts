import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { compatibilityInputSchema, calculateCompatibility, type CompatibilityResult } from "@shared/saju-compatibility";
import { randomUUID } from "crypto";
import { z } from "zod";

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function rateLimit(ip: string, limit: number = 30, windowMs: number = 60000): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  
  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    return true;
  }
  
  if (record.count >= limit) {
    return false;
  }
  
  record.count++;
  return true;
}

function sanitizeString(str: string): string {
  return str.replace(/[<>\"\'&]/g, '').trim().slice(0, 100);
}

export async function registerRoutes(app: Express): Promise<Server> {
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

  app.post("/api/compatibility/saju", async (req, res) => {
    try {
      const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
      if (!rateLimit(clientIp)) {
        return res.status(429).json({ error: "너무 많은 요청입니다. 잠시 후 다시 시도해주세요." });
      }

      const parseResult = compatibilityInputSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ 
          error: "입력값이 올바르지 않습니다.", 
          details: parseResult.error.flatten() 
        });
      }

      const input = parseResult.data;
      input.personA.name = sanitizeString(input.personA.name);
      input.personB.name = sanitizeString(input.personB.name);

      const result = calculateCompatibility(input);
      const fullResult: CompatibilityResult = {
        ...result,
        id: randomUUID(),
        createdAt: new Date().toISOString(),
      };

      await storage.saveCompatibilityResult(fullResult);

      res.json(fullResult);
    } catch (error) {
      console.error("Compatibility calculation error:", error);
      res.status(500).json({ error: "궁합 계산 중 오류가 발생했습니다." });
    }
  });

  app.get("/api/compatibility/saju/:id", async (req, res) => {
    try {
      const { id } = req.params;
      
      if (!z.string().uuid().safeParse(id).success) {
        return res.status(400).json({ error: "잘못된 ID 형식입니다." });
      }

      const result = await storage.getCompatibilityResult(id);
      
      if (!result) {
        return res.status(404).json({ error: "결과를 찾을 수 없습니다." });
      }

      res.json(result);
    } catch (error) {
      console.error("Get compatibility result error:", error);
      res.status(500).json({ error: "결과 조회 중 오류가 발생했습니다." });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
