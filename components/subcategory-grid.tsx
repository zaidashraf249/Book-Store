"use client"

import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

interface Subcategory {
  name: string
  slug: string
  count: number
}

interface SubcategoryGridProps {
  subcategories: Subcategory[]
  categorySlug: string
}

export function SubcategoryGrid({ subcategories, categorySlug }: SubcategoryGridProps) {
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
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {subcategories.map((subcategory, index) => (
        <motion.div
          key={subcategory.slug}
          variants={itemVariants}
          whileHover={{ scale: 1.02, y: -5 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <Link href={`/categories/${categorySlug}/${subcategory.slug}`}>
            <Card className="group cursor-pointer h-full rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold group-hover:text-primary transition-colors text-foreground">
                    {subcategory.name}
                  </h3>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" />
                </div>
                <p className="text-sm text-muted-foreground font-medium">{subcategory.count.toLocaleString()} books</p>
              </CardContent>
            </Card>
          </Link>
        </motion.div>
      ))}
    </motion.div>
  )
}
