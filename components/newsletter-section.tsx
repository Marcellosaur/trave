"use client"

import { useState } from "react"
import { Send, CheckCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setStatus("loading")
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    setStatus("success")
    setEmail("")
    
    // Reset after 3 seconds
    setTimeout(() => setStatus("idle"), 3000)
  }

  return (
    <section className="relative overflow-hidden bg-primary py-20 lg:py-28">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg
          className="h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="grid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 10 0 L 0 0 0 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold bg-primary-foreground/10 text-primary-foreground rounded-full">
            Newsletter
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl text-balance">
            Your journey starts here
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80 text-pretty">
            Join over 50,000 travel enthusiasts who receive our weekly digest of destination guides, industry insights, and exclusive deals.
          </p>

          <form onSubmit={handleSubmit} className="mt-10">
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <div className="relative flex-1">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-14 bg-primary-foreground text-foreground placeholder:text-muted-foreground border-0 rounded-xl px-5"
                  required
                  disabled={status === "loading" || status === "success"}
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="h-14 px-8 bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl font-semibold"
                disabled={status === "loading" || status === "success"}
              >
                {status === "loading" ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : status === "success" ? (
                  <>
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Subscribed!
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5 mr-2" />
                    Subscribe
                  </>
                )}
              </Button>
            </div>
            <p className="mt-4 text-sm text-primary-foreground/60">
              No spam, unsubscribe anytime. Read our{" "}
              <a href="/privacy" className="underline hover:text-primary-foreground">
                Privacy Policy
              </a>
            </p>
          </form>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-primary-foreground/60">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-primary-foreground/20 border-2 border-primary flex items-center justify-center text-xs font-bold text-primary-foreground"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <span className="text-sm">50k+ subscribers</span>
            </div>
            <div className="text-sm">Weekly editions</div>
            <div className="text-sm">Industry insights</div>
          </div>
        </div>
      </div>
    </section>
  )
}
