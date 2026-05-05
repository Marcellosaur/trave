"use client"

import Image from "next/image"
import Link from "next/link"
import { MapPin, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface DestinationCardProps {
  slug: string
  name: string
  country: string
  image: string
  description: string
  tags?: string[]
  className?: string
}

export function DestinationCard({
  slug,
  name,
  country,
  image,
  description,
  tags = [],
  className,
}: DestinationCardProps) {
  return (
    <Link
      href={`/destinations/${slug}`}
      className={cn(
        "group relative block overflow-hidden rounded-2xl aspect-[4/5] bg-card",
        className
      )}
    >
      <Image
        src={image}
        alt={name}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      
      {/* Tags */}
      {tags.length > 0 && (
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-medium bg-white/20 backdrop-blur-sm text-white rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="flex items-center gap-2 text-white/80 mb-2">
          <MapPin className="h-4 w-4" />
          <span className="text-sm font-medium">{country}</span>
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">{name}</h3>
        <p className="text-white/70 text-sm line-clamp-2 mb-4">{description}</p>
        <div className="flex items-center gap-2 text-white font-medium opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <span>Explore</span>
          <ArrowRight className="h-4 w-4" />
        </div>
      </div>
    </Link>
  )
}

export function DestinationCardSkeleton() {
  return (
    <div className="rounded-2xl aspect-[4/5] bg-muted animate-pulse">
      <div className="h-full flex flex-col justify-end p-6">
        <div className="h-4 bg-muted-foreground/20 rounded w-24 mb-3" />
        <div className="h-7 bg-muted-foreground/20 rounded w-3/4 mb-2" />
        <div className="h-4 bg-muted-foreground/20 rounded w-full" />
      </div>
    </div>
  )
}
