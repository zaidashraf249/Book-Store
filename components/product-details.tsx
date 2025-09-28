"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star, Heart, Share2, ShoppingCart, Truck, RotateCcw, Shield } from "lucide-react"
import { motion } from "framer-motion"

interface Review {
  id: string
  author: string
  rating: number
  date: string
  title: string
  content: string
  helpful: number
}

interface Product {
  id: string
  title: string
  author: string
  isbn: string
  publisher: string
  publishDate: string
  pages: number
  language: string
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  condition: "New" | "Used - Very Good" | "Used - Good" | "Used - Fair"
  imageUrl: string
  description: string
  category: string
  subcategory: string
  tags: string[]
  availability: string
  shippingInfo: string
  returnPolicy: string
  reviews: Review[]
}

interface ProductDetailsProps {
  product: Product
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)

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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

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
      className="grid grid-cols-1 lg:grid-cols-2 gap-12"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Product Images */}
      <motion.div className="space-y-4" variants={itemVariants}>
        <div className="aspect-square bg-muted rounded-2xl overflow-hidden shadow-md">
          <img
            src={product.imageUrl || "/placeholder.svg"}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex gap-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <button
              key={i}
              className={`aspect-square w-20 bg-muted rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                selectedImage === i ? "border-primary shadow-md" : "border-transparent hover:border-border"
              }`}
              onClick={() => setSelectedImage(i)}
            >
              <img
                src={product.imageUrl || "/placeholder.svg"}
                alt={`${product.title} view ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </motion.div>

      {/* Product Information */}
      <motion.div className="space-y-6" variants={itemVariants}>
        <div>
          <Badge className={`mb-3 rounded-full ${getConditionColor(product.condition)}`}>{product.condition}</Badge>
          <h1 className="text-3xl font-bold text-balance mb-2 text-foreground">{product.title}</h1>
          <p className="text-lg text-muted-foreground mb-4 font-medium">by {product.author}</p>

          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                  }`}
                />
              ))}
              <span className="text-sm font-bold ml-1">{product.rating}</span>
            </div>
            <span className="text-sm text-muted-foreground">({product.reviewCount} reviews)</span>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-bold text-primary">${product.price}</span>
            {product.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">${product.originalPrice}</span>
            )}
            {product.originalPrice && (
              <Badge variant="secondary" className="rounded-full">
                Save ${(product.originalPrice - product.price).toFixed(2)}
              </Badge>
            )}
          </div>
        </div>

        {/* Purchase Options */}
        <motion.div className="space-y-4 p-6 bg-card rounded-2xl shadow-md border-2" variants={itemVariants}>
          <div className="flex items-center gap-4">
            <label htmlFor="quantity" className="text-sm font-bold">
              Quantity:
            </label>
            <select
              id="quantity"
              value={quantity}
              onChange={(e) => setQuantity(Number.parseInt(e.target.value))}
              className="border-2 border-border rounded-2xl px-4 py-2 bg-background focus:border-primary outline-none"
            >
              {Array.from({ length: 10 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3">
            <Button
              size="lg"
              className="flex-1 gap-2 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
            >
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </Button>
            <Button variant="outline" size="lg" className="rounded-2xl border-2 hover:border-primary bg-transparent">
              <Heart className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" className="rounded-2xl border-2 hover:border-primary bg-transparent">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-green-600 font-medium">
              <Shield className="h-4 w-4" />
              <span>{product.availability}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Truck className="h-4 w-4" />
              <span>{product.shippingInfo}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <RotateCcw className="h-4 w-4" />
              <span>{product.returnPolicy}</span>
            </div>
          </div>
        </motion.div>

        {/* Tags */}
        <motion.div variants={itemVariants}>
          <h3 className="text-sm font-bold mb-3">Tags:</h3>
          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="rounded-full border-2 hover:border-primary transition-colors"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Product Details Tabs */}
      <motion.div className="lg:col-span-2 mt-12" variants={itemVariants}>
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-3 rounded-2xl p-1 bg-muted">
            <TabsTrigger value="description" className="rounded-xl font-bold">
              Description
            </TabsTrigger>
            <TabsTrigger value="details" className="rounded-xl font-bold">
              Details
            </TabsTrigger>
            <TabsTrigger value="reviews" className="rounded-xl font-bold">
              Reviews ({product.reviewCount})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-6">
            <Card className="rounded-2xl border-2 shadow-md">
              <CardContent className="p-6">
                <div className="prose prose-gray dark:prose-invert max-w-none">
                  {product.description.split("\n\n").map((paragraph, index) => (
                    <p key={index} className="mb-4 leading-relaxed text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="details" className="mt-6">
            <Card className="rounded-2xl border-2 shadow-md">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div>
                      <span className="font-bold">ISBN:</span>
                      <span className="ml-2 text-muted-foreground">{product.isbn}</span>
                    </div>
                    <div>
                      <span className="font-bold">Publisher:</span>
                      <span className="ml-2 text-muted-foreground">{product.publisher}</span>
                    </div>
                    <div>
                      <span className="font-bold">Publication Date:</span>
                      <span className="ml-2 text-muted-foreground">{product.publishDate}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <span className="font-bold">Pages:</span>
                      <span className="ml-2 text-muted-foreground">{product.pages}</span>
                    </div>
                    <div>
                      <span className="font-bold">Language:</span>
                      <span className="ml-2 text-muted-foreground">{product.language}</span>
                    </div>
                    <div>
                      <span className="font-bold">Category:</span>
                      <span className="ml-2 text-muted-foreground">
                        {product.category} → {product.subcategory}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <div className="space-y-6">
              {product.reviews.map((review) => (
                <Card key={review.id} className="rounded-2xl border-2 shadow-md">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold">{review.author}</span>
                          <div className="flex items-center">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3 w-3 ${
                                  i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{formatDate(review.date)}</p>
                      </div>
                    </div>
                    <h4 className="font-bold mb-2">{review.title}</h4>
                    <p className="text-muted-foreground leading-relaxed mb-3">{review.content}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <button className="hover:text-primary transition-colors font-medium">
                        Helpful ({review.helpful})
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  )
}
