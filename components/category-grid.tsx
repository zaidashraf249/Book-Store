"use client"

import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Users, GraduationCap, Baby } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

const categories = [
  {
    name: "Fiction",
    slug: "fiction",
    description: "Immerse yourself in captivating stories and imaginative worlds.",
    count: 12450,
    icon: BookOpen,
    color: "bg-blue-50 hover:bg-blue-100 border-blue-200",
  },
  {
    name: "Non-Fiction",
    slug: "non-fiction",
    description: "Discover knowledge, insights, and real-world stories.",
    count: 8230,
    icon: Users,
    color: "bg-green-50 hover:bg-green-100 border-green-200",
  },
  {
    name: "Academic",
    slug: "academic",
    description: "Scholarly works and educational resources for learning.",
    count: 5670,
    icon: GraduationCap,
    color: "bg-purple-50 hover:bg-purple-100 border-purple-200",
  },
  {
    name: "Children",
    slug: "children",
    description: "Delightful books to inspire young minds and imaginations.",
    count: 3890,
    icon: Baby,
    color: "bg-orange-50 hover:bg-orange-100 border-orange-200",
  },
]

export function CategoryGrid() {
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
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {categories.map((category, index) => {
        const Icon = category.icon
        return (
          <motion.div
            key={category.slug}
            variants={itemVariants}
            whileHover={{ scale: 1.02, y: -5 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Link href={`/categories/${category.slug}`}>
              <Card
                className={`group cursor-pointer h-full rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border-2 ${category.color}`}
              >
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="p-4 rounded-xl bg-white shadow-sm group-hover:shadow-md transition-all duration-300">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors text-foreground">
                        {category.name}
                      </h3>
                      <p className="text-muted-foreground text-pretty leading-relaxed mb-4">{category.description}</p>
                      <p className="text-sm font-bold text-primary">
                        {category.count.toLocaleString()} books available
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
