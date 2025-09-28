import { Navigation } from "@/components/navigation"
import { ProductDetails } from "@/components/product-details"
import { Breadcrumb } from "@/components/breadcrumb"
import { notFound } from "next/navigation"

interface ProductPageProps {
  params: {
    id: string
  }
}

// Mock product data - in real app this would come from API/database
const generateMockProduct = (id: string) => {
  return {
    id,
    title: "The Silent Patient",
    author: "Alex Michaelides",
    isbn: "978-1250301697",
    publisher: "Celadon Books",
    publishDate: "February 5, 2019",
    pages: 336,
    language: "English",
    price: 14.99,
    originalPrice: 26.99,
    rating: 4.2,
    reviewCount: 1247,
    condition: "Used - Very Good" as const,
    imageUrl: "/book-cover-mystery-thriller.jpg",
    description: `Alicia Berenson's life is seemingly perfect. A famous painter married to an in-demand fashion photographer, she lives in a grand house overlooking a park in one of London's most desirable areas. One evening her husband Gabriel returns home late from a fashion shoot, and Alicia shoots him five times in the face, and then never speaks another word.

Alicia's refusal to talk, or give any kind of explanation, turns a domestic tragedy into something far grander, a mystery that captures the public imagination and casts Alicia into notoriety. The price of her art skyrockets, and she, the silent patient, is hidden away from the tabloids and spotlight at the Grove, a secure forensic unit in North London.

Theo Faber is a criminal psychotherapist who has waited a long time for the opportunity to work with Alicia. His determination to treat her is unwavering but Theo is so fascinated by Alicia that he becomes obsessed with her, he puts his career on the line to disentangle Alicia's mystery and compel her to speak.`,
    category: "Fiction",
    subcategory: "Mystery & Thriller",
    tags: ["Psychological Thriller", "Mystery", "Contemporary Fiction", "Bestseller"],
    availability: "In Stock",
    shippingInfo: "Free shipping on orders over $25",
    returnPolicy: "30-day return policy",
    reviews: [
      {
        id: "1",
        author: "Sarah M.",
        rating: 5,
        date: "2024-01-15",
        title: "Absolutely gripping!",
        content:
          "I couldn't put this book down. The psychological depth and the twist ending were incredible. Highly recommend for thriller fans.",
        helpful: 23,
      },
      {
        id: "2",
        author: "Michael R.",
        rating: 4,
        date: "2024-01-10",
        title: "Great psychological thriller",
        content: "Well-written with complex characters. The pacing was excellent and kept me guessing until the end.",
        helpful: 18,
      },
      {
        id: "3",
        author: "Emma L.",
        rating: 4,
        date: "2024-01-05",
        title: "Engaging read",
        content:
          "The premise was fascinating and the execution was solid. Some parts felt a bit slow, but overall a very good book.",
        helpful: 12,
      },
    ],
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = generateMockProduct(params.id)

  if (!product) {
    notFound()
  }

  const breadcrumbItems = [
    { label: "Categories", href: "/categories" },
    { label: product.category, href: `/categories/${product.category.toLowerCase()}` },
    {
      label: product.subcategory,
      href: `/categories/${product.category.toLowerCase()}/${product.subcategory.toLowerCase().replace(/\s+/g, "-")}`,
    },
    { label: product.title, href: `/products/${params.id}` },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={breadcrumbItems} />
        <ProductDetails product={product} />
      </div>
    </div>
  )
}
