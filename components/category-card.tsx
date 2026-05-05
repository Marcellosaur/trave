"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Plane, Ship, Car, Package } from "lucide-react"
import { cn } from "@/lib/utils"

const categoryIcons = {
  air: Plane,
  sea: Ship,
  land: Car,
  logistics: Package,
}

interface CategoryCardProps {
  slug: string
  name: string
  description: string
  image: string
  articleCount: number
  className?: string
}

export function CategoryCard({
  slug,
  name,
  description,
  image,
  articleCount,
  className,
}: CategoryCardProps) {
  const Icon = categoryIcons[slug as keyof typeof categoryIcons] || Plane

  return (
    <Link
      href={`/blog?category=${slug}`}
      className={cn(
        "group relative block overflow-hidden rounded-2xl aspect-[16/9] bg-card",
        className
      )}
    >
      <Image
        src={image}
        alt={name}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      
      {/* Icon */}
      <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
        <Icon className="h-6 w-6 text-white" />
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <span className="text-white/70 text-sm">{articleCount} Articles</span>
        <h3 className="text-xl font-bold text-white mt-1">{name}</h3>
        <p className="text-white/70 text-sm mt-2 line-clamp-2">{description}</p>
        <div className="flex items-center gap-2 text-white font-medium mt-4 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <span>Browse Articles</span>
          <ArrowRight className="h-4 w-4" />
        </div>
      </div>
    </Link>
  )
}
