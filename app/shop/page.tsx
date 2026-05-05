"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ShoppingCart, Heart, Star, Filter, Search, Package, Truck, Shield, ArrowRight } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { NewsletterSection } from "@/components/newsletter-section"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type Product = {
  id: string
  slug: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  category: string
  rating: number
  reviews: number
  badge?: string
  inStock: boolean
}

const categories = [
  { slug: "all", name: "All Products" },
  { slug: "books", name: "Travel Books" },
  { slug: "gear", name: "Travel Gear" },
  { slug: "guides", name: "Digital Guides" },
  { slug: "prints", name: "Photo Prints" },
  { slug: "merchandise", name: "Merchandise" },
]

const products: Product[] = [
  {
    id: "1",
    slug: "ultimate-travel-handbook",
    name: "The Ultimate Travel Handbook 2026",
    description: "Your comprehensive guide to traveling the world, featuring insider tips and destination guides.",
    price: 34.99,
    originalPrice: 49.99,
    image: "/images/destination-santorini.jpg",
    category: "books",
    rating: 4.8,
    reviews: 256,
    badge: "Bestseller",
    inStock: true,
  },
  {
    id: "2",
    slug: "premium-travel-backpack",
    name: "Voyager Premium Travel Backpack",
    description: "Durable, spacious, and TSA-approved carry-on backpack for the modern traveler.",
    price: 149.99,
    image: "/images/land-travel.jpg",
    category: "gear",
    rating: 4.9,
    reviews: 189,
    badge: "New",
    inStock: true,
  },
  {
    id: "3",
    slug: "maldives-digital-guide",
    name: "Maldives Complete Digital Guide",
    description: "Everything you need for your Maldives trip - resorts, activities, and local secrets.",
    price: 14.99,
    image: "/images/destination-maldives.jpg",
    category: "guides",
    rating: 4.7,
    reviews: 342,
    inStock: true,
  },
  {
    id: "4",
    slug: "santorini-sunset-print",
    name: "Santorini Sunset - Limited Print",
    description: "Museum-quality print of the iconic Santorini sunset, signed by the photographer.",
    price: 89.99,
    image: "/images/destination-santorini.jpg",
    category: "prints",
    rating: 5.0,
    reviews: 67,
    badge: "Limited",
    inStock: true,
  },
  {
    id: "5",
    slug: "voyager-classic-tshirt",
    name: "Voyager Classic Logo T-Shirt",
    description: "Premium cotton t-shirt with the iconic Voyager logo. Available in multiple colors.",
    price: 29.99,
    image: "/images/hero-travel.jpg",
    category: "merchandise",
    rating: 4.6,
    reviews: 423,
    inStock: true,
  },
  {
    id: "6",
    slug: "aviation-photography-book",
    name: "Wings Above: Aviation Photography",
    description: "Stunning collection of aviation photography from around the world.",
    price: 59.99,
    originalPrice: 79.99,
    image: "/images/air-travel.jpg",
    category: "books",
    rating: 4.9,
    reviews: 156,
    badge: "Sale",
    inStock: true,
  },
  {
    id: "7",
    slug: "travel-journal-set",
    name: "Premium Travel Journal Set",
    description: "Leather-bound journal with pen, perfect for documenting your adventures.",
    price: 44.99,
    image: "/images/sea-travel.jpg",
    category: "gear",
    rating: 4.7,
    reviews: 211,
    inStock: true,
  },
  {
    id: "8",
    slug: "tokyo-city-guide",
    name: "Tokyo Digital City Guide",
    description: "Navigate Tokyo like a local with our comprehensive digital guide.",
    price: 9.99,
    image: "/images/destination-tokyo.jpg",
    category: "guides",
    rating: 4.8,
    reviews: 567,
    badge: "Popular",
    inStock: true,
  },
]

function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/shop/${product.slug}`} className="group block">
      <div className="bg-card rounded-xl overflow-hidden border border-border hover:shadow-lg transition-shadow">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
          {product.badge && (
            <span className={cn(
              "absolute top-3 left-3 px-3 py-1 text-xs font-semibold rounded-full",
              product.badge === "Bestseller" && "bg-accent text-accent-foreground",
              product.badge === "New" && "bg-primary text-primary-foreground",
              product.badge === "Sale" && "bg-destructive text-destructive-foreground",
              product.badge === "Limited" && "bg-foreground text-background",
              product.badge === "Popular" && "bg-chart-2 text-white"
            )}>
              {product.badge}
            </span>
          )}
          <button className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white">
            <Heart className="h-4 w-4 text-foreground" />
            <span className="sr-only">Add to wishlist</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
            {product.description}
          </p>
          
          {/* Rating */}
          <div className="mt-3 flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span className="text-sm font-medium">{product.rating}</span>
            </div>
            <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
          </div>

          {/* Price */}
          <div className="mt-3 flex items-center gap-2">
            <span className="text-lg font-bold text-foreground">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          {/* Add to Cart */}
          <Button className="w-full mt-4" size="sm">
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </div>
    </Link>
  )
}

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 lg:pt-32 pb-12 bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-primary-foreground sm:text-5xl lg:text-6xl">
              Voyager Shop
            </h1>
            <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Travel essentials, guides, and exclusive merchandise for the modern explorer.
            </p>
          </div>

          {/* Search */}
          <div className="mt-10 max-w-xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-14 pl-12 bg-background border-0 rounded-xl"
              />
            </div>
          </div>

          {/* Trust Badges */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-8 text-primary-foreground/70">
            <div className="flex items-center gap-2">
              <Truck className="h-5 w-5" />
              <span className="text-sm">Free shipping over $50</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              <span className="text-sm">Secure checkout</span>
            </div>
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              <span className="text-sm">Easy returns</span>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-16 lg:top-20 z-40 bg-background border-b border-border py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <p className="text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filteredProducts.length}</span> products
            </p>
            <select className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg text-sm border-0">
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
              <option>Best Selling</option>
            </select>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-xl text-muted-foreground">No products found</p>
              <p className="mt-2 text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Collection Banner */}
      <section className="py-16 bg-muted">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-foreground text-background">
            <div className="absolute inset-0 opacity-20">
              <Image
                src="/images/hero-travel.jpg"
                alt="Featured collection"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative z-10 p-8 lg:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <span className="text-background/70 text-sm font-medium uppercase tracking-wider">
                  New Collection
                </span>
                <h2 className="mt-2 text-3xl lg:text-4xl font-bold">Summer Travel Essentials</h2>
                <p className="mt-4 text-background/80 max-w-lg">
                  Get ready for your summer adventures with our curated collection of must-have travel gear and guides.
                </p>
              </div>
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 w-fit">
                Shop Collection
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <NewsletterSection />
      <Footer />
    </main>
  )
}
