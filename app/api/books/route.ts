import { type NextRequest, NextResponse } from "next/server"

// Mock data - in a real app this would come from your database
const mockBooks = [
  {
    id: "1",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    price: 12.99,
    originalPrice: 15.99,
    rating: 4.5,
    reviewCount: 1250,
    imageUrl: "/great-gatsby-book-cover.png",
    category: "fiction",
    subcategory: "literary",
    condition: "New" as const,
    availability: "In Stock",
    tags: ["Classic", "American Literature", "Jazz Age"],
  },
  {
    id: "2",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    price: 10.99,
    rating: 4.8,
    reviewCount: 2100,
    imageUrl: "/to-kill-a-mockingbird-cover.png",
    category: "fiction",
    subcategory: "literary",
    condition: "Used - Very Good" as const,
    availability: "In Stock",
    tags: ["Classic", "Social Issues", "Coming of Age"],
  },
  {
    id: "3",
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    price: 11.99,
    rating: 4.2,
    reviewCount: 890,
    imageUrl: "/catcher-in-the-rye-cover.png",
    category: "fiction",
    subcategory: "literary",
    condition: "New" as const,
    availability: "In Stock",
    tags: ["Classic", "Coming of Age", "American Literature"],
  },
  // Add more mock books for different categories
  {
    id: "4",
    title: "Sapiens",
    author: "Yuval Noah Harari",
    price: 16.99,
    originalPrice: 19.99,
    rating: 4.6,
    reviewCount: 3200,
    imageUrl: "/sapiens-book-cover.png",
    category: "non-fiction",
    subcategory: "history",
    condition: "New" as const,
    availability: "In Stock",
    tags: ["History", "Anthropology", "Evolution"],
  },
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get("category")
  const subcategory = searchParams.get("subcategory")
  const page = Number.parseInt(searchParams.get("page") || "1")
  const limit = Number.parseInt(searchParams.get("limit") || "12")

  // Filter books based on category and subcategory
  let filteredBooks = mockBooks

  if (category) {
    filteredBooks = filteredBooks.filter((book) => book.category === category)
  }

  if (subcategory) {
    filteredBooks = filteredBooks.filter((book) => book.subcategory === subcategory)
  }

  // Pagination
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit
  const paginatedBooks = filteredBooks.slice(startIndex, endIndex)

  // Calculate total pages
  const totalPages = Math.ceil(filteredBooks.length / limit)

  return NextResponse.json({
    books: paginatedBooks,
    totalPages,
    currentPage: page,
    totalBooks: filteredBooks.length,
  })
}
