import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage-mongo.js";
import { isAuthenticated } from "./simple-auth.js";
import { z } from "zod";
import { fetchAllNirfData } from './nirf-scraper';
import mongoose from 'mongoose';
import { ForumQuestion, ForumAnswer } from './models';

// Define validation schemas for MongoDB
const insertCollegeSchema = z.object({
  name: z.string(),
  shortName: z.string().optional(),
  location: z.string(),
  state: z.string(),
  city: z.string(),
  establishedYear: z.number().optional(),
  type: z.string(),
  logoUrl: z.string().optional(),
  bannerUrl: z.string().optional(),
  studentCount: z.number().optional(),
  nirfRank: z.number().optional(),
  nirfScore: z.string().optional()
});

const insertFacultySchema = z.object({
  collegeId: z.string(),
  name: z.string(),
  designation: z.string().optional(),
  department: z.string().optional(),
  email: z.string().optional(),
  phone: z.string().optional(),
  researchAreas: z.array(z.string()).optional(),
  experienceYears: z.number().optional(),
  imageUrl: z.string().optional()
});

const insertDepartmentSchema = z.object({
  collegeId: z.string(),
  name: z.string(),
  headOfDepartment: z.string().optional(),
  establishedYear: z.number().optional(),
  studentCount: z.number().optional()
});

const insertStudentPostSchema = z.object({
  userId: z.string(),
  collegeId: z.string(),
  content: z.string(),
  imageUrl: z.string().optional(),
  isAnonymous: z.boolean().optional()
});

const insertEventSchema = z.object({
  collegeId: z.string(),
  title: z.string(),
  description: z.string().optional(),
  eventDate: z.coerce.date().optional(),
  location: z.string().optional(),
  category: z.string().optional(),
  imageUrl: z.string().optional(),
  registrationUrl: z.string().optional(),
  isActive: z.boolean().optional(),
  youtubeUrl: z.string().optional(),
  instagramUrl: z.string().optional(),
});

// Forum validation schemas
const createQuestionSchema = z.object({
  title: z.string().min(10).max(200),
  content: z.string().min(20),
  category: z.string().min(1),
  tags: z.array(z.string().min(1)).optional(),
  isAnonymous: z.boolean().optional()
});

const createAnswerSchema = z.object({
  content: z.string().min(10),
  isAnonymous: z.boolean().optional()
});

