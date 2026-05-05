import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Clock, Calendar, Share2, Bookmark, Twitter, Facebook, Linkedin, Copy } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ArticleCard } from "@/components/article-card"
import { NewsletterSection } from "@/components/newsletter-section"
import { Button } from "@/components/ui/button"

// This would come from a CMS
const getArticle = (slug: string) => ({
  slug,
  title: "The Future of Sustainable Aviation: How Airlines Are Going Green",
  excerpt: "From sustainable aviation fuel to electric aircraft, the industry is transforming to meet climate goals. We explore the innovations reshaping air travel for the next generation.",
  content: `
    <p class="lead">The aviation industry stands at a crossroads. As climate concerns intensify and regulations tighten, airlines worldwide are racing to develop and implement sustainable solutions that will define the future of air travel.</p>

    <h2>The Challenge at Hand</h2>
    <p>Aviation accounts for approximately 2.5% of global CO2 emissions, a figure that's projected to rise significantly without intervention. With air travel demand expected to double by 2050, the industry faces an unprecedented challenge: how to grow while dramatically reducing its environmental footprint.</p>

    <p>"We're at an inflection point," says Dr. Maria Santos, Director of Sustainable Aviation at the International Air Transport Association. "The technologies we develop and deploy over the next decade will determine whether aviation can truly become sustainable."</p>

    <h2>Sustainable Aviation Fuel: The Near-Term Solution</h2>
    <p>Sustainable Aviation Fuel (SAF) has emerged as the most promising near-term solution for decarbonizing aviation. Unlike conventional jet fuel derived from crude oil, SAF is produced from sustainable resources such as agricultural residues, used cooking oil, and even captured carbon dioxide.</p>

    <figure>
      <img src="/images/air-travel.jpg" alt="Modern aircraft in flight" />
      <figcaption>Airlines are investing billions in sustainable aviation technologies</figcaption>
    </figure>

    <p>Major airlines have committed to increasing their SAF usage significantly. United Airlines recently announced a $500 million investment in SAF production facilities, while Lufthansa has pledged to use 10% SAF by 2030.</p>

    <blockquote>
      "Sustainable aviation fuel is not just an option anymore—it's an imperative. The airlines that embrace this transition will be the ones that thrive in the coming decades."
      <cite>— Dr. Maria Santos, IATA</cite>
    </blockquote>

    <h2>Electric and Hydrogen Aircraft</h2>
    <p>While SAF addresses near-term needs, the long-term vision for aviation includes electric and hydrogen-powered aircraft. Several manufacturers are developing electric planes for short-haul routes, with companies like Heart Aerospace and Eviation targeting commercial service by 2028.</p>

    <p>Airbus has unveiled its ZEROe concept, featuring hydrogen-powered aircraft designs that could enter service by 2035. These aircraft would produce zero CO2 emissions during flight, using hydrogen fuel cells or modified gas turbine engines.</p>

    <h2>Infrastructure Investment</h2>
    <p>The transition to sustainable aviation requires massive infrastructure investment. Airports worldwide are installing charging stations for electric ground vehicles, developing hydrogen fueling capabilities, and upgrading facilities to handle new aircraft types.</p>

    <ul>
      <li>Over 100 airports have committed to net-zero carbon emissions by 2050</li>
      <li>Investment in airport sustainability projects exceeded $10 billion in 2025</li>
      <li>New terminals are being designed with sustainability as a core requirement</li>
    </ul>

    <h2>The Passenger Perspective</h2>
    <p>Consumer attitudes toward sustainable travel are shifting rapidly. A recent survey found that 72% of travelers would pay more for carbon-neutral flights, and 65% consider an airline's environmental practices when booking.</p>

    <p>This shift in consumer preference is driving airlines to be more transparent about their environmental impact and to offer passengers options for carbon offsetting and sustainable travel choices.</p>

    <h2>Looking Ahead</h2>
    <p>The path to sustainable aviation is complex and will require collaboration between airlines, manufacturers, governments, and consumers. While challenges remain—including the high cost of SAF, limited hydrogen infrastructure, and battery technology limitations—the momentum toward greener skies is undeniable.</p>

    <p>As we look to the future, one thing is clear: the aviation industry is committed to transformation. The innovations being developed today will shape how we fly for generations to come, ensuring that the wonder of flight can be enjoyed sustainably by all.</p>
  `,
  image: "/images/air-travel.jpg",
  category: "Air Travel",
  author: {
    name: "Sarah Mitchell",
    role: "Aviation Editor",
    avatar: "/images/destination-santorini.jpg",
    bio: "Sarah has covered the aviation industry for over 15 years, with a focus on sustainability and emerging technologies.",
  },
  date: "May 3, 2026",
  readTime: "8 min read",
  tags: ["Sustainable Travel", "Airlines", "Aviation", "Technology"],
})

