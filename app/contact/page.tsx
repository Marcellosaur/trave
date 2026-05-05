"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, Loader2, MessageSquare, Building, Newspaper, HelpCircle } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { NewsletterSection } from "@/components/newsletter-section"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@voyager.com",
    description: "We typically respond within 24 hours",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 123-4567",
    description: "Mon-Fri, 9am-6pm EST",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "123 Travel Street, New York, NY 10001",
    description: "Visit our headquarters",
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Monday - Friday, 9am - 6pm EST",
    description: "Weekend support via email",
  },
]

const inquiryTypes = [
  {
    id: "general",
    icon: MessageSquare,
    label: "General Inquiry",
    description: "Questions, feedback, or suggestions",
  },
  {
    id: "press",
    icon: Newspaper,
    label: "Press & Media",
    description: "Media inquiries and interview requests",
  },
  {
    id: "advertising",
    icon: Building,
    label: "Advertising",
    description: "Partnership and advertising opportunities",
  },
  {
    id: "support",
    icon: HelpCircle,
    label: "Support",
    description: "Technical issues or account help",
  },
]

export default function ContactPage() {
  const [selectedType, setSelectedType] = useState("general")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setStatus("success")
    setFormData({ name: "", email: "", subject: "", message: "" })
    
    // Reset after 3 seconds
    setTimeout(() => setStatus("idle"), 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 lg:pt-32 pb-16 lg:pb-24">
        <div className="absolute inset-0 bg-primary" />
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/images/destination-tokyo.jpg"
            alt="Contact us"
            fill
            className="object-cover"
          />
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-primary-foreground sm:text-5xl lg:text-6xl">
            Get in Touch
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Have a question, feedback, or just want to say hello? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-background -mt-10 relative z-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info) => (
              <div key={info.label} className="bg-card rounded-xl p-6 shadow-sm border border-border">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <info.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-card-foreground">{info.label}</h3>
                <p className="mt-1 text-foreground font-medium">{info.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Form */}
            <div>
              <h2 className="text-2xl font-bold text-foreground">Send us a message</h2>
              <p className="mt-2 text-muted-foreground">
                Fill out the form below and we&apos;ll get back to you as soon as possible.
              </p>

              {/* Inquiry Type Selection */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                {inquiryTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={cn(
                      "p-4 rounded-xl border text-left transition-all",
                      selectedType === type.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <type.icon className={cn(
                      "h-5 w-5 mb-2",
                      selectedType === type.id ? "text-primary" : "text-muted-foreground"
                    )} />
                    <h3 className="font-medium text-sm text-foreground">{type.label}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{type.description}</p>
                  </button>
                ))}
              </div>

              {/* Form Fields */}
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Your Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="h-12"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email Address
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="h-12"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="How can we help?"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="h-12"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us more about your inquiry..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full sm:w-auto px-8"
                  disabled={status === "loading" || status === "success"}
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : status === "success" ? (
                    <>
                      <CheckCircle className="h-5 w-5 mr-2" />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </div>

            {/* Map & Additional Info */}
            <div>
              {/* Map Placeholder */}
              <div className="relative h-[300px] rounded-xl overflow-hidden bg-muted mb-8">
                <Image
                  src="/images/destination-tokyo.jpg"
                  alt="Office location"
                  fill
                  className="object-cover opacity-50"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 text-primary mx-auto mb-2" />
                    <p className="font-semibold text-foreground">New York City</p>
                    <p className="text-sm text-muted-foreground">Our Global Headquarters</p>
                  </div>
                </div>
              </div>

              {/* FAQ Teaser */}
              <div className="bg-muted rounded-xl p-6">
                <h3 className="text-lg font-semibold text-foreground">Frequently Asked Questions</h3>
                <p className="mt-2 text-muted-foreground text-sm">
                  Find quick answers to common questions about subscriptions, advertising, 
                  contributions, and more.
                </p>
                <Button variant="outline" className="mt-4" asChild>
                  <Link href="/faq">
                    View FAQ
                  </Link>
                </Button>
              </div>

              {/* Social Links */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-foreground">Follow Us</h3>
                <p className="mt-2 text-muted-foreground text-sm">
                  Stay connected with us on social media for the latest updates and travel inspiration.
                </p>
                <div className="mt-4 flex gap-4">
                  {["Twitter", "Facebook", "Instagram", "LinkedIn", "YouTube"].map((social) => (
                    <a
                      key={social}
                      href="#"
                      className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium hover:bg-secondary/80 transition-colors"
                    >
                      {social}
                    </a>
                  ))}
                </div>
              </div>

              {/* Additional Contacts */}
              <div className="mt-8 grid gap-4">
                <div className="bg-card rounded-lg p-4 border border-border">
                  <h4 className="font-medium text-foreground">Press Inquiries</h4>
                  <p className="text-sm text-muted-foreground mt-1">press@voyager.com</p>
                </div>
                <div className="bg-card rounded-lg p-4 border border-border">
                  <h4 className="font-medium text-foreground">Advertising</h4>
                  <p className="text-sm text-muted-foreground mt-1">advertising@voyager.com</p>
                </div>
                <div className="bg-card rounded-lg p-4 border border-border">
                  <h4 className="font-medium text-foreground">Careers</h4>
                  <p className="text-sm text-muted-foreground mt-1">careers@voyager.com</p>
                </div>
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
