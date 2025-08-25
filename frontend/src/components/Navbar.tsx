
import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Navbar() {
  const { isAuthenticated, user, isLoading } = useAuth();
  const [location, setLocation] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Explore', href: '/explore' },
    { name: 'Predictor', href: '/predictor' },
    { name: 'Compare', href: '/compare' },
    { name: 'Forum', href: '/forum' },
    { name: 'Admissions', href: '/admissions' },
    { name: 'Cityinsights', href: '/campusinsights' }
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
              <i className="fas fa-graduation-cap text-2xl text-blue-600"></i>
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
                    ? 'text-blue-600'
                    : 'text-gray-600 hover:text-blue-600'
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
                  <div className="relative" ref={dropdownRef}>
                    <button
                      className="flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-sm hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                      onClick={() => setIsOpen(!isOpen)}
                      data-testid="user-menu"
                      aria-label="User menu"
                    >
                      {user.firstName ? (
                        <span className="font-medium text-sm">
                          {user.firstName.charAt(0)}{user.lastName?.charAt(0) || ''}
                        </span>
                      ) : (
                        <i className="fas fa-user text-sm"></i>
                      )}
                    </button>
                    
                    {/* Dropdown Menu */}
                    <div 
                      className={`absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl py-1 ring-1 ring-black ring-opacity-5 z-50 transition-all duration-200 origin-top-right ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}
                      style={{ backgroundColor: 'white' }}
                    >
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {user.firstName} {user.lastName}
                        </p>
                        <p className="text-xs text-gray-500 truncate mt-1">
                          {user.email}
                        </p>
                      </div>
                      
                      <div className="py-1">
                        <a 
                          href="/profile"
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                          data-testid="menu-profile"
                          onClick={(e) => {
                            e.preventDefault();
                            setIsOpen(false);
                            window.location.href = '/profile';
                          }}
                        >
                          <i className="fas fa-user-circle mr-3 text-gray-400 w-4 text-center"></i>
                          My Profile
                        </a>
                        
                        {user.collegeId && (
                          <a 
                            href={`/college/${user.collegeId}`}
                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                            data-testid="menu-my-college"
                          >
                            <i className="fas fa-university mr-3 text-gray-400 w-4 text-center"></i>
                            My College
                          </a>
                        )}
                      </div>
                      
                      <div className="border-t border-gray-100 my-1"></div>
                      
                      <div className="py-1">
                        <a 
                          href="/api/logout"
                          className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                          data-testid="menu-logout"
                          onClick={(e) => {
                            e.preventDefault();
                            setIsOpen(false);
                            window.location.href = '/api/logout';
                          }}
                        >
                          <i className="fas fa-sign-out-alt mr-3 text-red-400 w-4 text-center"></i>
                          Sign out
                        </a>
                      </div>
                    </div>
                  </div>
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
                    <i className="fas fa-graduation-cap text-2xl text-blue-600"></i>
                    <span className="text-xl font-bold text-gray-900">Campus Tour</span>
                  </div>
                  
                  <div className="flex flex-col space-y-3">
                    {navigation.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        className={`text-left py-2 px-3 rounded-lg font-medium transition-colors ${
                          isActive(item.href)
                            ? 'bg-blue-600 text-white'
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
                          <div className="flex items-center space-x-3 mb-4 p-3 bg-gray-50 rounded-lg">
                            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center shadow-sm">
                              {user.firstName ? (
                                <span className="font-medium text-base">
                                  {user.firstName.charAt(0)}{user.lastName?.charAt(0) || ''}
                                </span>
                              ) : (
                                <i className="fas fa-user text-sm"></i>
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="font-medium text-gray-900 truncate">{user.firstName} {user.lastName}</p>
                              <p className="text-sm text-gray-500 truncate">{user.email}</p>
                            </div>
                          </div>
                          <div className="space-y-1">
                            <a 
                              href="/profile"
                              className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg mx-1 transition-colors"
                              onClick={(e) => {
                                e.preventDefault();
                                setIsOpen(false);
                                window.location.href = '/profile';
                              }}
                              data-testid="mobile-profile"
                            >
                              <i className="fas fa-user-circle mr-3 text-gray-400 w-5 text-center"></i>
                              My Profile
                            </a>
                            {user.collegeId && (
                              <a 
                                href={`/college/${user.collegeId}`}
                                className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg mx-1 transition-colors"
                                onClick={() => setIsOpen(false)}
                                data-testid="mobile-my-college"
                              >
                                <i className="fas fa-university mr-3 text-gray-400 w-5 text-center"></i>
                                My College
                              </a>
                            )}
                            <div className="border-t border-gray-100 my-1"></div>
                            <a 
                              href="/api/logout"
                              className="flex items-center px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg mx-1 transition-colors"
                              data-testid="mobile-logout"
                              onClick={(e) => {
                                e.preventDefault();
                                setIsOpen(false);
                                window.location.href = '/api/logout';
                              }}
                            >
                              <i className="fas fa-sign-out-alt mr-3 text-red-400 w-5 text-center"></i>
                              Sign out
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
