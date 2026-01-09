import { Card } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Eye, Images } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-cnc.jpg";
import precisionImage from "@/assets/precision-parts.jpg";
import picture1 from "@/assets/Picture1.jpg";
import picture2 from "@/assets/Picture2.jpg";
import picture3 from "@/assets/Picture3.jpg";
import picture4 from "@/assets/Picture4.jpg";
import picture5 from "@/assets/Picture5.jpg";
import picture6 from "@/assets/Picture6.jpg";
import picture7 from "@/assets/Picture7.jpg";
import picture8 from "@/assets/Picture8.jpg";
import picture9 from "@/assets/Picture9.jpg";

export const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [isGalleryVisible, setIsGalleryVisible] = useState(false);

  // Gallery images - using different images
  const galleryImages = [
    {
      id: 1,
      src: heroImage,
      title: "CNC Turning Center",
      category: "Machinery",
    },
    {
      id: 2,
      src: precisionImage,
      title: "Precision Components",
      category: "Products",
    },
    {
      id: 3,
      src: picture1,
      title: "Multi-Axis Machining",
      category: "Machinery",
    },
    {
      id: 4,
      src: picture2,
      title: "Aerospace Parts",
      category: "Products",
    },
    {
      id: 5,
      src: picture3,
      title: "Quality Inspection",
      category: "Quality",
    },
    {
      id: 6,
      src: picture4,
      title: "Medical Device Components",
      category: "Products",
    },
    {
      id: 7,
      src: picture5,
      title: "Wire EDM Operations",
      category: "Machinery",
    },
    {
      id: 8,
      src: picture6,
      title: "Defense Components",
      category: "Products",
    },
    {
      id: 9,
      src: picture7,
      title: "Metrology Lab",
      category: "Quality",
    },
    {
      id: 10,
      src: picture8,
      title: "Advanced Manufacturing",
      category: "Machinery",
    },
    {
      id: 11,
      src: picture9,
      title: "Automotive Parts",
      category: "Products",
    },
  ];

  const categories = ["All", "Machinery", "Products", "Quality"];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (filteredIndex: number) => {
    const image = filteredImages[filteredIndex];
    const galleryIndex = galleryImages.findIndex((img) => img.id === image.id);
    setSelectedImage(galleryIndex);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction: "prev" | "next") => {
    if (selectedImage === null) return;
    const currentIndex = filteredImages.findIndex(
      (img) => img.id === galleryImages[selectedImage].id
    );
    if (direction === "next") {
      const nextIndex = (currentIndex + 1) % filteredImages.length;
      const nextImage = filteredImages[nextIndex];
      setSelectedImage(
        galleryImages.findIndex((img) => img.id === nextImage.id)
      );
    } else {
      const prevIndex =
        currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1;
      const prevImage = filteredImages[prevIndex];
      setSelectedImage(
        galleryImages.findIndex((img) => img.id === prevImage.id)
      );
    }
  };

  // Intersection Observer for fade-in animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = document.querySelectorAll(".gallery-card");
    cards.forEach((card) => observer.observe(card));

    return () => {
      cards.forEach((card) => observer.unobserve(card));
    };
  }, [filteredImages]);

  const showGallery = () => {
    setIsGalleryVisible(true);
    // Smooth scroll to gallery content
    setTimeout(() => {
      const galleryContent = document.getElementById("gallery-content");
      if (galleryContent) {
        galleryContent.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  return (
    <section 
      id="gallery" 
      className="py-20 bg-background"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our <span className="bg-industrial-gradient bg-clip-text text-transparent">Gallery</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Explore our state-of-the-art facility, precision machinery, and high-quality components
          </p>
          
          {/* Show Gallery Button */}
          {!isGalleryVisible && (
            <div className="flex justify-center">
              <Button
                size="lg"
                onClick={showGallery}
                className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-glow text-lg group px-8 py-6"
              >
                <Images className="mr-2 h-6 w-6 group-hover:scale-110 transition-transform" />
                View Gallery
                <Eye className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              </Button>
            </div>
          )}
        </div>

        {/* Gallery Content - Hidden until button is clicked */}
        {isGalleryVisible && (
          <div id="gallery-content" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={activeCategory === category ? "default" : "outline"}
                  onClick={() => setActiveCategory(category)}
                  className="rounded-full"
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => {
            const delay = index * 0.1;
            
            return (
              <Card
                key={image.id}
                className="gallery-card overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-smooth group cursor-pointer opacity-0 translate-y-8"
                onClick={() => openLightbox(index)}
                style={{
                  transition: `opacity 0.6s ease-out ${delay}s, translate-y 0.6s ease-out ${delay}s`,
                }}
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Linear Gradient Overlay - Industrial Theme */}
                  <div 
                    className="absolute inset-0 opacity-50 group-hover:opacity-70 transition-opacity duration-300"
                    style={{
                      background: "linear-gradient(135deg, hsl(215 85% 25% / 0.6) 0%, hsl(215 75% 35% / 0.4) 50%, hsl(25 95% 53% / 0.3) 100%)",
                    }}
                  />
                  {/* Additional gradient for depth and text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                  {/* Content overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <h3 className="font-bold text-lg mb-1">{image.title}</h3>
                      <p className="text-sm text-white/80">{image.category}</p>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
            </div>
          </div>
        )}

        {/* Lightbox Modal */}
        {selectedImage !== null && (
          <div
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <div className="relative max-w-6xl w-full max-h-[90vh]">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 z-10 bg-white/10 hover:bg-white/20 text-white"
                onClick={closeLightbox}
              >
                <X className="h-6 w-6" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateImage("prev");
                }}
              >
                <ChevronLeft className="h-8 w-8" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateImage("next");
                }}
              >
                <ChevronRight className="h-8 w-8" />
              </Button>

              <img
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].title}
                className="w-full h-full object-contain max-h-[90vh] rounded-lg"
                onClick={(e) => e.stopPropagation()}
              />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-6 py-3 rounded-lg">
                <h3 className="font-bold text-lg">
                  {galleryImages[selectedImage].title}
                </h3>
                <p className="text-sm text-white/80">
                  {galleryImages[selectedImage].category}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

