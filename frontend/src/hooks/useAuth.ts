import { useQuery } from "@tanstack/react-query";

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  collegeId: string | null;
  profileImageUrl?: string;
}

export function useAuth() {
  const { data: user, isLoading, error } = useQuery({
    queryKey: ["/api/auth/user"],
    retry: false,
    refetchOnWindowFocus: false,
  });

  // For development, create a mock user if none exists
  const mockUser: User = {
    id: 'dev-user-1',
    firstName: 'Development',
    lastName: 'User',
    email: 'dev@example.com',
    collegeId: null
  };

  return {
    user: (user as User) || mockUser,
    isLoading,
    isAuthenticated: true, // Always authenticated in development
    error
  };
}
