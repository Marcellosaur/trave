"use client"

import { useState } from "react"
import { Search, Filter, X } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ArticleCard } from "@/components/article-card"
import { NewsletterSection } from "@/components/newsletter-section"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const categories = [
  { slug: "all", name: "All" },
  { slug: "air", name: "Air Travel" },
  { slug: "sea", name: "Sea Travel" },
  { slug: "land", name: "Land Travel" },
  { slug: "logistics", name: "Logistics" },
  { slug: "destinations", name: "Destinations" },
]

const tags = [
  "Airlines", "Cruises", "Road Trips", "Cargo", "Sustainable Travel",
  "Luxury", "Budget", "Adventure", "Business", "Industry News"
]

const allArticles = [
  {
    slug: "future-of-sustainable-aviation",
    title: "The Future of Sustainable Aviation: How Airlines Are Going Green",
    excerpt: "From sustainable aviation fuel to electric aircraft, the industry is transforming to meet climate goals.",
    image: "/images/air-travel.jpg",
    category: "Air Travel",
    author: "Sarah Mitchell",
    date: "May 3, 2026",
    readTime: "8 min read",
  },
  {
    slug: "mediterranean-cruise-guide-2026",
    title: "Your Ultimate Guide to Mediterranean Cruises in 2026",
    excerpt: "Discover the best cruise lines, itineraries, and hidden gems along the Mediterranean coast.",
    image: "/images/sea-travel.jpg",
    category: "Sea Travel",
    author: "James Chen",
    date: "May 2, 2026",
    readTime: "6 min read",
  },
  {
    slug: "electric-road-trip-europe",
    title: "Electric Road Trip: Driving Across Europe in an EV",
    excerpt: "Everything you need to know about planning an eco-friendly road trip through the continent.",
    image: "/images/land-travel.jpg",
    category: "Land Travel",
    author: "Emma Williams",
    date: "May 1, 2026",
    readTime: "7 min read",
  },
  {
    slug: "global-shipping-trends",
    title: "Global Shipping: Navigating Supply Chain Challenges",
    excerpt: "An in-depth look at how the logistics industry is adapting to modern challenges.",
    image: "/images/logistics-cargo.jpg",
    category: "Logistics",
    author: "Michael Torres",
    date: "April 30, 2026",
    readTime: "5 min read",
  },
  {
    slug: "best-business-class-2026",
    title: "The Best Business Class Cabins of 2026",
    excerpt: "We tested 20 airlines to find the ultimate premium flying experience.",
    image: "/images/air-travel.jpg",
    category: "Air Travel",
    author: "Travel Editors",
    date: "April 28, 2026",
    readTime: "12 min read",
  },
  {
    slug: "hidden-caribbean-islands",
    title: "10 Hidden Caribbean Islands You Need to Visit",
    excerpt: "Escape the crowds and discover these lesser-known tropical paradises.",
    image: "/images/destination-maldives.jpg",
    category: "Destinations",
    author: "Travel Editors",
    date: "April 25, 2026",
    readTime: "9 min read",
  },
  {
    slug: "luxury-train-journeys",
    title: "The World's Most Luxurious Train Journeys",
    excerpt: "From the Orient Express to the Rocky Mountaineer, these trains redefine travel.",
    image: "/images/land-travel.jpg",
    category: "Land Travel",
    author: "David Park",
    date: "April 22, 2026",
    readTime: "8 min read",
  },
  {
    slug: "cruise-ship-innovations",
    title: "Inside the Next Generation of Cruise Ships",
    excerpt: "Revolutionary designs, sustainability features, and amenities coming to cruise lines.",
    image: "/images/sea-travel.jpg",
    category: "Sea Travel",
    author: "Lisa Anderson",
    date: "April 20, 2026",
    readTime: "6 min read",
  },
  {
    slug: "airport-expansion-asia",
    title: "Asia's Mega Airport Projects: A Look at 2026's Biggest Builds",
    excerpt: "From Singapore to Beijing, these airports are reshaping aviation infrastructure.",
    image: "/images/air-travel.jpg",
    category: "Air Travel",
    author: "Kevin Zhao",
    date: "April 18, 2026",
    readTime: "7 min read",
  },
]

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(false)

  const filteredArticles = allArticles.filter((article) => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || 
                           article.category.toLowerCase().replace(" ", "-").includes(selectedCategory)
    return matchesSearch && matchesCategory
  })

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCategory("all")
    setSelectedTags([])
  }

  const hasActiveFilters = searchQuery || selectedCategory !== "all" || selectedTags.length > 0

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 lg:pt-32 pb-12 bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-primary-foreground sm:text-5xl lg:text-6xl">
              News & Stories
            </h1>
            <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              The latest in travel, aviation, maritime, and logistics from our expert editorial team.
            </p>
          </div>

          {/* Search Bar */}
          <div className="mt-10 max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-14 pl-12 pr-4 bg-background text-foreground border-0 rounded-xl text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-16 lg:top-20 z-40 bg-background border-b border-border py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 -mb-2 scrollbar-hide">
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

            {/* Filter Button */}
            <div className="flex items-center gap-2">
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="text-muted-foreground"
                >
                  <X className="h-4 w-4 mr-1" />
                  Clear
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className={cn(showFilters && "bg-secondary")}
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-border animate-in slide-in-from-top-2">
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-3">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-sm transition-colors",
                        selectedTags.includes(tag)
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      )}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Results Count */}
          <div className="mb-8 flex items-center justify-between">
            <p className="text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filteredArticles.length}</span> articles
            </p>
            <select className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg text-sm border-0">
              <option>Most Recent</option>
              <option>Most Popular</option>
              <option>Oldest First</option>
            </select>
          </div>

          {/* Grid */}
          {filteredArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <ArticleCard key={article.slug} {...article} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-xl text-muted-foreground">No articles found</p>
              <p className="mt-2 text-muted-foreground">Try adjusting your search or filters</p>
              <Button className="mt-6" onClick={clearFilters}>
                Clear all filters
              </Button>
            </div>
          )}

          {/* Load More */}
          {filteredArticles.length > 0 && (
            <div className="mt-12 text-center">
              <Button variant="outline" size="lg" className="px-8">
                Load More Articles
              </Button>
            </div>
          )}
        </div>
      </section>

      <NewsletterSection />
      <Footer />
    </main>
  )
}
