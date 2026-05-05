import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Award, Globe, Users, BookOpen, Twitter, Linkedin } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { NewsletterSection } from "@/components/newsletter-section"
import { Button } from "@/components/ui/button"

const stats = [
  { label: "Articles Published", value: "5,000+" },
  { label: "Monthly Readers", value: "2.5M" },
  { label: "Countries Covered", value: "195" },
  { label: "Years of Excellence", value: "15+" },
]

const values = [
  {
    icon: Globe,
    title: "Global Perspective",
    description: "We cover travel and industry news from every corner of the world, providing comprehensive global coverage.",
  },
  {
    icon: Award,
    title: "Editorial Excellence",
    description: "Our team of expert journalists and editors ensure every piece meets the highest standards of quality.",
  },
  {
    icon: Users,
    title: "Community First",
    description: "We build and nurture a community of travel enthusiasts, industry professionals, and curious minds.",
  },
  {
    icon: BookOpen,
    title: "In-Depth Analysis",
    description: "Beyond news, we provide thoughtful analysis and insights that help readers understand the bigger picture.",
  },
]

const team = [
  {
    name: "Alexandra Rhodes",
    role: "Editor-in-Chief",
    bio: "Former travel correspondent for major publications with 20 years in journalism.",
    image: "/images/destination-santorini.jpg",
  },
  {
    name: "James Chen",
    role: "Aviation Editor",
    bio: "Former airline executive turned journalist, covering the aviation industry for 15 years.",
    image: "/images/destination-tokyo.jpg",
  },
  {
    name: "Sarah Mitchell",
    role: "Sustainability Editor",
    bio: "Environmental journalist specializing in sustainable travel and green transportation.",
    image: "/images/destination-maldives.jpg",
  },
  {
    name: "Michael Torres",
    role: "Logistics Correspondent",
    bio: "Expert in global shipping and supply chain dynamics with a decade of industry experience.",
    image: "/images/logistics-cargo.jpg",
  },
  {
    name: "Emma Williams",
    role: "Features Editor",
    bio: "Award-winning travel writer who has visited over 100 countries across all continents.",
    image: "/images/sea-travel.jpg",
  },
  {
    name: "David Park",
    role: "Digital Director",
    bio: "Leading our digital transformation with a focus on innovative storytelling formats.",
    image: "/images/land-travel.jpg",
  },
]

const awards = [
  "Best Travel Publication 2025 - Travel Media Awards",
  "Excellence in Aviation Journalism - Air Transport Association",
  "Digital Innovation Award - Media Excellence Foundation",
  "Best Editorial Team - Global Travel Awards",
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 lg:pt-32 pb-20 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-primary" />
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/images/hero-travel.jpg"
            alt="About Voyager"
            fill
            className="object-cover"
          />
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold text-primary-foreground sm:text-5xl lg:text-6xl">
              About Voyager
            </h1>
            <p className="mt-6 text-xl text-primary-foreground/80 leading-relaxed">
              We are the world&apos;s leading travel and transportation media company, 
              delivering premium journalism that informs, inspires, and connects a global 
              audience of travelers and industry professionals.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-background -mt-10 relative z-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 bg-card rounded-2xl shadow-lg p-8 lg:p-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary">{stat.value}</div>
                <div className="mt-2 text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                Our Story
              </span>
              <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">
                15 Years of Travel Excellence
              </h2>
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2011, Voyager began as a small travel blog with a big vision: to create 
                  the definitive source for travel journalism that goes beyond the surface.
                </p>
                <p>
                  Today, we&apos;ve grown into a comprehensive media platform covering air, sea, and land 
                  travel, as well as the logistics industry that keeps the world moving. Our team of 
                  dedicated journalists spans the globe, bringing you stories from every corner of the earth.
                </p>
                <p>
                  We believe that travel is more than tourism—it&apos;s about understanding our 
                  interconnected world, the industries that enable movement, and the people who 
                  make extraordinary journeys possible.
                </p>
              </div>
              <Button className="mt-8" asChild>
                <Link href="/blog">
                  Explore Our Stories
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="/images/hero-travel.jpg"
                alt="Voyager team"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              What We Stand For
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">
              Our Values
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="bg-card rounded-xl p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground">{value.title}</h3>
                <p className="mt-2 text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Meet The Team
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">
              Our Editorial Leadership
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              A team of passionate journalists, editors, and industry experts dedicated to 
              bringing you the best travel and industry content.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="group">
                <div className="relative h-80 rounded-xl overflow-hidden mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white">{member.name}</h3>
                    <p className="text-white/80">{member.role}</p>
                  </div>
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a href="#" className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30">
                      <Twitter className="h-4 w-4" />
                    </a>
                    <a href="#" className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30">
                      <Linkedin className="h-4 w-4" />
                    </a>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-16 lg:py-24 bg-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Award className="h-12 w-12 text-accent mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-background sm:text-4xl">
              Recognition & Awards
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {awards.map((award) => (
              <div key={award} className="bg-background/10 rounded-lg p-4 text-center">
                <p className="text-background/90">{award}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            Join Our Team
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            We&apos;re always looking for talented journalists, editors, and creators who share 
            our passion for travel and storytelling.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/careers">
                View Open Positions
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/contact">
                Get in Touch
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <NewsletterSection />
      <Footer />
    </main>
  )
}
