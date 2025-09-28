"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Star, ChevronLeft, ChevronRight, Search, Filter } from "lucide-react"
import Link from "next/link"
import { ProductSkeleton } from "@/components/product-skeleton"
import { motion, AnimatePresence } from "framer-motion"

interface Product {
  id: string
  title: string
  author: string
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  imageUrl: string
  condition: "New" | "Used - Very Good" | "Used - Good" | "Used - Fair"
  description: string
}

interface ProductGridProps {
  category: string
  subcategory: string
  currentPage: number
}

// Mock data generator
const generateMockProducts = (page: number, category: string, subcategory: string): Product[] => {
  const products: Product[] = []
  const startId = (page - 1) * 12

  for (let i = 0; i < 12; i++) {
    const id = startId + i + 1
    products.push({
      id: `${category}-${subcategory}-${id}`,
      title: `Sample Book Title ${id}`,
      author: `Author Name ${id}`,
      price: Math.floor(Math.random() * 30) + 5,
      originalPrice: Math.random() > 0.5 ? Math.floor(Math.random() * 20) + 35 : undefined,
      rating: Math.floor(Math.random() * 2) + 3.5,
      reviewCount: Math.floor(Math.random() * 500) + 10,
      imageUrl: `/placeholder.svg?height=300&width=200&query=book cover ${category} ${subcategory}`,
      condition: ["New", "Used - Very Good", "Used - Good", "Used - Fair"][
        Math.floor(Math.random() * 4)
      ] as Product["condition"],
      description: `A compelling ${subcategory} book that explores fascinating themes and captivating storytelling.`,
    })
  }

  return products
}

export function ProductGrid({ category, subcategory, currentPage }: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [totalPages] = useState(25) // Mock total pages
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("relevance")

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

  useEffect(() => {
    setLoading(true)
    // Simulate API call
    const timer = setTimeout(() => {
      setProducts(generateMockProducts(currentPage, category, subcategory))
      setLoading(false)
    }, 800)

    return () => clearTimeout(timer)
  }, [currentPage, category, subcategory])

  const getConditionColor = (condition: Product["condition"]) => {
    switch (condition) {
      case "New":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      case "Used - Very Good":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      case "Used - Good":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "Used - Fair":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  if (loading) {
    return (
      <motion.div initial="hidden" animate="visible" variants={containerVariants}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div key={i} variants={itemVariants}>
              <ProductSkeleton />
            </motion.div>
          ))}
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div initial="hidden" animate="visible" variants={containerVariants}>
      <motion.div className="mb-8 space-y-4" variants={itemVariants}>
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search in this category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 rounded-2xl border-2 focus:border-primary"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm border-2 border-border rounded-2xl px-4 py-2 bg-card focus:border-primary outline-none"
              >
                <option value="relevance">Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>
        </div>

        <motion.p className="text-muted-foreground" variants={itemVariants}>
          Showing {(currentPage - 1) * 12 + 1}-{Math.min(currentPage * 12, totalPages * 12)} of {totalPages * 12}{" "}
          results
        </motion.p>
      </motion.div>

      <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8" variants={containerVariants}>
        <AnimatePresence>
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <Link href={`/products/${product.id}`}>
                <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer h-full rounded-2xl border-2 hover:border-primary/20">
                  <CardContent className="p-4">
                    <div className="aspect-square mb-4 overflow-hidden rounded-xl bg-muted shadow-sm">
                      <img
                        src={product.imageUrl || "/placeholder.svg"}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <div className="space-y-3">
                      <Badge className={`text-xs rounded-full ${getConditionColor(product.condition)}`}>
                        {product.condition}
                      </Badge>

                      <h3 className="font-bold text-sm line-clamp-2 group-hover:text-primary transition-colors text-foreground">
                        {product.title}
                      </h3>

                      <p className="text-sm text-muted-foreground font-medium">{product.author}</p>

                      <div className="flex items-center gap-1">
                        <div className="flex items-center">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${
                                i < Math.floor(product.rating)
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-muted-foreground"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-bold text-primary text-lg">${product.price}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <motion.div className="flex items-center justify-center gap-2" variants={itemVariants}>
        <Button
          variant="outline"
          size="sm"
          disabled={currentPage === 1}
          asChild={currentPage > 1}
          className="rounded-2xl"
        >
          {currentPage > 1 ? (
            <Link href={`/categories/${category}/${subcategory}?page=${currentPage - 1}`}>
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Link>
          ) : (
            <>
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </>
          )}
        </Button>

        <div className="flex items-center gap-1">
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            const pageNum = Math.max(1, Math.min(currentPage - 2 + i, totalPages - 4 + i))
            return (
              <Button
                key={pageNum}
                variant={pageNum === currentPage ? "default" : "outline"}
                size="sm"
                asChild
                className="rounded-2xl"
              >
                <Link href={`/categories/${category}/${subcategory}?page=${pageNum}`}>{pageNum}</Link>
              </Button>
            )
          })}
        </div>

        <Button
          variant="outline"
          size="sm"
          disabled={currentPage === totalPages}
          asChild={currentPage < totalPages}
          className="rounded-2xl bg-transparent"
        >
          {currentPage < totalPages ? (
            <Link href={`/categories/${category}/${subcategory}?page=${currentPage + 1}`}>
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          ) : (
            <>
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </>
          )}
        </Button>
      </motion.div>
    </motion.div>
  )
}
