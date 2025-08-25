import mongoose from 'mongoose';
import {
  User,
  College,
  Faculty,
  Department,
  PlacementStats,
  NirfRanking,
  CollegeRecruiter,
  InfrastructureImage,
  Event,
  StudentPost,
  PostComment,
  Group,
  GroupMessage,
  type IUser,
  type ICollege
} from './models/index.js';
import { fetchNirfData } from './nirf-scraper';

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<IUser | null>;
  upsertUser(user: any): Promise<IUser>;
  
  // College operations
  getColleges(limit?: number): Promise<ICollege[]>;
  getCollegeById(id: string): Promise<ICollege | null>;
  getCollegeByName(name: string): Promise<ICollege | null>;
  searchColleges(query: string): Promise<ICollege[]>;
  createCollege(college: any): Promise<ICollege>;
  getTopCollegesByNirf(limit: number): Promise<ICollege[]>;
  
  // Faculty operations
  getFacultiesByCollege(collegeId: string): Promise<any[]>;
  searchFaculties(collegeId: string, query?: string, department?: string): Promise<any[]>;
  createFaculty(faculty: any): Promise<any>;
  
  // Department operations
  getDepartmentsByCollege(collegeId: string): Promise<any[]>;
  createDepartment(department: any): Promise<any>;
  
  // Placement statistics
  getPlacementStatsByDepartment(departmentId: string): Promise<any[]>;
  
  // NIRF Rankings
  getNirfRankingsByCollege(collegeId: string): Promise<any[]>;
  getCurrentNirfRanking(collegeId: string): Promise<any>;
  
  // Companies and recruiters
  getRecruitersByCollege(collegeId: string): Promise<any[]>;
  
  // Infrastructure
  getInfrastructureImagesByCollege(collegeId: string): Promise<any[]>;
  
  // Events
  getEventsByCollege(collegeId: string): Promise<any[]>;
  createEvent(event: any): Promise<any>;
  
  // Student social features
  getPostsByCollege(collegeId: string): Promise<any[]>;
  createPost(post: any): Promise<any>;
  getCommentsByPost(postId: string): Promise<any[]>;
  likePost(postId: string): Promise<void>;
}

export class MongoStorage implements IStorage {
  async getUser(id: string): Promise<IUser | null> {
    try {
      return await User.findOne({ id }) as IUser | null;
    } catch (error) {
      console.error('Error fetching user:', error);
      throw error;
    }
  }

  async upsertUser(userData: any): Promise<IUser> {
    try {
      const user = await User.findOneAndUpdate(
        { id: userData.id },
        userData,
        { upsert: true, new: true }
      );
      return user as IUser;
    } catch (error) {
      console.error('Error upserting user:', error);
      throw error;
    }
  }

  // College operations
  async getColleges(limit = 50): Promise<ICollege[]> {
    try {
      return await College.find()
        .sort({ nirfRank: 1 })
        .limit(limit) as ICollege[];
    } catch (error) {
      console.error('Error fetching colleges:', error);
      throw error;
    }
  }

  async getCollegeById(id: string): Promise<ICollege | null> {
    try {
      return await College.findById(id) as ICollege | null;
    } catch (error) {
      console.error('Error fetching college by ID:', error);
      throw error;
    }
  }

  async getCollegeByName(name: string): Promise<ICollege | null> {
    try {
      return await College.findOne({ name: new RegExp(name, 'i') });
    } catch (error) {
      console.error('Error fetching college by name:', error);
      throw error;
    }
  }

  async searchColleges(query: string): Promise<ICollege[]> {
    try {
      const searchRegex = new RegExp(query, 'i');
      return await College.find({
        $or: [
          { name: searchRegex },
          { shortName: searchRegex },
          { city: searchRegex },
          { state: searchRegex },
          { location: searchRegex }
        ]
      }).limit(20) as ICollege[];
    } catch (error) {
      console.error('Error searching colleges:', error);
      throw error;
    }
  }

  async createCollege(collegeData: any): Promise<ICollege> {
    try {
      const college = new College(collegeData);
      return await college.save();
    } catch (error) {
      console.error('Error creating college:', error);
      throw error;
    }
  }

  async getTopCollegesByNirf(limit: number): Promise<ICollege[]> {
    try {
      return await College.find({ nirfRank: { $exists: true, $ne: null } })
        .sort({ nirfRank: 1 })
        .limit(limit) as ICollege[];
    } catch (error) {
      console.error('Error fetching top colleges:', error);
      throw error;
    }
  }

