import mongoose from 'mongoose';

// User Schema (for Replit Auth integration)
const userSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  email: { type: String, unique: true },
  firstName: String,
  lastName: String,
  profileImageUrl: String,
  collegeId: { type: mongoose.Schema.Types.ObjectId, ref: 'College' },
  studentId: String,
  department: String,
  graduationYear: Number,
}, { timestamps: true });

// College Schema
const collegeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  shortName: String,
  location: { type: String, required: true },
  state: { type: String, required: true },
  city: { type: String, required: true },
  establishedYear: Number,
  type: { type: String, required: true },
  logoUrl: String,
  bannerUrl: String,
  studentCount: Number,
  nirfRank: Number,
  nirfScore: String,
  description: String,
  website: String,
  contactEmail: String,
  contactPhone: String,
}, { timestamps: true });

// Faculty Schema
const facultySchema = new mongoose.Schema({
  collegeId: { type: mongoose.Schema.Types.ObjectId, ref: 'College', required: true },
  name: { type: String, required: true },
  designation: String,
  department: String,
  email: String,
  phone: String,
  researchAreas: [String],
  experienceYears: Number,
  imageUrl: String,
  qualifications: [String],
  publications: [String],
}, { timestamps: true });

// Department Schema
const departmentSchema = new mongoose.Schema({
  collegeId: { type: mongoose.Schema.Types.ObjectId, ref: 'College', required: true },
  name: { type: String, required: true },
  headOfDepartment: String,
  establishedYear: Number,
  studentCount: Number,
  description: String,
  courses: [String],
}, { timestamps: true });

// Placement Stats Schema
const placementStatsSchema = new mongoose.Schema({
  collegeId: { type: mongoose.Schema.Types.ObjectId, ref: 'College', required: true },
  departmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
  year: { type: Number, required: true },
  totalStudents: Number,
  studentsPlaced: Number,
  placementPercentage: Number,
  averagePackage: Number,
  highestPackage: Number,
  lowestPackage: Number,
  medianPackage: Number,
}, { timestamps: true });

// NIRF Rankings Schema
const nirfRankingSchema = new mongoose.Schema({
  collegeId: { type: mongoose.Schema.Types.ObjectId, ref: 'College', required: true },
  year: { type: Number, required: true },
  overallRank: Number,
  overallScore: Number,
  teachingRank: Number,
  teachingScore: Number,
  researchRank: Number,
  researchScore: Number,
  graduationOutcomeRank: Number,
  graduationOutcomeScore: Number,
  outreachRank: Number,
  outreachScore: Number,
  perceptionRank: Number,
  perceptionScore: Number,
}, { timestamps: true });

// Company Schema
const companySchema = new mongoose.Schema({
  name: { type: String, required: true },
  industry: String,
  website: String,
  logoUrl: String,
  description: String,
  headquarters: String,
}, { timestamps: true });

// College Recruiters Schema
const collegeRecruiterSchema = new mongoose.Schema({
  collegeId: { type: mongoose.Schema.Types.ObjectId, ref: 'College', required: true },
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
  year: { type: Number, required: true },
  studentsHired: Number,
  averagePackage: Number,
  roles: [String],
}, { timestamps: true });

// Infrastructure Images Schema
const infrastructureImageSchema = new mongoose.Schema({
  collegeId: { type: mongoose.Schema.Types.ObjectId, ref: 'College', required: true },
  title: String,
  description: String,
  imageUrl: { type: String, required: true },
  category: String, // e.g., 'library', 'hostel', 'laboratory', 'sports', 'campus'
  tags: [String],
}, { timestamps: true });

// Events Schema
const eventSchema = new mongoose.Schema({
  collegeId: { type: mongoose.Schema.Types.ObjectId, ref: 'College', required: true },
  title: { type: String, required: true },
  description: String,
  eventDate: Date,
  location: String,
  category: String, // e.g., 'academic', 'cultural', 'sports', 'placement'
  imageUrl: String,
  registrationUrl: String,
  isActive: { type: Boolean, default: true },
  youtubeUrl: String,
  instagramUrl: String,
}, { timestamps: true });

// Student Posts Schema (Social Features)
const studentPostSchema = new mongoose.Schema({
  userId: { type: String, required: true, ref: 'User' },
  collegeId: { type: mongoose.Schema.Types.ObjectId, ref: 'College', required: true },
  content: { type: String, required: true },
  imageUrl: String,
  likes: { type: Number, default: 0 },
  likedBy: [{ type: String, ref: 'User' }],
  isAnonymous: { type: Boolean, default: false },
}, { timestamps: true });