const relatedArticles = [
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
    slug: "airport-expansion-asia",
    title: "Asia's Mega Airport Projects: A Look at 2026's Biggest Builds",
    excerpt: "From Singapore to Beijing, these airports are reshaping aviation infrastructure.",
    image: "/images/air-travel.jpg",
    category: "Air Travel",
    author: "Kevin Zhao",
    date: "April 18, 2026",
    readTime: "7 min read",
  },
  {
    slug: "electric-road-trip-europe",
    title: "Electric Road Trip: Driving Across Europe in an EV",
    excerpt: "Everything you need to know about planning an eco-friendly road trip.",
    image: "/images/land-travel.jpg",
    category: "Land Travel",
    author: "Emma Williams",
    date: "May 1, 2026",
    readTime: "7 min read",
  },
]

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = getArticle(slug)

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Article Header */}
      <article>
        <header className="relative pt-24 lg:pt-32 pb-16 lg:pb-24">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            {/* Back Link */}
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to News
            </Link>

            {/* Category */}
            <span className="inline-block px-4 py-1.5 text-sm font-semibold bg-primary text-primary-foreground rounded-full mb-6">
              {article.category}
            </span>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
              {article.title}
            </h1>

            {/* Excerpt */}
            <p className="mt-6 text-xl text-muted-foreground leading-relaxed text-pretty">
              {article.excerpt}
            </p>

            {/* Meta */}
            <div className="mt-8 flex flex-wrap items-center gap-6 text-muted-foreground">
              <div className="flex items-center gap-3">
                <Image
                  src={article.author.avatar}
                  alt={article.author.name}
                  width={44}
                  height={44}
                  className="rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-foreground">{article.author.name}</p>
                  <p className="text-sm">{article.author.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {article.date}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {article.readTime}
              </div>
            </div>

            {/* Share Buttons */}
            <div className="mt-8 flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Share:</span>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" className="rounded-full">
                  <Twitter className="h-4 w-4" />
                  <span className="sr-only">Share on Twitter</span>
                </Button>
                <Button variant="outline" size="icon" className="rounded-full">
                  <Facebook className="h-4 w-4" />
                  <span className="sr-only">Share on Facebook</span>
                </Button>
                <Button variant="outline" size="icon" className="rounded-full">
                  <Linkedin className="h-4 w-4" />
                  <span className="sr-only">Share on LinkedIn</span>
                </Button>
                <Button variant="outline" size="icon" className="rounded-full">
                  <Copy className="h-4 w-4" />
                  <span className="sr-only">Copy link</span>
                </Button>
              </div>
              <Button variant="ghost" size="sm" className="ml-auto">
                <Bookmark className="h-4 w-4 mr-2" />
                Save
              </Button>
            </div>
          </div>
        </header>

        {/* Article Content */}
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
          <div 
            className="prose prose-lg prose-slate max-w-none
              prose-headings:font-bold prose-headings:text-foreground
              prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-6
              prose-p:text-muted-foreground prose-p:leading-relaxed
              prose-p:my-6
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-blockquote:border-l-4 prose-blockquote:border-primary
              prose-blockquote:bg-muted prose-blockquote:py-4 prose-blockquote:px-6
              prose-blockquote:rounded-r-lg prose-blockquote:not-italic
              prose-blockquote:text-foreground
              prose-strong:text-foreground
              prose-ul:text-muted-foreground prose-li:my-2
              prose-figure:my-10
              prose-figcaption:text-center prose-figcaption:text-muted-foreground prose-figcaption:text-sm
              prose-img:rounded-xl prose-img:shadow-lg
              [&_.lead]:text-xl [&_.lead]:text-foreground [&_.lead]:font-medium [&_.lead]:leading-relaxed
            "
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Tags */}
          <div className="mt-12 pt-8 border-t border-border">
            <h4 className="text-sm font-semibold text-muted-foreground mb-4">Tags</h4>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/blog?tag=${tag.toLowerCase().replace(" ", "-")}`}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm hover:bg-secondary/80 transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>

          {/* Author Bio */}
          <div className="mt-12 p-8 bg-muted rounded-2xl">
            <div className="flex items-start gap-6">
              <Image
                src={article.author.avatar}
                alt={article.author.name}
                width={80}
                height={80}
                className="rounded-full object-cover"
              />
              <div>
                <h4 className="font-bold text-lg text-foreground">{article.author.name}</h4>
                <p className="text-primary font-medium">{article.author.role}</p>
                <p className="mt-3 text-muted-foreground">{article.author.bio}</p>
                <div className="mt-4 flex items-center gap-3">
                  <Button variant="outline" size="sm">
                    <Twitter className="h-4 w-4 mr-2" />
                    Follow
                  </Button>
                  <Button variant="ghost" size="sm">
                    View all articles
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Inline Ad */}
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-primary/80 p-6 lg:p-8">
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-primary-foreground/70 text-xs font-medium uppercase tracking-wider">
                  Sponsored
                </span>
                <p className="mt-1 text-lg font-bold text-primary-foreground">
                  Book sustainable flights with GreenAir
                </p>
              </div>
              <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90 whitespace-nowrap">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-16 lg:py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground mb-8">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedArticles.map((article) => (
              <ArticleCard key={article.slug} {...article} />
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
      <Footer />
    </main>
  )
}
