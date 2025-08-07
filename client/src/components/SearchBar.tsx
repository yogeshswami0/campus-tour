import { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface College {
  id: string;
  name: string;
  shortName: string;
  location: string;
  type: string;
}

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { data: suggestions = [], isLoading } = useQuery({
    queryKey: ['/api/colleges/search', query],
    queryFn: () => fetch(`/api/colleges/search?q=${encodeURIComponent(query)}`).then(res => res.json()),
    enabled: query.length >= 2,
  });

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setSelectedIndex(-1);
    setShowSuggestions(value.length >= 2);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions || suggestions.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : prev);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && suggestions[selectedIndex]) {
          handleCollegeSelect(suggestions[selectedIndex]);
        } else if (query) {
          handleSearch();
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        setSelectedIndex(-1);
        break;
    }
  };

  const handleCollegeSelect = (college: College) => {
    setQuery(college.name);
    setShowSuggestions(false);
    setSelectedIndex(-1);
    window.location.href = `/college/${college.id}`;
  };

  const handleSearch = () => {
    if (query.trim()) {
      window.location.href = `/explore?search=${encodeURIComponent(query.trim())}`;
    }
  };

  return (
    <div ref={searchRef} className="relative w-full" data-testid="search-bar">
      <div className="relative">
        <Input
          ref={inputRef}
          type="text"
          placeholder="Search for any Indian college or university..."
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => query.length >= 2 && setShowSuggestions(true)}
          className="w-full py-4 px-6 pl-12 pr-16 text-gray-900 rounded-xl shadow-lg text-lg focus:outline-none focus:ring-4 focus:ring-blue-300"
          data-testid="search-input"
        />
        <i className="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg"></i>
        <Button
          onClick={handleSearch}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-academic-blue text-white px-6 py-2 rounded-lg hover:bg-deep-blue transition-colors"
          data-testid="search-button"
        >
          Search
        </Button>
      </div>

      {/* Search Suggestions Dropdown */}
      {showSuggestions && (query.length >= 2) && (
        <Card className="absolute top-full left-0 right-0 mt-2 shadow-lg z-50" data-testid="search-suggestions">
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-4 text-center text-gray-500" data-testid="search-loading">
                <i className="fas fa-spinner fa-spin mr-2"></i>
                Searching...
              </div>
            ) : suggestions.length > 0 ? (
              <div className="max-h-96 overflow-y-auto">
                {suggestions.map((college, index) => (
                  <div
                    key={college.id}
                    onClick={() => handleCollegeSelect(college)}
                    className={`px-4 py-3 cursor-pointer text-left border-b border-gray-100 last:border-b-0 ${
                      index === selectedIndex 
                        ? 'bg-academic-blue text-white' 
                        : 'hover:bg-gray-50 text-gray-900'
                    }`}
                    data-testid={`suggestion-${index}`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">
                          {college.shortName ? `${college.shortName} - ${college.name}` : college.name}
                        </div>
                        <div className={`text-sm ${index === selectedIndex ? 'text-blue-100' : 'text-gray-500'}`}>
                          <i className="fas fa-map-marker-alt mr-1"></i>
                          {college.location}
                        </div>
                      </div>
                      <div className={`text-xs px-2 py-1 rounded ${
                        index === selectedIndex 
                          ? 'bg-blue-700 text-white' 
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {college.type}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 text-center text-gray-500" data-testid="no-suggestions">
                <i className="fas fa-search mr-2"></i>
                No colleges found for "{query}"
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
