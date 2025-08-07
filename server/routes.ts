import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertCollegeSchema, insertFacultySchema, insertDepartmentSchema, insertStudentPostSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // College routes
  app.get('/api/colleges', async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
      const colleges = await storage.getColleges(limit);
      res.json(colleges);
    } catch (error) {
      console.error("Error fetching colleges:", error);
      res.status(500).json({ message: "Failed to fetch colleges" });
    }
  });

  app.get('/api/colleges/top', async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
      const topColleges = await storage.getTopCollegesByNirf(limit);
      res.json(topColleges);
    } catch (error) {
      console.error("Error fetching top colleges:", error);
      res.status(500).json({ message: "Failed to fetch top colleges" });
    }
  });

  app.get('/api/colleges/search', async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.json([]);
      }
      const colleges = await storage.searchColleges(query);
      res.json(colleges);
    } catch (error) {
      console.error("Error searching colleges:", error);
      res.status(500).json({ message: "Failed to search colleges" });
    }
  });

  app.get('/api/colleges/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const college = await storage.getCollegeById(id);
      if (!college) {
        return res.status(404).json({ message: "College not found" });
      }
      res.json(college);
    } catch (error) {
      console.error("Error fetching college:", error);
      res.status(500).json({ message: "Failed to fetch college" });
    }
  });

  app.post('/api/colleges', async (req, res) => {
    try {
      const validatedData = insertCollegeSchema.parse(req.body);
      const college = await storage.createCollege(validatedData);
      res.status(201).json(college);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating college:", error);
      res.status(500).json({ message: "Failed to create college" });
    }
  });

  // Faculty routes
  app.get('/api/colleges/:collegeId/faculties', async (req, res) => {
    try {
      const { collegeId } = req.params;
      const query = req.query.q as string;
      const department = req.query.department as string;
      
      const faculties = await storage.searchFaculties(collegeId, query, department);
      res.json(faculties);
    } catch (error) {
      console.error("Error fetching faculties:", error);
      res.status(500).json({ message: "Failed to fetch faculties" });
    }
  });

  app.post('/api/faculties', async (req, res) => {
    try {
      const validatedData = insertFacultySchema.parse(req.body);
      const faculty = await storage.createFaculty(validatedData);
      res.status(201).json(faculty);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating faculty:", error);
      res.status(500).json({ message: "Failed to create faculty" });
    }
  });

  // Department routes
  app.get('/api/colleges/:collegeId/departments', async (req, res) => {
    try {
      const { collegeId } = req.params;
      const departments = await storage.getDepartmentsByCollege(collegeId);
      res.json(departments);
    } catch (error) {
      console.error("Error fetching departments:", error);
      res.status(500).json({ message: "Failed to fetch departments" });
    }
  });

  app.get('/api/departments/:departmentId/placements', async (req, res) => {
    try {
      const { departmentId } = req.params;
      const placements = await storage.getPlacementStatsByDepartment(departmentId);
      res.json(placements);
    } catch (error) {
      console.error("Error fetching placement stats:", error);
      res.status(500).json({ message: "Failed to fetch placement statistics" });
    }
  });

  // NIRF rankings
  app.get('/api/colleges/:collegeId/nirf', async (req, res) => {
    try {
      const { collegeId } = req.params;
      const rankings = await storage.getNirfRankingsByCollege(collegeId);
      res.json(rankings);
    } catch (error) {
      console.error("Error fetching NIRF rankings:", error);
      res.status(500).json({ message: "Failed to fetch NIRF rankings" });
    }
  });

  app.get('/api/colleges/:collegeId/nirf/current', async (req, res) => {
    try {
      const { collegeId } = req.params;
      const ranking = await storage.getCurrentNirfRanking(collegeId);
      res.json(ranking);
    } catch (error) {
      console.error("Error fetching current NIRF ranking:", error);
      res.status(500).json({ message: "Failed to fetch current NIRF ranking" });
    }
  });

  // Recruiters
  app.get('/api/colleges/:collegeId/recruiters', async (req, res) => {
    try {
      const { collegeId } = req.params;
      const recruiters = await storage.getRecruitersByCollege(collegeId);
      res.json(recruiters);
    } catch (error) {
      console.error("Error fetching recruiters:", error);
      res.status(500).json({ message: "Failed to fetch recruiters" });
    }
  });

  // Infrastructure
  app.get('/api/colleges/:collegeId/infrastructure', async (req, res) => {
    try {
      const { collegeId } = req.params;
      const images = await storage.getInfrastructureImagesByCollege(collegeId);
      res.json(images);
    } catch (error) {
      console.error("Error fetching infrastructure images:", error);
      res.status(500).json({ message: "Failed to fetch infrastructure images" });
    }
  });

  // Events
  app.get('/api/colleges/:collegeId/events', async (req, res) => {
    try {
      const { collegeId } = req.params;
      const events = await storage.getEventsByCollege(collegeId);
      res.json(events);
    } catch (error) {
      console.error("Error fetching events:", error);
      res.status(500).json({ message: "Failed to fetch events" });
    }
  });

  // Student social features (protected routes)
  app.get('/api/colleges/:collegeId/posts', isAuthenticated, async (req, res) => {
    try {
      const { collegeId } = req.params;
      const posts = await storage.getPostsByCollege(collegeId);
      res.json(posts);
    } catch (error) {
      console.error("Error fetching posts:", error);
      res.status(500).json({ message: "Failed to fetch posts" });
    }
  });

  app.post('/api/posts', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertStudentPostSchema.parse({
        ...req.body,
        userId,
      });
      const post = await storage.createPost(validatedData);
      res.status(201).json(post);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating post:", error);
      res.status(500).json({ message: "Failed to create post" });
    }
  });

  app.get('/api/posts/:postId/comments', isAuthenticated, async (req, res) => {
    try {
      const { postId } = req.params;
      const comments = await storage.getCommentsByPost(postId);
      res.json(comments);
    } catch (error) {
      console.error("Error fetching comments:", error);
      res.status(500).json({ message: "Failed to fetch comments" });
    }
  });

  app.post('/api/posts/:postId/like', isAuthenticated, async (req, res) => {
    try {
      const { postId } = req.params;
      await storage.likePost(postId);
      res.json({ message: "Post liked successfully" });
    } catch (error) {
      console.error("Error liking post:", error);
      res.status(500).json({ message: "Failed to like post" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
