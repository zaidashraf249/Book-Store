"use client"

import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, BookOpen, Grid3X3, Search, Star } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function HomePage() {
  const categories = [
    { name: "Fiction", count: "12,450", icon: BookOpen, color: "bg-blue-50 hover:bg-blue-100 border-blue-200" },
    { name: "Non-Fiction", count: "8,230", icon: Grid3X3, color: "bg-purple-50 hover:bg-purple-100 border-purple-200" },
    { name: "Academic", count: "5,670", icon: Search, color: "bg-green-50 hover:bg-green-100 border-green-200" },
    { name: "Children", count: "3,890", icon: Star, color: "bg-orange-50 hover:bg-orange-100 border-orange-200" },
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

      {/* Hero Section */}
      <motion.section className="relative py-20 px-4 sm:px-6 lg:px-8" variants={itemVariants}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance mb-6 text-foreground"
            variants={itemVariants}
          >
            Discover Your Next
            <span className="block text-primary italic font-normal">Great Read</span>
          </motion.h1>
          <motion.p
            className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto mb-8 leading-relaxed"
            variants={itemVariants}
          >
            Explore our comprehensive collection of books from World of Books. Navigate through categories, discover new
            titles, and find detailed information about every book in our extensive catalog.
          </motion.p>
          <motion.div className="flex flex-col sm:flex-row gap-4 justify-center" variants={itemVariants}>
            <Button
              asChild
              size="lg"
              className="gap-2 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
            >
              <Link href="/categories">
                Start Exploring
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="gap-2 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 bg-transparent"
            >
              <Search className="h-4 w-4" />
              Search Books
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Categories Preview */}
      <motion.section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30" variants={itemVariants}>
        <div className="max-w-6xl mx-auto">
          <motion.div className="text-center mb-12" variants={itemVariants}>
            <h2 className="text-3xl font-bold text-balance mb-4 text-foreground">Browse by Category</h2>
            <p className="text-muted-foreground text-pretty max-w-2xl mx-auto">
              Discover books organized by genre and topic. Each category contains thousands of carefully curated titles.
            </p>
          </motion.div>

          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" variants={containerVariants}>
            {categories.map((category, index) => {
              const Icon = category.icon
              return (
                <motion.div
                  key={category.name}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Link href="/categories">
                    <Card
                      className={`group cursor-pointer rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border-2 ${category.color}`}
                    >
                      <CardContent className="p-6 text-center">
                        <div className="mb-4 flex justify-center">
                          <div className="p-3 rounded-xl bg-white shadow-sm group-hover:shadow-md transition-all duration-300">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                        </div>
                        <h3 className="font-bold mb-2 text-foreground">{category.name}</h3>
                        <p className="text-sm text-muted-foreground">{category.count} books</p>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              )
            })}
          </motion.div>

          <motion.div className="text-center mt-12" variants={itemVariants}>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 bg-transparent"
            >
              <Link href="/categories">
                View All Categories
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-light text-balance mb-4">Explore with Ease</h2>
            <p className="text-muted-foreground text-pretty max-w-2xl mx-auto">
              Our intuitive interface makes discovering your next favorite book simple and enjoyable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="p-4 rounded-full bg-accent">
                  <Grid3X3 className="h-8 w-8" />
                </div>
              </div>
              <h3 className="text-xl font-medium mb-3">Category Navigation</h3>
              <p className="text-muted-foreground leading-relaxed">
                Browse through organized categories and subcategories to find exactly what you're looking for.
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="p-4 rounded-full bg-accent">
                  <Search className="h-8 w-8" />
                </div>
              </div>
              <h3 className="text-xl font-medium mb-3">Detailed Information</h3>
              <p className="text-muted-foreground leading-relaxed">
                Get comprehensive details about each book including descriptions, reviews, and ratings.
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <div className="p-4 rounded-full bg-accent">
                  <BookOpen className="h-8 w-8" />
                </div>
              </div>
              <h3 className="text-xl font-medium mb-3">Real-time Data</h3>
              <p className="text-muted-foreground leading-relaxed">
                Access up-to-date information with real-time data sourced directly from World of Books.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <span className="font-bold text-foreground">World of Books Explorer</span>
            </div>
            <div className="flex gap-6">
              <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                About
              </Link>
              <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                Contact
              </Link>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; 2025 World of Books Explorer. Built with Next.js and powered by real-time data.</p>
          </div>
        </div>
      </footer>
    </motion.div>
  )
}
