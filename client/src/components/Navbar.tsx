import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const { isAuthenticated, user, isLoading } = useAuth();
  const [location, setLocation] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Explore', href: '/explore' },
    { name: 'Predictor', href: '/predictor' },
    { name: 'Rankings', href: '#' },
  ];

  const isActive = (href: string) => {
    return location === href;
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50" data-testid="navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <a href="/" className="flex items-center space-x-2" data-testid="logo">
              <i className="fas fa-graduation-cap text-2xl text-academic-blue"></i>
              <span className="text-xl font-bold text-gray-900">Campus Tour</span>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`font-medium transition-colors ${
                  isActive(item.href)
                    ? 'text-academic-blue'
                    : 'text-gray-600 hover:text-academic-blue'
                }`}
                data-testid={`nav-${item.name.toLowerCase()}`}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {!isLoading && (
              <>
                {isAuthenticated && user ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="relative h-8 w-8 rounded-full" data-testid="user-menu">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={user.profileImageUrl || undefined} alt={user.firstName || 'User'} />
                          <AvatarFallback>
                            {user.firstName?.[0] || user.email?.[0] || 'U'}
                          </AvatarFallback>
                        </Avatar>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="end" forceMount>
                      <div className="flex items-center justify-start gap-2 p-2">
                        <div className="flex flex-col space-y-1 leading-none">
                          {user.firstName && (
                            <p className="font-medium">{user.firstName} {user.lastName}</p>
                          )}
                          {user.email && (
                            <p className="w-[200px] truncate text-sm text-muted-foreground">
                              {user.email}
                            </p>
                          )}
                        </div>
                      </div>
                      <DropdownMenuSeparator />
                      {user.collegeId && (
                        <DropdownMenuItem asChild>
                          <a href={`/college/${user.collegeId}`} data-testid="menu-my-college">
                            <i className="fas fa-university mr-2"></i>
                            My College
                          </a>
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem asChild>
                        <a href="/profile" data-testid="menu-profile">
                          <i className="fas fa-user mr-2"></i>
                          Profile
                        </a>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <a href="/settings" data-testid="menu-settings">
                          <i className="fas fa-cog mr-2"></i>
                          Settings
                        </a>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <a href="/api/logout" data-testid="menu-logout">
                          <i className="fas fa-sign-out-alt mr-2"></i>
                          Log out
                        </a>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Button 
                    className="hidden md:inline-flex"
                    onClick={() => window.location.href = '/api/login'}
                    data-testid="button-login"
                  >
                    <i className="fas fa-sign-in-alt mr-2"></i>
                    Student Login
                  </Button>
                )}
              </>
            )}

            {/* Mobile menu button */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden" data-testid="mobile-menu-button">
                  <i className="fas fa-bars text-gray-600"></i>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-4">
                  <div className="flex items-center space-x-2 pb-4 border-b">
                    <i className="fas fa-graduation-cap text-2xl text-academic-blue"></i>
                    <span className="text-xl font-bold text-gray-900">Campus Tour</span>
                  </div>
                  
                  <div className="flex flex-col space-y-3">
                    {navigation.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        className={`text-left py-2 px-3 rounded-lg font-medium transition-colors ${
                          isActive(item.href)
                            ? 'bg-academic-blue text-white'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                        onClick={() => setIsOpen(false)}
                        data-testid={`mobile-nav-${item.name.toLowerCase()}`}
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>

                  {!isLoading && (
                    <>
                      {isAuthenticated && user ? (
                        <div className="pt-4 border-t">
                          <div className="flex items-center space-x-3 mb-4">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={user.profileImageUrl || undefined} alt={user.firstName || 'User'} />
                              <AvatarFallback>
                                {user.firstName?.[0] || user.email?.[0] || 'U'}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              {user.firstName && (
                                <p className="font-medium">{user.firstName} {user.lastName}</p>
                              )}
                              {user.email && (
                                <p className="text-sm text-gray-600 truncate">{user.email}</p>
                              )}
                            </div>
                          </div>
                          <div className="flex flex-col space-y-2">
                            {user.collegeId && (
                              <a 
                                href={`/college/${user.collegeId}`}
                                className="text-left py-2 px-3 rounded-lg text-gray-600 hover:bg-gray-100"
                                onClick={() => setIsOpen(false)}
                                data-testid="mobile-my-college"
                              >
                                <i className="fas fa-university mr-2"></i>
                                My College
                              </a>
                            )}
                            <a 
                              href="/profile"
                              className="text-left py-2 px-3 rounded-lg text-gray-600 hover:bg-gray-100"
                              onClick={() => setIsOpen(false)}
                              data-testid="mobile-profile"
                            >
                              <i className="fas fa-user mr-2"></i>
                              Profile
                            </a>
                            <a 
                              href="/api/logout"
                              className="text-left py-2 px-3 rounded-lg text-gray-600 hover:bg-gray-100"
                              data-testid="mobile-logout"
                            >
                              <i className="fas fa-sign-out-alt mr-2"></i>
                              Log out
                            </a>
                          </div>
                        </div>
                      ) : (
                        <div className="pt-4 border-t">
                          <Button 
                            className="w-full"
                            onClick={() => {
                              window.location.href = '/api/login';
                              setIsOpen(false);
                            }}
                            data-testid="mobile-login"
                          >
                            <i className="fas fa-sign-in-alt mr-2"></i>
                            Student Login
                          </Button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