  async upsertColleges(collegeDataArray: any[]): Promise<number> {
    let upsertedCount = 0;
    for (const data of collegeDataArray) {
      const filter = { name: data.name };
      const update = { $set: data };
      const options = { upsert: true };
      await (global as any).College.updateOne(filter, update, options);
      upsertedCount++;
    }
    return upsertedCount;
  }

  // Faculty operations
  async getFacultiesByCollege(collegeId: string): Promise<any[]> {
    try {
      return await Faculty.find({ collegeId: new mongoose.Types.ObjectId(collegeId) })
        .populate('collegeId', 'name shortName');
    } catch (error) {
      console.error('Error fetching faculties:', error);
      throw error;
    }
  }

  async searchFaculties(collegeId: string, query?: string, department?: string): Promise<any[]> {
    try {
      const filter: any = { collegeId: new mongoose.Types.ObjectId(collegeId) };
      
      if (department) {
        filter.department = new RegExp(department, 'i');
      }
      
      if (query) {
        filter.$or = [
          { name: new RegExp(query, 'i') },
          { designation: new RegExp(query, 'i') },
          { researchAreas: { $in: [new RegExp(query, 'i')] } }
        ];
      }

      return await Faculty.find(filter)
        .populate('collegeId', 'name shortName');
    } catch (error) {
      console.error('Error searching faculties:', error);
      throw error;
    }
  }

  async createFaculty(facultyData: any): Promise<any> {
    try {
      const faculty = new Faculty(facultyData);
      return await faculty.save();
    } catch (error) {
      console.error('Error creating faculty:', error);
      throw error;
    }
  }

  // Department operations
  async getDepartmentsByCollege(collegeId: string): Promise<any[]> {
    try {
      return await Department.find({ collegeId: new mongoose.Types.ObjectId(collegeId) })
        .populate('collegeId', 'name shortName');
    } catch (error) {
      console.error('Error fetching departments:', error);
      throw error;
    }
  }

  async createDepartment(departmentData: any): Promise<any> {
    try {
      const department = new Department(departmentData);
      return await department.save();
    } catch (error) {
      console.error('Error creating department:', error);
      throw error;
    }
  }

  // Placement statistics
  async getPlacementStatsByDepartment(departmentId: string): Promise<any[]> {
    try {
      return await PlacementStats.find({ departmentId: new mongoose.Types.ObjectId(departmentId) })
        .populate('collegeId', 'name shortName')
        .populate('departmentId', 'name')
        .sort({ year: -1 });
    } catch (error) {
      console.error('Error fetching placement stats:', error);
      throw error;
    }
  }

  // NIRF Rankings
  async getNirfRankingsByCollege(collegeId: string): Promise<any[]> {
    try {
      return await NirfRanking.find({ collegeId: new mongoose.Types.ObjectId(collegeId) })
        .sort({ year: -1 });
    } catch (error) {
      console.error('Error fetching NIRF rankings:', error);
      throw error;
    }
  }

  async getCurrentNirfRanking(collegeId: string): Promise<any> {
    try {
      return await NirfRanking.findOne({ collegeId: new mongoose.Types.ObjectId(collegeId) })
        .sort({ year: -1 });
    } catch (error) {
      console.error('Error fetching current NIRF ranking:', error);
      throw error;
    }
  }

  // Companies and recruiters
  async getRecruitersByCollege(collegeId: string): Promise<any[]> {
    try {
      return await CollegeRecruiter.find({ collegeId: new mongoose.Types.ObjectId(collegeId) })
        .populate('companyId')
        .sort({ year: -1 });
    } catch (error) {
      console.error('Error fetching recruiters:', error);
      throw error;
    }
  }

  // Infrastructure
  async getInfrastructureImagesByCollege(collegeId: string): Promise<any[]> {
    try {
      return await InfrastructureImage.find({ collegeId: new mongoose.Types.ObjectId(collegeId) })
        .sort({ createdAt: -1 });
    } catch (error) {
      console.error('Error fetching infrastructure images:', error);
      throw error;
    }
  }

  // Events
  async getEventsByCollege(collegeId: string): Promise<any[]> {
    try {
      return await Event.find({ 
        collegeId: new mongoose.Types.ObjectId(collegeId),
        isActive: true 
      })
        .sort({ eventDate: 1 });
    } catch (error) {
      console.error('Error fetching events:', error);
      throw error;
    }
  }

