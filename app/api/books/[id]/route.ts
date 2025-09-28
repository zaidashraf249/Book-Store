import { type NextRequest, NextResponse } from "next/server"

// Mock detailed book data
const mockBookDetails = {
  "1": {
    id: "1",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    isbn: "978-0-7432-7356-5",
    publisher: "Scribner",
    publishDate: "September 30, 2004",
    pages: 180,
    language: "English",
    price: 12.99,
    originalPrice: 15.99,
    rating: 4.5,
    reviewCount: 1250,
    condition: "New" as const,
    imageUrl: "/the-great-gatsby-book-cover-detailed.jpg",
    description: `Set in the summer of 1922, The Great Gatsby follows Nick Carraway, a young bond salesman who moves to West Egg, Long Island. There he becomes neighbors with the mysterious millionaire Jay Gatsby, who throws lavish parties in hopes of winning back his lost love, Daisy Buchanan.

F. Scott Fitzgerald's masterpiece is a profound exploration of the American Dream, wealth, love, and moral decay in the Jazz Age. Through Nick's eyes, we witness the tragic story of Gatsby's obsession and the hollow pursuit of an impossible dream.

This classic novel captures the essence of the Roaring Twenties with its vivid descriptions of excess, parties, and the stark contrast between the wealthy elite and those striving to join their ranks. It remains one of the most important works of American literature.`,
    category: "fiction",
    subcategory: "literary",
    tags: ["Classic", "American Literature", "Jazz Age", "Romance", "Tragedy"],
    availability: "In Stock - Ships within 24 hours",
    shippingInfo: "Free shipping on orders over $25",
    returnPolicy: "30-day return policy",
    reviews: [
      {
        id: "1",
        author: "Sarah M.",
        rating: 5,
        date: "2024-01-15",
        title: "A timeless masterpiece",
        content:
          "Fitzgerald's prose is absolutely beautiful. The symbolism and themes are as relevant today as they were nearly a century ago. A must-read for anyone interested in American literature.",
        helpful: 24,
      },
      {
        id: "2",
        author: "Michael R.",
        rating: 4,
        date: "2024-01-10",
        title: "Great story, beautiful writing",
        content:
          "The Great Gatsby is a compelling story about the American Dream and its limitations. Fitzgerald's writing style is elegant and the characters are well-developed.",
        helpful: 18,
      },
      {
        id: "3",
        author: "Emma L.",
        rating: 5,
        date: "2024-01-05",
        title: "Perfect condition, fast shipping",
        content:
          "The book arrived in perfect condition and the shipping was very fast. The story itself is incredible - a true classic that everyone should read.",
        helpful: 12,
      },
    ],
  },
}

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const bookId = params.id
  const book = mockBookDetails[bookId as keyof typeof mockBookDetails]

  if (!book) {
    return NextResponse.json({ error: "Book not found" }, { status: 404 })
  }

  return NextResponse.json(book)
}
