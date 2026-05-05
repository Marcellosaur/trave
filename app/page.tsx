"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Play, TrendingUp, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ArticleCard } from "@/components/article-card"
import { DestinationCard } from "@/components/destination-card"
import { CategoryCard } from "@/components/category-card"
import { NewsletterSection } from "@/components/newsletter-section"

// Sample data - would come from CMS
const featuredArticle = {
  slug: "future-of-sustainable-aviation",
  title: "The Future of Sustainable Aviation: How Airlines Are Going Green",
  excerpt: "From sustainable aviation fuel to electric aircraft, the industry is transforming to meet climate goals. We explore the innovations reshaping air travel for the next generation.",
  image: "/images/air-travel.jpg",
  category: "Air Travel",
  author: "Sarah Mitchell",
  date: "May 3, 2026",
  readTime: "8 min read",
}

const trendingArticles = [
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
]

const categories = [
  {
    slug: "air",
    name: "Air Travel",
    description: "Aviation news, airline reviews, and flying tips",
    image: "/images/air-travel.jpg",
    articleCount: 156,
  },
  {
    slug: "sea",
    name: "Sea Travel",
    description: "Cruises, yachts, ferries, and maritime adventures",
    image: "/images/sea-travel.jpg",
    articleCount: 89,
  },
  {
    slug: "land",
    name: "Land Travel",
    description: "Road trips, trains, and overland journeys",
    image: "/images/land-travel.jpg",
    articleCount: 124,
  },
  {
    slug: "logistics",
    name: "Logistics",
    description: "Cargo, shipping, and supply chain insights",
    image: "/images/logistics-cargo.jpg",
    articleCount: 67,
  },
]

const destinations = [
  {
    slug: "maldives",
    name: "Maldives",
    country: "South Asia",
    image: "/images/destination-maldives.jpg",
    description: "Crystal-clear waters, overwater villas, and world-class diving in paradise.",
    tags: ["Beach", "Luxury"],
  },
  {
    slug: "santorini",
    name: "Santorini",
    country: "Greece",
    image: "/images/destination-santorini.jpg",
    description: "Iconic blue domes, stunning sunsets, and rich Mediterranean culture.",
    tags: ["Island", "Romantic"],
  },
  {
    slug: "tokyo",
    name: "Tokyo",
    country: "Japan",
    image: "/images/destination-tokyo.jpg",
    description: "Where ancient traditions meet cutting-edge technology and cuisine.",
    tags: ["City", "Culture"],
  },
]

const editorsPicks = [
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
]

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center">
        <Image
          src="/images/hero-travel.jpg"
          alt="Luxury cruise ship in tropical waters"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-6">
              <TrendingUp className="h-4 w-4" />
              Featured Story
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight text-balance">
              {featuredArticle.title}
            </h1>
            <p className="mt-6 text-lg text-white/80 leading-relaxed max-w-xl text-pretty">
              {featuredArticle.excerpt}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-8">
                Read Article
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white">
                <Play className="mr-2 h-5 w-5" />
                Watch Video
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-4 text-white/70 text-sm">
              <span>By {featuredArticle.author}</span>
              <span>•</span>
              <span>{featuredArticle.date}</span>
              <span>•</span>
              <span>{featuredArticle.readTime}</span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60">
          <span className="text-xs uppercase tracking-wider">Scroll to explore</span>
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
            <div className="w-1.5 h-3 rounded-full bg-white/60 animate-bounce" />
          </div>
        </div>
      </section>

      {/* Trending Articles Marquee */}
      <section className="bg-foreground text-background py-4 overflow-hidden">
        <div className="flex items-center animate-marquee whitespace-nowrap">
          {[...trendingArticles, ...trendingArticles].map((article, i) => (
            <Link
              key={`${article.slug}-${i}`}
              href={`/blog/${article.slug}`}
              className="flex items-center gap-3 px-8 hover:text-accent transition-colors"
            >
              <span className="text-accent font-bold">TRENDING</span>
              <span className="font-medium">{article.title}</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                Explore
              </span>
              <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
                Travel Categories
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-primary font-medium flex items-center gap-2 hover:gap-3 transition-all"
            >
              View all articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.slug} {...category} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles Section */}
      <section className="py-16 lg:py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                Latest
              </span>
              <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
                Recent Stories
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-primary font-medium flex items-center gap-2 hover:gap-3 transition-all"
            >
              View all articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trendingArticles.map((article) => (
              <ArticleCard key={article.slug} {...article} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                Destinations
              </span>
              <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
                Where to Next?
              </h2>
            </div>
            <Link
              href="/destinations"
              className="text-primary font-medium flex items-center gap-2 hover:gap-3 transition-all"
            >
              Explore all destinations
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((destination) => (
              <DestinationCard key={destination.slug} {...destination} />
            ))}
          </div>
        </div>
      </section>

      {/* Editor's Picks Section */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Curated Content
            </span>
            <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
              Editor&apos;s Picks
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Hand-selected stories by our editorial team, featuring the best of travel journalism.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {editorsPicks.map((article) => (
              <ArticleCard key={article.slug} {...article} featured />
            ))}
          </div>
        </div>
      </section>

      {/* Ad Section */}
      <section className="py-12 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-primary/80 p-8 lg:p-12">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-xl">
                <span className="text-primary-foreground/70 text-sm font-medium uppercase tracking-wider">
                  Sponsored
                </span>
                <h3 className="mt-2 text-2xl lg:text-3xl font-bold text-primary-foreground">
                  Fly Premium with Global Airways
                </h3>
                <p className="mt-4 text-primary-foreground/80">
                  Experience world-class service with up to 30% off business class fares. Book by May 31st.
                </p>
              </div>
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-8 w-fit">
                Learn More
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-1/4 w-32 h-32 bg-white/5 rounded-full translate-y-1/2" />
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <NewsletterSection />

      <Footer />

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </main>
  )
}
