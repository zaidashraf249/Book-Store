import { Navigation } from "@/components/navigation"
import { ProductGrid } from "@/components/product-grid"
import { Breadcrumb } from "@/components/breadcrumb"
import { notFound } from "next/navigation"

interface SubcategoryPageProps {
  params: {
    category: string
    subcategory: string
  }
  searchParams: {
    page?: string
  }
}

// Mock data - in real app this would come from API/database
const subcategoryData = {
  "mystery-thriller": { name: "Mystery & Thriller", category: "Fiction" },
  romance: { name: "Romance", category: "Fiction" },
  "sci-fi": { name: "Science Fiction", category: "Fiction" },
  fantasy: { name: "Fantasy", category: "Fiction" },
  historical: { name: "Historical Fiction", category: "Fiction" },
  literary: { name: "Literary Fiction", category: "Fiction" },
  biography: { name: "Biography & Memoir", category: "Non-Fiction" },
  history: { name: "History", category: "Non-Fiction" },
  science: { name: "Science & Nature", category: "Non-Fiction" },
  "self-help": { name: "Self-Help", category: "Non-Fiction" },
  business: { name: "Business", category: "Non-Fiction" },
  travel: { name: "Travel", category: "Non-Fiction" },
}

export default function SubcategoryPage({ params, searchParams }: SubcategoryPageProps) {
  const subcategory = subcategoryData[params.subcategory as keyof typeof subcategoryData]

  if (!subcategory) {
    notFound()
  }

  const currentPage = Number.parseInt(searchParams.page || "1")

  const breadcrumbItems = [
    { label: "Categories", href: "/categories" },
    { label: subcategory.category, href: `/categories/${params.category}` },
    { label: subcategory.name, href: `/categories/${params.category}/${params.subcategory}` },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={breadcrumbItems} />

        <div className="mb-8">
          <h1 className="text-4xl font-light text-balance mb-4">{subcategory.name}</h1>
          <p className="text-lg text-muted-foreground text-pretty max-w-3xl leading-relaxed">
            Discover our collection of {subcategory.name.toLowerCase()} books with detailed information, reviews, and
            ratings to help you find your next great read.
          </p>
        </div>

        <ProductGrid category={params.category} subcategory={params.subcategory} currentPage={currentPage} />
      </div>
    </div>
  )
}
