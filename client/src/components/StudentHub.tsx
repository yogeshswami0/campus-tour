import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from "date-fns";

interface StudentPost {
  id: string;
  userId: string;
  collegeId: string;
  content: string;
  imageUrl?: string;
  likes: number;
  createdAt: string;
  user: {
    id: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    profileImageUrl?: string;
    department?: string;
    graduationYear?: number;
  };
  commentCount: number;
}

interface StudentHubProps {
  collegeId: string;
}

export default function StudentHub({ collegeId }: StudentHubProps) {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [newPostContent, setNewPostContent] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, toast]);

  const { data: posts = [], isLoading, error } = useQuery({
    queryKey: ['/api/colleges', collegeId, 'posts'],
    enabled: !!collegeId && isAuthenticated,
  });

  const createPostMutation = useMutation({
    mutationFn: async (content: string) => {
      await apiRequest('POST', '/api/posts', {
        collegeId,
        content,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/colleges', collegeId, 'posts'] });
      setNewPostContent("");
      toast({
        title: "Success",
        description: "Your post has been created successfully!",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to create post. Please try again.",
        variant: "destructive",
      });
    },
  });

  const likePostMutation = useMutation({
    mutationFn: async (postId: string) => {
      await apiRequest('POST', `/api/posts/${postId}/like`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/colleges', collegeId, 'posts'] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to like post. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;
    createPostMutation.mutate(newPostContent.trim());
  };

  const handleLikePost = (postId: string) => {
    likePostMutation.mutate(postId);
  };

  const getUserDisplayName = (postUser: StudentPost['user']) => {
    if (postUser.firstName) {
      return `${postUser.firstName} ${postUser.lastName || ''}`.trim();
    }
    return postUser.email?.split('@')[0] || 'Student';
  };

  const getUserInitials = (postUser: StudentPost['user']) => {
    if (postUser.firstName) {
      return `${postUser.firstName[0]}${postUser.lastName?.[0] || ''}`.toUpperCase();
    }
    return postUser.email?.[0]?.toUpperCase() || 'S';
  };

  if (!isAuthenticated) {
    return (
      <Card data-testid="student-hub-login">
        <CardHeader>
          <CardTitle>Student Hub</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <i className="fas fa-users text-3xl text-gray-400 mb-3"></i>
            <p className="text-gray-600 mb-4">Connect with fellow students</p>
            <Button 
              onClick={() => window.location.href = '/api/login'}
              data-testid="login-button"
            >
              <i className="fas fa-sign-in-alt mr-2"></i>
              Login with College ID
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card data-testid="student-hub-error">
        <CardContent className="p-6 text-center">
          <div className="text-red-600">
            <i className="fas fa-exclamation-triangle text-2xl mb-3"></i>
            <p>Unable to load student posts. Please try again later.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="student-hub">
      <CardHeader>
        <CardTitle>Student Hub</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Create Post */}
        <form onSubmit={handleCreatePost} className="space-y-4" data-testid="create-post-form">
          <Textarea
            placeholder="Share something with your college community..."
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            rows={3}
            className="resize-none"
            data-testid="post-textarea"
          />
          <div className="flex justify-end">
            <Button 
              type="submit" 
              disabled={!newPostContent.trim() || createPostMutation.isPending}
              data-testid="post-button"
            >
              {createPostMutation.isPending ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  Posting...
                </>
              ) : (
                <>
                  <i className="fas fa-paper-plane mr-2"></i>
                  Post
                </>
              )}
            </Button>
          </div>
        </form>

        {/* Posts Feed */}
        <div className="space-y-4" data-testid="posts-feed">
          {isLoading ? (
            [...Array(3)].map((_, i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-4" data-testid={`post-skeleton-${i}`}>
                <div className="flex items-center space-x-3 mb-3">
                  <Skeleton className="w-10 h-10 rounded-full" />
                  <div className="flex-1">
                    <Skeleton className="h-4 w-32 mb-1" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                </div>
                <Skeleton className="h-16 w-full mb-3" />
                <div className="flex space-x-4">
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-6 w-20" />
                </div>
              </div>
            ))
          ) : posts.length > 0 ? (
            posts.map((post: StudentPost) => (
              <div 
                key={post.id} 
                className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
                data-testid={`post-${post.id}`}
              >
                <div className="flex items-center space-x-3 mb-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={post.user.profileImageUrl || undefined} />
                    <AvatarFallback className="bg-academic-blue text-white text-sm">
                      {getUserInitials(post.user)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm" data-testid="post-author">
                      {getUserDisplayName(post.user)}
                    </h4>
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      {post.user.department && (
                        <span data-testid="post-department">{post.user.department}</span>
                      )}
                      {post.user.graduationYear && (
                        <span data-testid="post-year">• {post.user.graduationYear}</span>
                      )}
                    </div>
                  </div>
                  <span className="text-xs text-gray-500" data-testid="post-time">
                    {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
                  </span>
                </div>
                
                <p className="text-sm text-gray-700 mb-3" data-testid="post-content">
                  {post.content}
                </p>
                
                {post.imageUrl && (
                  <img 
                    src={post.imageUrl} 
                    alt="Post image"
                    className="w-full max-h-64 object-cover rounded-lg mb-3"
                    data-testid="post-image"
                  />
                )}
                
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <button 
                    onClick={() => handleLikePost(post.id)}
                    className="hover:text-red-500 transition-colors flex items-center space-x-1"
                    disabled={likePostMutation.isPending}
                    data-testid={`like-button-${post.id}`}
                  >
                    <i className="fas fa-heart"></i>
                    <span>{post.likes}</span>
                  </button>
                  <button 
                    className="hover:text-academic-blue transition-colors flex items-center space-x-1"
                    data-testid={`comment-button-${post.id}`}
                  >
                    <i className="fas fa-comment"></i>
                    <span>{post.commentCount}</span>
                  </button>
                  <button 
                    className="hover:text-academic-blue transition-colors"
                    data-testid={`share-button-${post.id}`}
                  >
                    <i className="fas fa-share"></i>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8" data-testid="no-posts">
              <div className="text-gray-400 mb-4">
                <i className="fas fa-comments text-4xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Posts Yet</h3>
              <p className="text-gray-600 mb-4">
                Be the first to share something with your college community!
              </p>
            </div>
          )}
        </div>

        {posts.length > 0 && (
          <div className="text-center">
            <Button variant="outline" data-testid="load-more-posts">
              Load More Posts
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