  async createEvent(event: any) {
    // Accept youtubeUrl and instagramUrl
    return await Event.create(event);
  }

  // Student social features
  async getPostsByCollege(collegeId: string): Promise<any[]> {
    try {
      const posts = await StudentPost.find({ collegeId: new mongoose.Types.ObjectId(collegeId) })
        .populate('userId', 'firstName lastName profileImageUrl')
        .sort({ createdAt: -1 })
        .limit(50);

      // Add comment count to each post
      const postsWithCommentCount = await Promise.all(
        posts.map(async (post) => {
          const commentCount = await PostComment.countDocuments({ postId: post._id });
          return {
            ...post.toObject(),
            commentCount
          };
        })
      );

      return postsWithCommentCount;
    } catch (error) {
      console.error('Error fetching posts:', error);
      throw error;
    }
  }

  async createPost(postData: any): Promise<any> {
    try {
      const post = new StudentPost(postData);
      return await post.save();
    } catch (error) {
      console.error('Error creating post:', error);
      throw error;
    }
  }

  async getCommentsByPost(postId: string): Promise<any[]> {
    try {
      return await PostComment.find({ postId: new mongoose.Types.ObjectId(postId) })
        .populate('userId', 'firstName lastName profileImageUrl')
        .sort({ createdAt: 1 });
    } catch (error) {
      console.error('Error fetching comments:', error);
      throw error;
    }
  }

  async likePost(postId: string): Promise<void> {
    try {
      await StudentPost.findByIdAndUpdate(
        postId,
        { $inc: { likes: 1 } }
      );
    } catch (error) {
      console.error('Error liking post:', error);
      throw error;
    }
  }

  async createGroup({ collegeId, name, description, createdBy }: any) {
    const group = new Group({ collegeId, name, description, createdBy, members: [createdBy] });
    return await group.save();
  }

  async joinGroup(groupId: string, userId: string) {
    return await Group.findByIdAndUpdate(groupId, { $addToSet: { members: userId } }, { new: true });
  }

  async leaveGroup(groupId: string, userId: string) {
    return await Group.findByIdAndUpdate(groupId, { $pull: { members: userId } }, { new: true });
  }

  async getGroupsByCollege(collegeId: string) {
    return await Group.find({ collegeId });
  }

  async getGroupById(groupId: string) {
    return await Group.findById(groupId);
  }

  // For group feed, reuse StudentPost with groupId
  async getGroupFeed(groupId: string) {
    return await StudentPost.find({ groupId }).sort({ createdAt: -1 });
  }

  async postInGroup({ userId, collegeId, groupId, content, imageUrl }: any) {
    const post = new StudentPost({ userId, collegeId, groupId, content, imageUrl });
    return await post.save();
  }

  async saveGroupMessage({ groupId, userId, content }: any) {
    const message = new GroupMessage({ groupId, userId, content });
    return await message.save();
  }

  async getGroupMessages(groupId: string, limit = 50) {
    return await GroupMessage.find({ groupId }).sort({ createdAt: -1 }).limit(limit).lean();
  }

  // Admin methods
  async updateCollege(id: string, data: any) {
    return await College.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteCollege(id: string) {
    return await College.findByIdAndDelete(id);
  }

  async getAllDepartments() {
    return await Department.find().populate('collegeId', 'name shortName');
  }

  async updateDepartment(id: string, data: any) {
    return await Department.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteDepartment(id: string) {
    return await Department.findByIdAndDelete(id);
  }

  async getAllFaculty() {
    return await Faculty.find().populate('collegeId', 'name shortName');
  }

  async updateFaculty(id: string, data: any) {
    return await Faculty.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteFaculty(id: string) {
    return await Faculty.findByIdAndDelete(id);
  }

  // Data import methods
  async importNirfData() {
    const { RealDataImporter } = await import('./real-data-importer.js');
    const importer = new RealDataImporter();
    return await importer.importNirfRankings();
  }

  async importJosaAData() {
    const { RealDataImporter } = await import('./real-data-importer.js');
    const importer = new RealDataImporter();
    return await importer.importJosaaCutoffs();
  }
}

// Utility to fetch/scrape college data from public sources
export async function fetchCollegeDataFromPublicSources(query: string): Promise<any | null> {
  // Try to fetch from NIRF
  const nirfData = await fetchNirfData(query);
  if (nirfData) return nirfData;
  // TODO: Add JoSAA/other sources if NIRF not found
  return null;
}

export const storage = new MongoStorage();
