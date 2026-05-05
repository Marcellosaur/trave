"use client"

import { useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight, Play, Camera, Video, ZoomIn } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { NewsletterSection } from "@/components/newsletter-section"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type MediaItem = {
  id: string
  type: "image" | "video"
  src: string
  thumbnail: string
  title: string
  location: string
  photographer: string
  category: string
}

const categories = [
  { slug: "all", name: "All Media" },
  { slug: "air", name: "Aviation" },
  { slug: "sea", name: "Maritime" },
  { slug: "land", name: "Land Travel" },
  { slug: "destinations", name: "Destinations" },
]

const galleryItems: MediaItem[] = [
  {
    id: "1",
    type: "image",
    src: "/images/hero-travel.jpg",
    thumbnail: "/images/hero-travel.jpg",
    title: "Luxury Cruise in Paradise",
    location: "Caribbean Sea",
    photographer: "James Chen",
    category: "sea",
  },
  {
    id: "2",
    type: "image",
    src: "/images/air-travel.jpg",
    thumbnail: "/images/air-travel.jpg",
    title: "Above the Clouds",
    location: "International Airspace",
    photographer: "Sarah Mitchell",
    category: "air",
  },
  {
    id: "3",
    type: "image",
    src: "/images/sea-travel.jpg",
    thumbnail: "/images/sea-travel.jpg",
    title: "Mediterranean Dreams",
    location: "Amalfi Coast, Italy",
    photographer: "Emma Williams",
    category: "sea",
  },
  {
    id: "4",
    type: "image",
    src: "/images/land-travel.jpg",
    thumbnail: "/images/land-travel.jpg",
    title: "Alpine Adventure",
    location: "Swiss Alps",
    photographer: "Michael Torres",
    category: "land",
  },
  {
    id: "5",
    type: "image",
    src: "/images/destination-maldives.jpg",
    thumbnail: "/images/destination-maldives.jpg",
    title: "Overwater Paradise",
    location: "Maldives",
    photographer: "Lisa Anderson",
    category: "destinations",
  },
  {
    id: "6",
    type: "image",
    src: "/images/destination-santorini.jpg",
    thumbnail: "/images/destination-santorini.jpg",
    title: "Santorini Sunset",
    location: "Santorini, Greece",
    photographer: "David Park",
    category: "destinations",
  },
  {
    id: "7",
    type: "image",
    src: "/images/destination-tokyo.jpg",
    thumbnail: "/images/destination-tokyo.jpg",
    title: "Tokyo Twilight",
    location: "Tokyo, Japan",
    photographer: "Kevin Zhao",
    category: "destinations",
  },
  {
    id: "8",
    type: "video",
    src: "/images/logistics-cargo.jpg",
    thumbnail: "/images/logistics-cargo.jpg",
    title: "Global Trade in Motion",
    location: "Singapore Port",
    photographer: "Travel Team",
    category: "sea",
  },
  {
    id: "9",
    type: "image",
    src: "/images/hero-travel.jpg",
    thumbnail: "/images/hero-travel.jpg",
    title: "Island Hopping",
    location: "Thailand",
    photographer: "Sarah Mitchell",
    category: "sea",
  },
  {
    id: "10",
    type: "image",
    src: "/images/air-travel.jpg",
    thumbnail: "/images/air-travel.jpg",
    title: "First Class Experience",
    location: "Emirates A380",
    photographer: "James Chen",
    category: "air",
  },
  {
    id: "11",
    type: "image",
    src: "/images/land-travel.jpg",
    thumbnail: "/images/land-travel.jpg",
    title: "Desert Highway",
    location: "Utah, USA",
    photographer: "Emma Williams",
    category: "land",
  },
  {
    id: "12",
    type: "image",
    src: "/images/destination-maldives.jpg",
    thumbnail: "/images/destination-maldives.jpg",
    title: "Underwater Paradise",
    location: "Great Barrier Reef",
    photographer: "Michael Torres",
    category: "destinations",
  },
]

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const filteredItems = galleryItems.filter(
    (item) => selectedCategory === "all" || item.category === selectedCategory
  )

  const openLightbox = (index: number) => {
    setCurrentIndex(index)
    setLightboxOpen(true)
    document.body.style.overflow = "hidden"
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    document.body.style.overflow = "auto"
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1))
  }

  const currentItem = filteredItems[currentIndex]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 lg:pt-32 pb-12 bg-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-background sm:text-5xl lg:text-6xl">
              Photo & Video Gallery
            </h1>
            <p className="mt-4 text-lg text-background/70 max-w-2xl mx-auto">
              Stunning visuals from around the world, capturing the beauty and excitement of travel across air, sea, and land.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-background">2,500+</div>
              <div className="text-background/60 text-sm mt-1">Photos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-background">150+</div>
              <div className="text-background/60 text-sm mt-1">Videos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-background">80+</div>
              <div className="text-background/60 text-sm mt-1">Destinations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-background">25+</div>
              <div className="text-background/60 text-sm mt-1">Photographers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-16 lg:top-20 z-40 bg-background border-b border-border py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 -mb-2">
              {categories.map((category) => (
                <button
                  key={category.slug}
                  onClick={() => setSelectedCategory(category.slug)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                    selectedCategory === category.slug
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {category.name}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-4 text-muted-foreground text-sm">
              <span className="flex items-center gap-1.5">
                <Camera className="h-4 w-4" />
                {filteredItems.filter((i) => i.type === "image").length} Photos
              </span>
              <span className="flex items-center gap-1.5">
                <Video className="h-4 w-4" />
                {filteredItems.filter((i) => i.type === "video").length} Videos
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className="break-inside-avoid group cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <div className="relative overflow-hidden rounded-xl bg-muted">
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    width={500}
                    height={index % 3 === 0 ? 400 : index % 3 === 1 ? 300 : 350}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Media Type Indicator */}
                  {item.type === "video" && (
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Play className="h-5 w-5 text-white fill-white" />
                    </div>
                  )}

                  {/* Hover Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <h3 className="text-white font-semibold">{item.title}</h3>
                    <p className="text-white/70 text-sm">{item.location}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-white/60 text-xs">by {item.photographer}</span>
                      <ZoomIn className="h-4 w-4 text-white/60" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="mt-12 text-center">
            <Button variant="outline" size="lg" className="px-8">
              Load More
            </Button>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && currentItem && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10"
          >
            <X className="h-8 w-8" />
            <span className="sr-only">Close</span>
          </button>

          {/* Navigation */}
          <button
            onClick={goToPrevious}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors z-10"
          >
            <ChevronLeft className="h-12 w-12" />
            <span className="sr-only">Previous</span>
          </button>
          <button
            onClick={goToNext}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors z-10"
          >
            <ChevronRight className="h-12 w-12" />
            <span className="sr-only">Next</span>
          </button>

          {/* Image */}
          <div className="relative w-full h-full flex items-center justify-center p-20">
            <Image
              src={currentItem.src}
              alt={currentItem.title}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>

          {/* Info */}
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-white">{currentItem.title}</h3>
              <p className="text-white/70 mt-1">{currentItem.location}</p>
              <div className="mt-3 flex items-center gap-4 text-white/60 text-sm">
                <span>Photo by {currentItem.photographer}</span>
                <span>•</span>
                <span>{currentIndex + 1} of {filteredItems.length}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <NewsletterSection />
      <Footer />
    </main>
  )
}
