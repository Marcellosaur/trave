"use client"

import Image from "next/image"
import Link from "next/link"
import { Clock, User } from "lucide-react"
import { cn } from "@/lib/utils"

interface ArticleCardProps {
  slug: string
  title: string
  excerpt: string
  image: string
  category: string
  author: string
  date: string
  readTime: string
  featured?: boolean
}

export function ArticleCard({
  slug,
  title,
  excerpt,
  image,
  category,
  author,
  date,
  readTime,
  featured = false,
}: ArticleCardProps) {
  return (
    <Link
      href={`/blog/${slug}`}
      className={cn(
        "group block overflow-hidden rounded-xl bg-card transition-all duration-300 hover:shadow-lg",
        featured ? "md:flex md:gap-6" : ""
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden",
          featured ? "md:w-1/2 md:flex-shrink-0" : "aspect-[16/10]"
        )}
      >
        <Image
          src={image}
          alt={title}
          fill
          className={cn(
            "object-cover transition-transform duration-500 group-hover:scale-105",
            featured ? "aspect-[16/10] md:aspect-auto md:h-full" : ""
          )}
          sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span className="absolute top-4 left-4 px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-primary text-primary-foreground rounded-full">
          {category}
        </span>
      </div>
      <div className={cn("p-5", featured ? "md:flex md:flex-col md:justify-center md:py-8" : "")}>
        <h3
          className={cn(
            "font-bold text-card-foreground group-hover:text-primary transition-colors line-clamp-2 text-balance",
            featured ? "text-xl md:text-2xl" : "text-lg"
          )}
        >
          {title}
        </h3>
        <p className={cn(
          "mt-2 text-muted-foreground line-clamp-2",
          featured ? "text-base" : "text-sm"
        )}>
          {excerpt}
        </p>
        <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <User className="h-4 w-4" />
            {author}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            {readTime}
          </span>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">{date}</p>
      </div>
    </Link>
  )
}

interface ArticleCardSkeletonProps {
  featured?: boolean
}

export function ArticleCardSkeleton({ featured = false }: ArticleCardSkeletonProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl bg-card animate-pulse",
        featured ? "md:flex md:gap-6" : ""
      )}
    >
      <div
        className={cn(
          "bg-muted",
          featured ? "md:w-1/2 md:flex-shrink-0 aspect-[16/10] md:aspect-auto md:h-64" : "aspect-[16/10]"
        )}
      />
      <div className={cn("p-5", featured ? "md:flex md:flex-col md:justify-center" : "")}>
        <div className="h-6 bg-muted rounded w-3/4" />
        <div className="mt-3 h-4 bg-muted rounded w-full" />
        <div className="mt-2 h-4 bg-muted rounded w-2/3" />
        <div className="mt-4 flex gap-4">
          <div className="h-4 bg-muted rounded w-24" />
          <div className="h-4 bg-muted rounded w-16" />
        </div>
      </div>
    </div>
  )
}
