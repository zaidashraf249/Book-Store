"use client"

import { Navigation } from "@/components/navigation"
import { SubcategoryGrid } from "@/components/subcategory-grid"
import { Breadcrumb } from "@/components/breadcrumb"
import { notFound } from "next/navigation"
import { motion } from "framer-motion"

interface CategoryPageProps {
  params: {
    category: string
  }
}

// Mock data - in real app this would come from API/database
const categoryData = {
  fiction: {
    name: "Fiction",
    description: "Immerse yourself in captivating stories and imaginative worlds.",
    subcategories: [
      { name: "Mystery & Thriller", slug: "mystery-thriller", count: 2450 },
      { name: "Romance", slug: "romance", count: 1890 },
      { name: "Science Fiction", slug: "sci-fi", count: 1650 },
      { name: "Fantasy", slug: "fantasy", count: 2100 },
      { name: "Historical Fiction", slug: "historical", count: 1320 },
      { name: "Literary Fiction", slug: "literary", count: 980 },
    ],
  },
  "non-fiction": {
    name: "Non-Fiction",
    description: "Discover knowledge, insights, and real-world stories.",
    subcategories: [
      { name: "Biography & Memoir", slug: "biography", count: 1450 },
      { name: "History", slug: "history", count: 1890 },
      { name: "Science & Nature", slug: "science", count: 1200 },
      { name: "Self-Help", slug: "self-help", count: 980 },
      { name: "Business", slug: "business", count: 750 },
      { name: "Travel", slug: "travel", count: 650 },
    ],
  },
  academic: {
    name: "Academic",
    description: "Scholarly works and educational resources for learning.",
    subcategories: [
      { name: "Mathematics", slug: "mathematics", count: 890 },
      { name: "Computer Science", slug: "computer-science", count: 1200 },
      { name: "Psychology", slug: "psychology", count: 650 },
      { name: "Philosophy", slug: "philosophy", count: 580 },
      { name: "Engineering", slug: "engineering", count: 920 },
      { name: "Medicine", slug: "medicine", count: 780 },
    ],
  },
  children: {
    name: "Children",
    description: "Delightful books to inspire young minds and imaginations.",
    subcategories: [
      { name: "Picture Books", slug: "picture-books", count: 1200 },
      { name: "Early Readers", slug: "early-readers", count: 890 },
      { name: "Middle Grade", slug: "middle-grade", count: 750 },
      { name: "Young Adult", slug: "young-adult", count: 980 },
      { name: "Educational", slug: "educational", count: 560 },
      { name: "Activity Books", slug: "activity", count: 420 },
    ],
  },
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = categoryData[params.category as keyof typeof categoryData]

  if (!category) {
    notFound()
  }

  const breadcrumbItems = [
    { label: "Categories", href: "/categories" },
    { label: category.name, href: `/categories/${params.category}` },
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div variants={itemVariants}>
          <Breadcrumb items={breadcrumbItems} />
        </motion.div>

        <motion.div className="mb-8" variants={itemVariants}>
          <h1 className="text-4xl font-bold text-balance mb-4 text-foreground">{category.name}</h1>
          <p className="text-lg text-muted-foreground text-pretty max-w-3xl leading-relaxed">{category.description}</p>
        </motion.div>

        <motion.div variants={itemVariants}>
          <SubcategoryGrid subcategories={category.subcategories} categorySlug={params.category} />
        </motion.div>
      </div>
    </motion.div>
  )
}
