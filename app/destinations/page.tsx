"use client"

import { useState } from "react"
import Image from "next/image"
import { Search, MapPin, Filter } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { DestinationCard } from "@/components/destination-card"
import { NewsletterSection } from "@/components/newsletter-section"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const regions = [
  { slug: "all", name: "All Regions" },
  { slug: "europe", name: "Europe" },
  { slug: "asia", name: "Asia" },
  { slug: "americas", name: "Americas" },
  { slug: "africa", name: "Africa" },
  { slug: "oceania", name: "Oceania" },
]

const types = [
  { slug: "all", name: "All Types" },
  { slug: "beach", name: "Beach" },
  { slug: "city", name: "City" },
  { slug: "mountain", name: "Mountain" },
  { slug: "island", name: "Island" },
  { slug: "adventure", name: "Adventure" },
  { slug: "cultural", name: "Cultural" },
  { slug: "logistics", name: "Logistics Hub" },
]

const featuredDestination = {
  slug: "maldives",
  name: "Maldives",
  country: "South Asia",
  image: "/images/destination-maldives.jpg",
  description: "Experience paradise on Earth with crystal-clear lagoons, pristine beaches, and world-class luxury resorts. The Maldives offers unparalleled underwater beauty and serene tropical escapes.",
  tags: ["Beach", "Luxury", "Diving"],
}

const allDestinations = [
  {
    slug: "maldives",
    name: "Maldives",
    country: "South Asia",
    image: "/images/destination-maldives.jpg",
    description: "Crystal-clear waters, overwater villas, and world-class diving in paradise.",
    tags: ["Beach", "Luxury"],
    region: "asia",
  },
  {
    slug: "santorini",
    name: "Santorini",
    country: "Greece",
    image: "/images/destination-santorini.jpg",
    description: "Iconic blue domes, stunning sunsets, and rich Mediterranean culture.",
    tags: ["Island", "Romantic"],
    region: "europe",
  },
  {
    slug: "tokyo",
    name: "Tokyo",
    country: "Japan",
    image: "/images/destination-tokyo.jpg",
    description: "Where ancient traditions meet cutting-edge technology and cuisine.",
    tags: ["City", "Culture"],
    region: "asia",
  },
  {
    slug: "singapore-port",
    name: "Singapore",
    country: "Singapore",
    image: "/images/logistics-cargo.jpg",
    description: "One of the world's busiest ports and a hub for global trade and logistics.",
    tags: ["Logistics Hub", "City"],
    region: "asia",
  },
  {
    slug: "mediterranean-coast",
    name: "Amalfi Coast",
    country: "Italy",
    image: "/images/sea-travel.jpg",
    description: "Dramatic cliffs, pastel villages, and azure Mediterranean waters.",
    tags: ["Beach", "Romantic"],
    region: "europe",
  },
  {
    slug: "swiss-alps",
    name: "Swiss Alps",
    country: "Switzerland",
    image: "/images/land-travel.jpg",
    description: "Majestic peaks, pristine valleys, and world-class ski resorts.",
    tags: ["Mountain", "Adventure"],
    region: "europe",
  },
  {
    slug: "aviation-hub-dubai",
    name: "Dubai",
    country: "UAE",
    image: "/images/air-travel.jpg",
    description: "A global aviation hub connecting East and West with luxury and innovation.",
    tags: ["City", "Logistics Hub"],
    region: "asia",
  },
  {
    slug: "caribbean-paradise",
    name: "Caribbean Islands",
    country: "Various",
    image: "/images/hero-travel.jpg",
    description: "Turquoise waters, white sand beaches, and tropical island adventures.",
    tags: ["Beach", "Island"],
    region: "americas",
  },
]

export default function DestinationsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [selectedType, setSelectedType] = useState("all")

  const filteredDestinations = allDestinations.filter((dest) => {
    const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dest.country.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRegion = selectedRegion === "all" || dest.region === selectedRegion
    const matchesType = selectedType === "all" || 
                       dest.tags.some(tag => tag.toLowerCase().replace(" ", "-") === selectedType)
    return matchesSearch && matchesRegion && matchesType
  })

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-end">
        <Image
          src={featuredDestination.image}
          alt={featuredDestination.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 w-full">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground rounded-full text-sm font-medium mb-4">
              Featured Destination
            </span>
            <div className="flex items-center gap-2 text-white/80 mb-3">
              <MapPin className="h-4 w-4" />
              <span>{featuredDestination.country}</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
              {featuredDestination.name}
            </h1>
            <p className="mt-4 text-lg text-white/80 leading-relaxed">
              {featuredDestination.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {featuredDestination.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="sticky top-16 lg:top-20 z-40 bg-background border-b border-border py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search destinations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-12 pl-12 bg-secondary border-0"
              />
            </div>

            {/* Region Filter */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0">
              <Filter className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              {regions.map((region) => (
                <button
                  key={region.slug}
                  onClick={() => setSelectedRegion(region.slug)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                    selectedRegion === region.slug
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  {region.name}
                </button>
              ))}
            </div>
          </div>

          {/* Type Filter */}
          <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-2">
            <span className="text-sm text-muted-foreground flex-shrink-0">Type:</span>
            {types.map((type) => (
              <button
                key={type.slug}
                onClick={() => setSelectedType(type.slug)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-sm transition-colors",
                  selectedType === type.slug
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                {type.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filteredDestinations.length}</span> destinations
            </p>
          </div>

          {filteredDestinations.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredDestinations.map((destination) => (
                <DestinationCard
                  key={destination.slug}
                  slug={destination.slug}
                  name={destination.name}
                  country={destination.country}
                  image={destination.image}
                  description={destination.description}
                  tags={destination.tags}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-xl text-muted-foreground">No destinations found</p>
              <p className="mt-2 text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </section>

      {/* Map Preview Section */}
      <section className="py-16 bg-muted">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground">Explore the World</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              From tropical beaches to bustling cities, from logistics hubs to remote adventures. Find your next destination.
            </p>
          </div>
          
          {/* Placeholder for interactive map */}
          <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden bg-secondary">
            <Image
              src="/images/hero-travel.jpg"
              alt="World map"
              fill
              className="object-cover opacity-30"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                <p className="text-xl font-semibold text-foreground">Interactive Map Coming Soon</p>
                <p className="mt-2 text-muted-foreground">Explore destinations visually</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <NewsletterSection />
      <Footer />
    </main>
  )
}
