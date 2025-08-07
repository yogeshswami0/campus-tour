import { sql } from 'drizzle-orm';
import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  varchar,
  decimal,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (mandatory for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table (mandatory for Replit Auth)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  collegeId: varchar("college_id").references(() => colleges.id),
  studentId: varchar("student_id"),
  department: varchar("department"),
  graduationYear: integer("graduation_year"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Colleges table
export const colleges = pgTable("colleges", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  shortName: varchar("short_name"),
  location: text("location").notNull(),
  state: varchar("state").notNull(),
  city: varchar("city").notNull(),
  establishedYear: integer("established_year"),
  type: varchar("type").notNull(), // IIT, NIT, IIIT, Private, etc.
  website: varchar("website"),
  description: text("description"),
  logoUrl: varchar("logo_url"),
  bannerUrl: varchar("banner_url"),
  nirfRank: integer("nirf_rank"),
  nirfScore: varchar("nirf_score"),
  studentCount: integer("student_count"),
  facultyCount: integer("faculty_count"),
  campusSize: varchar("campus_size"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// NIRF Rankings table
export const nirfRankings = pgTable("nirf_rankings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  collegeId: varchar("college_id").notNull().references(() => colleges.id),
  year: integer("year").notNull(),
  overallRank: integer("overall_rank"),
  overallScore: decimal("overall_score", { precision: 5, scale: 2 }),
  category: varchar("category").notNull(), // Overall, Engineering, etc.
  createdAt: timestamp("created_at").defaultNow(),
});

// Faculties table
export const faculties = pgTable("faculties", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  collegeId: varchar("college_id").notNull().references(() => colleges.id),
  departmentId: varchar("department_id").references(() => departments.id),
  name: text("name").notNull(),
  designation: varchar("designation").notNull(),
  specialization: text("specialization"),
  qualification: text("qualification"),
  experience: integer("experience"),
  email: varchar("email"),
  phone: varchar("phone"),
  profileImageUrl: varchar("profile_image_url"),
  bio: text("bio"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Departments table
export const departments = pgTable("departments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  collegeId: varchar("college_id").notNull().references(() => colleges.id),
  name: text("name").notNull(),
  description: text("description"),
  headOfDepartment: varchar("head_of_department"),
  establishedYear: integer("established_year"),
  studentCount: integer("student_count"),
  facultyCount: integer("faculty_count"),
  coursesOffered: text("courses_offered").array(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Placement Statistics table
export const placementStats = pgTable("placement_stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  departmentId: varchar("department_id").notNull().references(() => departments.id),
  year: integer("year").notNull(),
  totalStudents: integer("total_students"),
  placedStudents: integer("placed_students"),
  placementRate: decimal("placement_rate", { precision: 5, scale: 2 }),
  averagePackage: decimal("average_package", { precision: 10, scale: 2 }),
  medianPackage: decimal("median_package", { precision: 10, scale: 2 }),
  highestPackage: decimal("highest_package", { precision: 10, scale: 2 }),
  lowestPackage: decimal("lowest_package", { precision: 10, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow(),
});

// Companies table
export const companies = pgTable("companies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  logoUrl: varchar("logo_url"),
  website: varchar("website"),
  industry: varchar("industry"),
  createdAt: timestamp("created_at").defaultNow(),
});

// College Recruiters (Many-to-Many)
export const collegeRecruiters = pgTable("college_recruiters", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  collegeId: varchar("college_id").notNull().references(() => colleges.id),
  companyId: varchar("company_id").notNull().references(() => companies.id),
  year: integer("year").notNull(),
  studentsHired: integer("students_hired"),
  roles: text("roles").array(),
  packageRange: varchar("package_range"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Infrastructure Images table
export const infrastructureImages = pgTable("infrastructure_images", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  collegeId: varchar("college_id").notNull().references(() => colleges.id),
  title: text("title").notNull(),
  description: text("description"),
  imageUrl: varchar("image_url").notNull(),
  category: varchar("category").notNull(), // Library, Labs, Hostel, Sports, etc.
  createdAt: timestamp("created_at").defaultNow(),
});

// Events/Fests table
export const events = pgTable("events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  collegeId: varchar("college_id").notNull().references(() => colleges.id),
  name: text("name").notNull(),
  description: text("description"),
  type: varchar("type").notNull(), // Technical, Cultural, Sports
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  imageUrl: varchar("image_url"),
  videoUrl: varchar("video_url"),
  website: varchar("website"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Student Posts table (Social Feature)
export const studentPosts = pgTable("student_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  collegeId: varchar("college_id").notNull().references(() => colleges.id),
  content: text("content").notNull(),
  imageUrl: varchar("image_url"),
  likes: integer("likes").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// Post Comments table
export const postComments = pgTable("post_comments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  postId: varchar("post_id").notNull().references(() => studentPosts.id),
  userId: varchar("user_id").notNull().references(() => users.id),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const collegesRelations = relations(colleges, ({ many }) => ({
  faculties: many(faculties),
  departments: many(departments),
  nirfRankings: many(nirfRankings),
  infrastructureImages: many(infrastructureImages),
  events: many(events),
  studentPosts: many(studentPosts),
  users: many(users),
  collegeRecruiters: many(collegeRecruiters),
}));

export const usersRelations = relations(users, ({ one, many }) => ({
  college: one(colleges, {
    fields: [users.collegeId],
    references: [colleges.id],
  }),
  posts: many(studentPosts),
  comments: many(postComments),
}));

export const facultiesRelations = relations(faculties, ({ one }) => ({
  college: one(colleges, {
    fields: [faculties.collegeId],
    references: [colleges.id],
  }),
}));

export const departmentsRelations = relations(departments, ({ one, many }) => ({
  college: one(colleges, {
    fields: [departments.collegeId],
    references: [colleges.id],
  }),
  placementStats: many(placementStats),
}));

export const placementStatsRelations = relations(placementStats, ({ one }) => ({
  department: one(departments, {
    fields: [placementStats.departmentId],
    references: [departments.id],
  }),
}));

export const studentPostsRelations = relations(studentPosts, ({ one, many }) => ({
  user: one(users, {
    fields: [studentPosts.userId],
    references: [users.id],
  }),
  college: one(colleges, {
    fields: [studentPosts.collegeId],
    references: [colleges.id],
  }),
  comments: many(postComments),
}));

export const postCommentsRelations = relations(postComments, ({ one }) => ({
  post: one(studentPosts, {
    fields: [postComments.postId],
    references: [studentPosts.id],
  }),
  user: one(users, {
    fields: [postComments.userId],
    references: [users.id],
  }),
}));

// Insert schemas
export const insertCollegeSchema = createInsertSchema(colleges).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertFacultySchema = createInsertSchema(faculties).omit({
  id: true,
  createdAt: true,
});

export const insertDepartmentSchema = createInsertSchema(departments).omit({
  id: true,
  createdAt: true,
});

export const insertStudentPostSchema = createInsertSchema(studentPosts).omit({
  id: true,
  createdAt: true,
  likes: true,
});

// Types
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type College = typeof colleges.$inferSelect;
export type InsertCollege = z.infer<typeof insertCollegeSchema>;
export type Faculty = typeof faculties.$inferSelect;
export type InsertFaculty = z.infer<typeof insertFacultySchema>;
export type Department = typeof departments.$inferSelect;
export type InsertDepartment = z.infer<typeof insertDepartmentSchema>;
export type PlacementStats = typeof placementStats.$inferSelect;
export type NirfRanking = typeof nirfRankings.$inferSelect;
export type Company = typeof companies.$inferSelect;
export type CollegeRecruiter = typeof collegeRecruiters.$inferSelect;
export type InfrastructureImage = typeof infrastructureImages.$inferSelect;
export type Event = typeof events.$inferSelect;
export type StudentPost = typeof studentPosts.$inferSelect;
export type InsertStudentPost = z.infer<typeof insertStudentPostSchema>;
export type PostComment = typeof postComments.$inferSelect;
