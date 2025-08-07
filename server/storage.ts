import {
  users,
  colleges,
  faculties,
  departments,
  placementStats,
  nirfRankings,
  companies,
  collegeRecruiters,
  infrastructureImages,
  events,
  studentPosts,
  postComments,
  type User,
  type UpsertUser,
  type College,
  type InsertCollege,
  type Faculty,
  type InsertFaculty,
  type Department,
  type InsertDepartment,
  type PlacementStats,
  type NirfRanking,
  type Company,
  type CollegeRecruiter,
  type InfrastructureImage,
  type Event,
  type StudentPost,
  type InsertStudentPost,
  type PostComment,
} from "@shared/schema";
import { db } from "./db";
import { eq, like, ilike, desc, asc, and, or, sql } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // College operations
  getColleges(limit?: number): Promise<College[]>;
  getCollegeById(id: string): Promise<College | undefined>;
  getCollegeByName(name: string): Promise<College | undefined>;
  searchColleges(query: string): Promise<College[]>;
  createCollege(college: InsertCollege): Promise<College>;
  getTopCollegesByNirf(limit: number): Promise<(College & { nirfRank?: number; nirfScore?: string })[]>;
  
  // Faculty operations
  getFacultiesByCollege(collegeId: string): Promise<Faculty[]>;
  searchFaculties(collegeId: string, query?: string, department?: string): Promise<Faculty[]>;
  createFaculty(faculty: InsertFaculty): Promise<Faculty>;
  
  // Department operations
  getDepartmentsByCollege(collegeId: string): Promise<Department[]>;
  createDepartment(department: InsertDepartment): Promise<Department>;
  
  // Placement statistics
  getPlacementStatsByDepartment(departmentId: string): Promise<PlacementStats[]>;
  
  // NIRF Rankings
  getNirfRankingsByCollege(collegeId: string): Promise<NirfRanking[]>;
  getCurrentNirfRanking(collegeId: string): Promise<NirfRanking | undefined>;
  
  // Companies and recruiters
  getRecruitersByCollege(collegeId: string): Promise<(CollegeRecruiter & { company: Company })[]>;
  
  // Infrastructure
  getInfrastructureImagesByCollege(collegeId: string): Promise<InfrastructureImage[]>;
  
  // Events
  getEventsByCollege(collegeId: string): Promise<Event[]>;
  
  // Student social features
  getPostsByCollege(collegeId: string): Promise<(StudentPost & { user: User; commentCount: number })[]>;
  createPost(post: InsertStudentPost): Promise<StudentPost>;
  getCommentsByPost(postId: string): Promise<(PostComment & { user: User })[]>;
  likePost(postId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations (mandatory for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // College operations
  async getColleges(limit = 50): Promise<College[]> {
    return await db
      .select()
      .from(colleges)
      .orderBy(asc(colleges.name))
      .limit(limit);
  }

  async getCollegeById(id: string): Promise<College | undefined> {
    const [college] = await db
      .select()
      .from(colleges)
      .where(eq(colleges.id, id));
    return college;
  }

  async getCollegeByName(name: string): Promise<College | undefined> {
    const [college] = await db
      .select()
      .from(colleges)
      .where(eq(colleges.name, name));
    return college;
  }

  async searchColleges(query: string): Promise<College[]> {
    return await db
      .select()
      .from(colleges)
      .where(
        or(
          ilike(colleges.name, `%${query}%`),
          ilike(colleges.shortName, `%${query}%`),
          ilike(colleges.location, `%${query}%`)
        )
      )
      .orderBy(asc(colleges.name))
      .limit(20);
  }

  async createCollege(college: InsertCollege): Promise<College> {
    const [newCollege] = await db
      .insert(colleges)
      .values(college)
      .returning();
    return newCollege;
  }

  async getTopCollegesByNirf(limit: number): Promise<(College & { nirfRank?: number; nirfScore?: string })[]> {
    const currentYear = new Date().getFullYear();
    
    return await db
      .select({
        id: colleges.id,
        name: colleges.name,
        shortName: colleges.shortName,
        location: colleges.location,
        state: colleges.state,
        city: colleges.city,
        establishedYear: colleges.establishedYear,
        type: colleges.type,
        website: colleges.website,
        description: colleges.description,
        logoUrl: colleges.logoUrl,
        bannerUrl: colleges.bannerUrl,
        studentCount: colleges.studentCount,
        facultyCount: colleges.facultyCount,
        campusSize: colleges.campusSize,
        createdAt: colleges.createdAt,
        updatedAt: colleges.updatedAt,
        nirfRank: nirfRankings.overallRank,
        nirfScore: nirfRankings.overallScore,
      })
      .from(colleges)
      .leftJoin(
        nirfRankings,
        and(
          eq(colleges.id, nirfRankings.collegeId),
          eq(nirfRankings.year, currentYear),
          eq(nirfRankings.category, 'Overall')
        )
      )
      .where(sql`${nirfRankings.overallRank} IS NOT NULL`)
      .orderBy(asc(nirfRankings.overallRank))
      .limit(limit);
  }

  // Faculty operations
  async getFacultiesByCollege(collegeId: string): Promise<Faculty[]> {
    return await db
      .select()
      .from(faculties)
      .where(eq(faculties.collegeId, collegeId))
      .orderBy(asc(faculties.name));
  }

  async searchFaculties(collegeId: string, query?: string, department?: string): Promise<Faculty[]> {
    let whereCondition = eq(faculties.collegeId, collegeId);
    
    if (query) {
      whereCondition = and(
        whereCondition,
        or(
          ilike(faculties.name, `%${query}%`),
          ilike(faculties.position, `%${query}%`)
        )
      );
    }
    
    if (department) {
      whereCondition = and(whereCondition, eq(faculties.department, department));
    }

    return await db
      .select()
      .from(faculties)
      .where(whereCondition)
      .orderBy(asc(faculties.name));
  }

  async createFaculty(faculty: InsertFaculty): Promise<Faculty> {
    const [newFaculty] = await db
      .insert(faculties)
      .values(faculty)
      .returning();
    return newFaculty;
  }

  // Department operations
  async getDepartmentsByCollege(collegeId: string): Promise<Department[]> {
    return await db
      .select()
      .from(departments)
      .where(eq(departments.collegeId, collegeId))
      .orderBy(asc(departments.name));
  }

  async createDepartment(department: InsertDepartment): Promise<Department> {
    const [newDepartment] = await db
      .insert(departments)
      .values(department)
      .returning();
    return newDepartment;
  }

  // Placement statistics
  async getPlacementStatsByDepartment(departmentId: string): Promise<PlacementStats[]> {
    return await db
      .select()
      .from(placementStats)
      .where(eq(placementStats.departmentId, departmentId))
      .orderBy(desc(placementStats.year));
  }

  // NIRF Rankings
  async getNirfRankingsByCollege(collegeId: string): Promise<NirfRanking[]> {
    return await db
      .select()
      .from(nirfRankings)
      .where(eq(nirfRankings.collegeId, collegeId))
      .orderBy(desc(nirfRankings.year));
  }

  async getCurrentNirfRanking(collegeId: string): Promise<NirfRanking | undefined> {
    const currentYear = new Date().getFullYear();
    const [ranking] = await db
      .select()
      .from(nirfRankings)
      .where(
        and(
          eq(nirfRankings.collegeId, collegeId),
          eq(nirfRankings.year, currentYear),
          eq(nirfRankings.category, 'Overall')
        )
      );
    return ranking;
  }

  // Companies and recruiters
  async getRecruitersByCollege(collegeId: string): Promise<(CollegeRecruiter & { company: Company })[]> {
    return await db
      .select({
        id: collegeRecruiters.id,
        collegeId: collegeRecruiters.collegeId,
        companyId: collegeRecruiters.companyId,
        year: collegeRecruiters.year,
        studentsHired: collegeRecruiters.studentsHired,
        roles: collegeRecruiters.roles,
        packageRange: collegeRecruiters.packageRange,
        createdAt: collegeRecruiters.createdAt,
        company: companies,
      })
      .from(collegeRecruiters)
      .innerJoin(companies, eq(collegeRecruiters.companyId, companies.id))
      .where(eq(collegeRecruiters.collegeId, collegeId))
      .orderBy(desc(collegeRecruiters.year));
  }

  // Infrastructure
  async getInfrastructureImagesByCollege(collegeId: string): Promise<InfrastructureImage[]> {
    return await db
      .select()
      .from(infrastructureImages)
      .where(eq(infrastructureImages.collegeId, collegeId))
      .orderBy(asc(infrastructureImages.category));
  }

  // Events
  async getEventsByCollege(collegeId: string): Promise<Event[]> {
    return await db
      .select()
      .from(events)
      .where(eq(events.collegeId, collegeId))
      .orderBy(desc(events.startDate));
  }

  // Student social features
  async getPostsByCollege(collegeId: string): Promise<(StudentPost & { user: User; commentCount: number })[]> {
    return await db
      .select({
        id: studentPosts.id,
        userId: studentPosts.userId,
        collegeId: studentPosts.collegeId,
        content: studentPosts.content,
        imageUrl: studentPosts.imageUrl,
        likes: studentPosts.likes,
        createdAt: studentPosts.createdAt,
        user: users,
        commentCount: sql<number>`count(${postComments.id})::int`,
      })
      .from(studentPosts)
      .innerJoin(users, eq(studentPosts.userId, users.id))
      .leftJoin(postComments, eq(studentPosts.id, postComments.postId))
      .where(eq(studentPosts.collegeId, collegeId))
      .groupBy(studentPosts.id, users.id)
      .orderBy(desc(studentPosts.createdAt));
  }

  async createPost(post: InsertStudentPost): Promise<StudentPost> {
    const [newPost] = await db
      .insert(studentPosts)
      .values(post)
      .returning();
    return newPost;
  }

  async getCommentsByPost(postId: string): Promise<(PostComment & { user: User })[]> {
    return await db
      .select({
        id: postComments.id,
        postId: postComments.postId,
        userId: postComments.userId,
        content: postComments.content,
        createdAt: postComments.createdAt,
        user: users,
      })
      .from(postComments)
      .innerJoin(users, eq(postComments.userId, users.id))
      .where(eq(postComments.postId, postId))
      .orderBy(asc(postComments.createdAt));
  }

  async likePost(postId: string): Promise<void> {
    await db
      .update(studentPosts)
      .set({
        likes: sql`${studentPosts.likes} + 1`,
      })
      .where(eq(studentPosts.id, postId));
  }
}

export const storage = new DatabaseStorage();
