"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Search, Database, Globe } from "lucide-react"
import { motion } from "framer-motion"

export default function AboutPage() {
  const features = [
    {
      icon: Search,
      title: "Real-time Data Scraping",
      description:
        "Our system uses Crawlee and Playwright to gather the latest book information directly from World of Books, ensuring you always have access to current data.",
    },
    {
      icon: Database,
      title: "Comprehensive Database",
      description:
        "All scraped data is stored in our backend database, providing fast and reliable access to book details, pricing, and availability information.",
    },
    {
      icon: Globe,
      title: "Intuitive Navigation",
      description:
        "Browse through organized categories and subcategories with our user-friendly interface designed for easy book discovery.",
    },
    {
      icon: BookOpen,
      title: "Detailed Information",
      description:
        "Get comprehensive details about each book including descriptions, reviews, ratings, and metadata to make informed decisions.",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div className="min-h-screen bg-background" initial="hidden" animate="visible" variants={containerVariants}>
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <h1 className="text-4xl font-bold text-balance mb-6 text-foreground">About World of Books Explorer</h1>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed max-w-3xl mx-auto">
            World of Books Explorer is a comprehensive product data exploration platform that allows users to navigate
            and discover books from the World of Books collection with ease and precision.
          </p>
        </motion.div>

        {/* Mission Section */}
        <motion.div className="mb-16" variants={itemVariants}>
          <h2 className="text-2xl font-bold text-center mb-8 text-foreground">Our Mission</h2>
          <Card className="rounded-2xl border-2 shadow-md">
            <CardContent className="p-8">
              <p className="text-muted-foreground leading-relaxed text-center">
                We believe that finding the perfect book should be an enjoyable and effortless experience. Our platform
                bridges the gap between readers and the vast World of Books catalog by providing real-time data,
                intuitive navigation, and comprehensive book information all in one place.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Features Section */}
        <motion.div className="mb-16" variants={itemVariants}>
          <h2 className="text-2xl font-bold text-center mb-12 text-foreground">How It Works</h2>
          <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-8" variants={containerVariants}>
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div key={feature.title} variants={itemVariants}>
                  <Card className="h-full rounded-2xl border-2 shadow-md hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-primary/10">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-bold mb-2 text-foreground">{feature.title}</h3>
                          <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>

        {/* Technology Section */}
        <motion.div className="mb-16" variants={itemVariants}>
          <h2 className="text-2xl font-bold text-center mb-8 text-foreground">Built With Modern Technology</h2>
          <Card className="rounded-2xl border-2 shadow-md">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-bold mb-4 text-foreground">Frontend Technologies</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• React with Next.js App Router</li>
                    <li>• TypeScript for type safety</li>
                    <li>• Tailwind CSS for styling</li>
                    <li>• SWR for data fetching</li>
                    <li>• Responsive design principles</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold mb-4 text-foreground">Backend & Data</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Crawlee for web scraping</li>
                    <li>• Playwright for browser automation</li>
                    <li>• Real-time data synchronization</li>
                    <li>• Scalable database architecture</li>
                    <li>• RESTful API design</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Values Section */}
        <motion.div variants={itemVariants}>
          <h2 className="text-2xl font-bold text-center mb-8 text-foreground">Our Values</h2>
          <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6" variants={containerVariants}>
            {[
              {
                title: "Accessibility",
                description: "We follow WCAG guidelines to ensure our platform is accessible to all users.",
              },
              {
                title: "Performance",
                description: "Fast loading times and smooth interactions are at the core of our user experience.",
              },
              {
                title: "Reliability",
                description: "Real-time data updates ensure you always have the most current book information.",
              },
            ].map((value, index) => (
              <motion.div key={value.title} variants={itemVariants}>
                <Card className="rounded-2xl border-2 shadow-md hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <h3 className="font-bold mb-3 text-foreground">{value.title}</h3>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  )
}
