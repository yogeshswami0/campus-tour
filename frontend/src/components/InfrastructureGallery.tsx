import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface InfrastructureImage {
  id: string;
  title: string;
  description?: string;
  imageUrl: string;
  category: string;
}

interface InfrastructureGalleryProps {
  collegeId: string;
}

export default function InfrastructureGallery({ collegeId }: InfrastructureGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedImage, setSelectedImage] = useState<InfrastructureImage | null>(null);

  const { data: images = [], isLoading, error } = useQuery({
    queryKey: ['/api/colleges', collegeId, 'infrastructure'],
    enabled: !!collegeId,
  });

  const categories = [...new Set(images.map((img: InfrastructureImage) => img.category))].sort();
  
  const filteredImages = selectedCategory 
    ? images.filter((img: InfrastructureImage) => img.category === selectedCategory)
    : images;

  // Default images when no data is available
  const defaultImages = [
    {
      id: 'default-1',
      title: 'Central Library',
      category: 'Library',
      imageUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
      description: 'Modern library facility with extensive resources'
    },
    {
      id: 'default-2',
      title: 'Research Labs',
      category: 'Labs',
      imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
      description: 'State-of-the-art research laboratories'
    },
    {
      id: 'default-3',
      title: 'Student Hostels',
      category: 'Hostel',
      imageUrl: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
      description: 'Comfortable accommodation facilities'
    },
    {
      id: 'default-4',
      title: 'Sports Complex',
      category: 'Sports',
      imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
      description: 'Comprehensive sports and fitness facilities'
    },
    {
      id: 'default-5',
      title: 'Cafeteria',
      category: 'Dining',
      imageUrl: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
      description: 'Modern dining facilities'
    },
    {
      id: 'default-6',
      title: 'Main Auditorium',
      category: 'Auditorium',
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400',
      description: 'Large capacity auditorium for events'
    }
  ];

  const displayImages = images.length > 0 ? filteredImages : defaultImages;
  const displayCategories = images.length > 0 ? categories : [...new Set(defaultImages.map(img => img.category))];

  if (error) {
    return (
      <Card data-testid="infrastructure-error">
        <CardContent className="p-6 text-center">
          <div className="text-red-600">
            <i className="fas fa-exclamation-triangle text-2xl mb-3"></i>
            <p>Unable to load infrastructure images. Please try again later.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="infrastructure-gallery">
      <CardHeader>
        <CardTitle>Campus Infrastructure</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Category Filter */}
        {displayCategories.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-6" data-testid="category-filters">
            <Button
              variant={selectedCategory === "" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory("")}
              data-testid="filter-all"
            >
              All
            </Button>
            {displayCategories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                data-testid={`filter-${category.toLowerCase()}`}
              >
                {category}
              </Button>
            ))}
          </div>
        )}

        {/* Image Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4" data-testid="gallery-loading">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="w-full h-32 rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ))}
          </div>
        ) : displayImages.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4" data-testid="gallery-grid">
            {displayImages.map((image: InfrastructureImage, index: number) => (
              <Dialog key={image.id}>
                <DialogTrigger asChild>
                  <div 
                    className="relative group cursor-pointer"
                    onClick={() => setSelectedImage(image)}
                    data-testid={`gallery-item-${index}`}
                  >
                    <img 
                      src={image.imageUrl} 
                      alt={image.title}
                      className="w-full h-32 object-cover rounded-lg transition-transform group-hover:scale-105"
                      data-testid="gallery-image"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all rounded-lg flex items-center justify-center">
                      <i className="fas fa-search-plus text-white opacity-0 group-hover:opacity-100 text-xl"></i>
                    </div>
                    {image.category && (
                      <Badge 
                        variant="secondary" 
                        className="absolute top-2 left-2 text-xs"
                        data-testid="image-category"
                      >
                        {image.category}
                      </Badge>
                    )}
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl">
                  <div className="space-y-4">
                    <img 
                      src={image.imageUrl} 
                      alt={image.title}
                      className="w-full max-h-96 object-contain rounded-lg"
                    />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{image.title}</h3>
                      {image.description && (
                        <p className="text-gray-600 mt-2">{image.description}</p>
                      )}
                      <Badge variant="outline" className="mt-2">
                        {image.category}
                      </Badge>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        ) : (
          <div className="text-center py-8" data-testid="no-images">
            <div className="text-gray-400 mb-4">
              <i className="fas fa-images text-4xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Infrastructure Images</h3>
            <p className="text-gray-600">
              Infrastructure gallery is not available for this college.
            </p>
          </div>
        )}

        {/* Image Counter */}
        <div className="mt-6 text-center text-sm text-gray-500" data-testid="image-counter">
          Showing {displayImages.length} {displayImages.length === 1 ? 'image' : 'images'}
          {selectedCategory && ` in ${selectedCategory}`}
        </div>
      </CardContent>
    </Card>
  );
}