// Post Comments Schema
const postCommentSchema = new mongoose.Schema({
  postId: { type: mongoose.Schema.Types.ObjectId, ref: 'StudentPost', required: true },
  userId: { type: String, required: true, ref: 'User' },
  content: { type: String, required: true },
  isAnonymous: { type: Boolean, default: false },
}, { timestamps: true });

// Group Schema
const groupSchema = new mongoose.Schema({
  collegeId: { type: mongoose.Schema.Types.ObjectId, ref: 'College', required: true },
  name: { type: String, required: true },
  description: String,
  members: [{ type: String, ref: 'User' }],
  createdBy: { type: String, ref: 'User', required: true },
}, { timestamps: true });

// Group Message Schema
const groupMessageSchema = new mongoose.Schema({
  groupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Group', required: true },
  userId: { type: String, ref: 'User', required: true },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

// Create indexes for better performance
userSchema.index({ email: 1 });
collegeSchema.index({ name: 1, state: 1, city: 1 });
collegeSchema.index({ nirfRank: 1 });
facultySchema.index({ collegeId: 1, department: 1 });
studentPostSchema.index({ collegeId: 1, createdAt: -1 });

// Forum Question Schema
const forumQuestionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  category: { type: String, required: true },
  tags: [{ type: String }],
  author: {
    userId: { type: String, required: true, ref: 'User' },
    name: { type: String, required: true },
    isAnonymous: { type: Boolean, default: false },
    isVerified: { type: Boolean, default: false },
    college: { type: String }
  },
  views: { type: Number, default: 0 },
  upvotes: { type: Number, default: 0 },
  downvotes: { type: Number, default: 0 },
  isResolved: { type: Boolean, default: false },
  answers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'ForumAnswer' }]
}, { timestamps: true });

// Forum Answer Schema
const forumAnswerSchema = new mongoose.Schema({
  questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'ForumQuestion', required: true },
  content: { type: String, required: true },
  author: {
    userId: { type: String, required: true, ref: 'User' },
    name: { type: String, required: true },
    isAnonymous: { type: Boolean, default: false },
    isVerified: { type: Boolean, default: false },
    college: { type: String },
    credibility: { type: Number, default: 0 }
  },
  upvotes: { type: Number, default: 0 },
  downvotes: { type: Number, default: 0 },
  isAccepted: { type: Boolean, default: false }
}, { timestamps: true });

// Create indexes
forumQuestionSchema.index({ title: 'text', content: 'text', tags: 'text' });
forumQuestionSchema.index({ category: 1, createdAt: -1 });
forumAnswerSchema.index({ questionId: 1, createdAt: -1 });

// Export models
export const User = mongoose.model('User', userSchema);
export const College = mongoose.model('College', collegeSchema);
export const Faculty = mongoose.model('Faculty', facultySchema);
export const Department = mongoose.model('Department', departmentSchema);
export const PlacementStats = mongoose.model('PlacementStats', placementStatsSchema);
export const NirfRanking = mongoose.model('NirfRanking', nirfRankingSchema);
export const Company = mongoose.model('Company', companySchema);
export const CollegeRecruiter = mongoose.model('CollegeRecruiter', collegeRecruiterSchema);
export const InfrastructureImage = mongoose.model('InfrastructureImage', infrastructureImageSchema);
export const Event = mongoose.model('Event', eventSchema);
export const StudentPost = mongoose.model('StudentPost', studentPostSchema);
export const PostComment = mongoose.model('PostComment', postCommentSchema);
export const Group = mongoose.models.Group || mongoose.model('Group', groupSchema);
export const GroupMessage = mongoose.models.GroupMessage || mongoose.model('GroupMessage', groupMessageSchema);
export const ForumQuestion = mongoose.model('ForumQuestion', forumQuestionSchema);
export const ForumAnswer = mongoose.model('ForumAnswer', forumAnswerSchema);

// Export types for TypeScript
export interface IUser extends mongoose.Document {
  id: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  profileImageUrl?: string;
  collegeId?: mongoose.Types.ObjectId;
  studentId?: string;
  department?: string;
  graduationYear?: number;
}

export interface ICollege extends mongoose.Document {
  name: string;
  shortName?: string;
  location: string;
  state: string;
  city: string;
  establishedYear?: number;
  type: string;
  logoUrl?: string;
  bannerUrl?: string;
  studentCount?: number;
  nirfRank?: number;
  nirfScore?: string;
  description?: string;
  website?: string;
  contactEmail?: string;
  contactPhone?: string;
}
