"use client"

import { Navigation } from "@/components/navigation"
import { CategoryGrid } from "@/components/category-grid"
import { Breadcrumb } from "@/components/breadcrumb"
import { motion } from "framer-motion"

export default function CategoriesPage() {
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div variants={itemVariants}>
          <Breadcrumb items={[{ label: "Categories", href: "/categories" }]} />
        </motion.div>

        <motion.div className="mb-8" variants={itemVariants}>
          <h1 className="text-4xl font-bold text-balance mb-4 text-foreground">Book Categories</h1>
          <p className="text-lg text-muted-foreground text-pretty max-w-3xl leading-relaxed">
            Explore our extensive collection organized by genre and topic. Each category contains carefully curated
            books with detailed information and reviews.
          </p>
        </motion.div>

        <motion.div variants={itemVariants}>
          <CategoryGrid />
        </motion.div>
      </div>
    </motion.div>
  )
}
