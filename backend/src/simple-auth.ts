import type { Express, RequestHandler } from "express";
import session from "express-session";
import MongoStore from "connect-mongo";

// Simple authentication setup for development
export async function setupAuth(app: Express): Promise<void> {
  if (!process.env.MONGODB_URI) {
    console.warn('⚠️ MONGODB_URI not set, skipping session store setup');
    return;
  }

  try {
    const sessionStore = MongoStore.create({
      mongoUrl: process.env.MONGODB_URI,
      dbName: 'campus_tour_platform',
      collectionName: 'sessions',
      ttl: 7 * 24 * 60 * 60, // 7 days in seconds
    });

    app.use(session({
      secret: process.env.SESSION_SECRET || 'dev-session-secret',
      resave: false,
      saveUninitialized: false,
      store: sessionStore,
      cookie: {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      },
    }));

    console.log('✅ Session store configured with MongoDB');
  } catch (error) {
    console.warn('⚠️ Session store setup failed:', error);
  }
}

// Simple middleware for development - always authenticated
export const isAuthenticated: RequestHandler = (req: any, res, next) => {
  // For development, create a mock user
  if (!req.user && process.env.NODE_ENV === 'development') {
    req.user = {
      claims: {
        sub: 'dev-user-1',
        email: 'swamiyogesh670@gmail.com',
        name: 'YOGESH SWAMI'
      }
    };
  }
  
  // Check if user exists
  if (!req.user) {
    return res.status(401).json({ message: 'Not authenticated' });
  }
  
  next();
};

export default { setupAuth, isAuthenticated };