export function registerRoutes(app: Express): Server {

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      let user = await storage.getUser(userId);
      
      // If user doesn't exist, create a mock user for development
      if (!user && process.env.NODE_ENV === 'development') {
        user = await storage.upsertUser({
          id: userId,
          email: req.user.claims.email,
          firstName: req.user.claims.name.split(' ')[0] || 'Development',
          lastName: req.user.claims.name.split(' ')[1] || 'User',
          collegeId: null
        });
      }
      
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Forum Routes
  // Get all questions
  app.get('/api/forum/questions', async (req, res) => {
    try {
      const { category, search, page = 1, limit = 10 } = req.query;
      const query: any = {};
      
      if (category) query.category = category;
      if (search) {
        query.$text = { $search: search as string };
      }
      
      const skip = (Number(page) - 1) * Number(limit);
      
      const [questions, total] = await Promise.all([
        ForumQuestion.find(query)
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(Number(limit))
          .populate('answers'),
        ForumQuestion.countDocuments(query)
      ]);
      
      res.json({
        data: questions,
        pagination: {
          total,
          page: Number(page),
          totalPages: Math.ceil(total / Number(limit))
        }
      });
    } catch (error) {
      console.error('Error fetching questions:', error);
      res.status(500).json({ message: 'Failed to fetch questions' });
    }
  });

  // Get single question with answers
  app.get('/api/forum/questions/:id', async (req, res) => {
    try {
      const question = await ForumQuestion.findById(req.params.id)
        .populate('answers');
      
      if (!question) {
        return res.status(404).json({ message: 'Question not found' });
      }
      
      // Increment view count
      question.views += 1;
      await question.save();
      
      res.json(question);
    } catch (error) {
      console.error('Error fetching question:', error);
      res.status(500).json({ message: 'Failed to fetch question' });
    }
  });

  // Create a new question
  app.post('/api/forum/questions', isAuthenticated, async (req: any, res) => {
    try {
      const { title, content, category, tags = [], isAnonymous = false } = createQuestionSchema.parse(req.body);
      const userId = req.user.claims.sub;
      const user = await User.findById(userId);
      
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      
      const question = new ForumQuestion({
        title,
        content,
        category,
        tags: tags || [],
        author: {
          userId: user.id,
          name: isAnonymous ? 'Anonymous' : `${user.firstName} ${user.lastName}`,
          isAnonymous,
          isVerified: false, // You might want to set this based on user's verification status
          college: user.collegeId ? (await College.findById(user.collegeId))?.name : undefined
        }
      });
      
      await question.save();
      res.status(201).json(question);
    } catch (error) {
      console.error('Error creating question:', error);
      res.status(400).json({ message: 'Invalid question data' });
    }
  });

  // Add an answer to a question
  app.post('/api/forum/questions/:id/answers', isAuthenticated, async (req: any, res) => {
    try {
      const { content, isAnonymous = false } = createAnswerSchema.parse(req.body);
      const userId = req.user.claims.sub;
      const questionId = req.params.id;
      
      const [user, question] = await Promise.all([
        User.findById(userId),
        ForumQuestion.findById(questionId)
      ]);
      
      if (!user || !question) {
        return res.status(404).json({ message: 'User or question not found' });
      }
      
      const answer = new ForumAnswer({
        questionId,
        content,
        author: {
          userId: user.id,
          name: isAnonymous ? 'Anonymous' : `${user.firstName} ${user.lastName}`,
          isAnonymous,
          isVerified: false,
          college: user.collegeId ? (await College.findById(user.collegeId))?.name : undefined,
          credibility: 0 // You might want to calculate this based on user's activity
        }
      });
      
      await answer.save();
      
      // Add answer to question
      question.answers.push(answer._id);
      await question.save();
      
      res.status(201).json(answer);
    } catch (error) {
      console.error('Error adding answer:', error);
      res.status(400).json({ message: 'Invalid answer data' });
    }
  });

  // Vote on a question or answer
  app.post('/api/forum/vote/:type/:id', isAuthenticated, async (req: any, res) => {
    try {
      const { type, id } = req.params;
      const { vote } = req.body; // 'up' or 'down'
      const userId = req.user.claims.sub;
      
      if (!['questions', 'answers'].includes(type) || !['up', 'down'].includes(vote)) {
        return res.status(400).json({ message: 'Invalid vote data' });
      }
      
      const Model = type === 'questions' ? ForumQuestion : ForumAnswer;
      const update = vote === 'up' 
        ? { $inc: { upvotes: 1 } } 
        : { $inc: { downvotes: 1 } };
      
      const doc = await Model.findByIdAndUpdate(
        id,
        update,
        { new: true }
      );
      
      if (!doc) {
        return res.status(404).json({ message: 'Document not found' });
      }
      
      // Here you might want to track who voted to prevent multiple votes
      
      res.json(doc);
    } catch (error) {
      console.error('Error processing vote:', error);
      res.status(500).json({ message: 'Failed to process vote' });
    }
  });

  // Development login endpoint
  app.get('/api/login', (req: any, res) => {
    if (process.env.NODE_ENV === 'development') {
      req.user = {
        claims: {
          sub: 'dev-user-1',
          email: 'dev@example.com',
          name: 'Development User'
        }
      };
      res.json({ message: 'Logged in successfully', user: req.user });
    } else {
      res.status(404).json({ message: 'Login endpoint not available in production' });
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
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid college ID" });
    }
    try {
      let college = await storage.getCollegeById(id);
      if (!college) {
        // Try to fetch/scrape data from public sources
        const fetchedData = await storage.fetchCollegeDataFromPublicSources(id);
        if (fetchedData) {
          college = await storage.createCollege(fetchedData);
        } else {
          return res.status(404).json({ message: "College not found and could not be fetched from public sources" });
        }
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
      
      if (!collegeId || collegeId === 'undefined' || !mongoose.Types.ObjectId.isValid(collegeId)) {
        return res.status(400).json({ message: "Invalid college ID" });
      }
      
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
      
      if (!collegeId || collegeId === 'undefined' || !mongoose.Types.ObjectId.isValid(collegeId)) {
        return res.status(400).json({ message: "Invalid college ID" });
      }
      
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
      
      if (!collegeId || collegeId === 'undefined' || !mongoose.Types.ObjectId.isValid(collegeId)) {
        return res.status(400).json({ message: "Invalid college ID" });
      }
      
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
      
      if (!collegeId || collegeId === 'undefined' || !mongoose.Types.ObjectId.isValid(collegeId)) {
        return res.status(400).json({ message: "Invalid college ID" });
      }
      
      const events = await storage.getEventsByCollege(collegeId);
      res.json(events);
    } catch (error) {
      console.error("Error fetching events:", error);
      res.status(500).json({ message: "Failed to fetch events" });
    }
  });

  app.post('/api/events', isAuthenticated, async (req, res) => {
    try {
      const validatedData = insertEventSchema.parse(req.body);
      const event = await storage.createEvent(validatedData);
      res.status(201).json(event);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: 'Invalid data', errors: error.errors });
      }
      res.status(500).json({ message: 'Failed to create event' });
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

  // GROUP ROUTES
  app.post('/api/groups', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { collegeId, name, description } = req.body;
      const group = await storage.createGroup({ collegeId, name, description, createdBy: userId });
      res.status(201).json(group);
    } catch (error) {
      res.status(500).json({ message: 'Failed to create group' });
    }
  });

  app.post('/api/groups/:groupId/join', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { groupId } = req.params;
      const group = await storage.joinGroup(groupId, userId);
      res.json(group);
    } catch (error) {
      res.status(500).json({ message: 'Failed to join group' });
    }
  });

  app.post('/api/groups/:groupId/leave', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { groupId } = req.params;
      const group = await storage.leaveGroup(groupId, userId);
      res.json(group);
    } catch (error) {
      res.status(500).json({ message: 'Failed to leave group' });
    }
  });

  app.get('/api/colleges/:collegeId/groups', isAuthenticated, async (req, res) => {
    try {
      const { collegeId } = req.params;
      const groups = await storage.getGroupsByCollege(collegeId);
      res.json(groups);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch groups' });
    }
  });

  app.get('/api/groups/:groupId', isAuthenticated, async (req, res) => {
    try {
      const { groupId } = req.params;
      const group = await storage.getGroupById(groupId);
      res.json(group);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch group' });
    }
  });

  app.get('/api/groups/:groupId/feed', isAuthenticated, async (req, res) => {
    try {
      const { groupId } = req.params;
      const feed = await storage.getGroupFeed(groupId);
      res.json(feed);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch group feed' });
    }
  });

  app.post('/api/groups/:groupId/posts', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { groupId } = req.params;
      const { collegeId, content, imageUrl } = req.body;
      const post = await storage.postInGroup({ userId, collegeId, groupId, content, imageUrl });
      res.status(201).json(post);
    } catch (error) {
      res.status(500).json({ message: 'Failed to post in group' });
    }
  });

  app.post('/api/nirf/update', async (req, res) => {
    try {
      const allNirfData = await fetchAllNirfData();
      const upsertedCount = await storage.upsertColleges(allNirfData);
      res.json({ message: 'NIRF data fetched and updated', count: upsertedCount });
    } catch (error) {
      console.error('Error updating NIRF data:', error);
      res.status(500).json({ message: 'Failed to update NIRF data' });
    }
  });

  // GROUP CHAT ROUTES
  app.get('/api/groups/:groupId/messages', isAuthenticated, async (req, res) => {
    try {
      const { groupId } = req.params;
      const messages = await storage.getGroupMessages(groupId);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch group messages' });
    }
  });

  app.post('/api/groups/:groupId/messages', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { groupId } = req.params;
      const { content } = req.body;
      const message = await storage.saveGroupMessage({ groupId, userId, content });
      res.status(201).json(message);
    } catch (error) {
      res.status(500).json({ message: 'Failed to send group message' });
    }
  });

  // ADMIN ROUTES - College Management
  app.get('/api/admin/colleges', isAuthenticated, async (req, res) => {
    try {
      const colleges = await storage.getColleges(100); // Get more for admin
      res.json(colleges);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch colleges for admin' });
    }
  });

  app.put('/api/admin/colleges/:id', isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "Invalid college ID" });
      }
      const updated = await storage.updateCollege(id, req.body);
      res.json(updated);
    } catch (error) {
      res.status(500).json({ message: 'Failed to update college' });
    }
  });

  app.delete('/api/admin/colleges/:id', isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "Invalid college ID" });
      }
      await storage.deleteCollege(id);
      res.json({ message: 'College deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Failed to delete college' });
    }
  });

  // ADMIN ROUTES - Data Import
  app.post('/api/admin/import/nirf', isAuthenticated, async (req, res) => {
    try {
      const result = await storage.importNirfData();
      res.json(result);
    } catch (error) {
      res.status(500).json({ message: 'Failed to import NIRF data' });
    }
  });

  app.post('/api/admin/import/josaa', isAuthenticated, async (req, res) => {
    try {
      const result = await storage.importJosaAData();
      res.json(result);
    } catch (error) {
      res.status(500).json({ message: 'Failed to import JoSAA data' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
